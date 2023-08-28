import ast
from ast import Call, FunctionDef, NodeVisitor, Assign, Dict as astDict
from typing import Any, Dict, List


class Visitor(NodeVisitor):
    """
    A custom vistor to iterate the function-calls
    
    ref : https://greentreesnakes.readthedocs.io/en/latest/nodes.html#literals
    """

    def __init__(self) -> None:
        super().__init__()

        self.functions:List[FunctionDef] = []
        self.calls:List[Call] = []
        self.result = {}
        self.assigns = []
        self.dicts:List[astDict] = []

    def visit_FunctionDef(self, node: FunctionDef) -> Any:
        self.functions.append(node)
        return super().generic_visit(node)

    def visit_Call(self, node: Call) -> Any:
        self.calls.append(node)
        return super().generic_visit(node)

    def visit_Assign(self, node: Assign) -> Any:
        self.assigns.append(node)
        return super().generic_visit(node)

    def visit_Dict(self, node: Dict) -> Any:
        self.dicts.append(node)
        return super().generic_visit(node)


def walk_call_object_and_save(c, map):
    """walk into a Call() node and extract attributes
    """
    fn = c.func.__class__.__name__
    if fn == "Attribute":
        n = c.func.attr
        v = c.func.value

        if n not in map:
            map[n] = []
        map[n].append( (n, c.args, c.keywords ) )

    if fn == "Name":
        if c.func.id not in map: map[c.func.id] = []
        map[c.func.id].append( (c.func.id, c.args, c.keywords ) )

    # visitor has walked recursively all Call(...) for us.
    # so there should be no need to call save_keywords for Call()

    return map
        



def parse_generated_code(src:str) -> Dict:
    """Parse source code string and return a map of every function call statement in the source code.
    Use lookup() to look for value by attribute name or keyword argument in the function statements.
    
    e.g.

    ```

        # Given
        src = 'foo.bar(some_name="FOO", comment="BAR")'

        # after parse process, 
        # you can call lookup('name', parsed_map) to get a "FOO"

        _ = parsed_generated_code(src)
        next(lookup("some_name", _)) # returns "FOO"
    ```
    
    """
    v = Visitor()
    v.visit(ast.parse(src))

    # debug_txt = ast.dump(ast.parse(src))

    all_args = {}

    for fc in v.calls:
        walk_call_object_and_save(fc, all_args)

    # save the assignments. e.g. `timeout = 1`
    for asn in v.assigns:
        # print(asn)
        for _target in asn.targets:
            # print(_target)
            if isinstance(_target, ast.Name):
                # print(_target.id)
                if _target.id not in all_args:
                    all_args[_target.id] = []

                all_args[_target.id].append((_target.id, asn.value, _target.id))

    for dct in v.dicts:
        # print(dct.keys)
        # print("-" * 20)
        # print(dct.values)

        for k, v in zip(dct.keys, dct.values):
            K = None
            if( isinstance(k, ast.Str) ):
                K = k.s # pure string key
            elif( isinstance(k, ast.Attribute) ): # for those keys defined in NamedEnum, like Conf.Foo
                K = k.attr
            
            # print(f"K = {K}")
            if K not in all_args:
                all_args[K] = []
            
            # print(f"v = {v}")
            all_args[K].append((k, v, k)) # FIXME append key-value into arsg..but lookup() needs to change as well.

    
    return all_args


def lookup(key_name:str, arg_map: Dict):
    """Looks for the value in the parsed key-arguments-value map.
    Returns a generator. If the key_name can be found multiple time, you can iterate and get values all.
    Otherwise, no value will yield.
    """
    if key_name is None:
        raise Exception("key can not be None")

    for k, list_args in arg_map.items():
        if k == key_name:
            for item in list_args:
                k, v, _ = item
                yield try_get_value(v)

    for k, list_args in arg_map.items():
        for item in list_args:
            name, args, keywords = item
            # print(f"{name} | {args} | {keywords} \n")
            if hasattr(args, '__len__') and len(args) > 0:
                # find in args
                for aa in args:
                    if aa.__class__.__name__ == "Str" and aa.s == key_name:
                        if len(args[1:]) == 1:
                            yield try_get_value(args[1])
                        elif len(args) == 1:
                            yield try_get_value(args[0])
                        else:
                            yield try_get_value(args[1:])
                               
                
                if name == key_name:
                    for aa in args:
                        if len(args) == 1:
                            yield try_get_value(args[0])
                        else:
                            yield try_get_value(args[1:])
                       

                        
            if hasattr(keywords, '__len__') and  len(keywords) > 0:
                # find in keyword args
                for k in keywords:
                    # Yields values from assignments, like `timeout = 1`
                    # But this solution has tradeoffs. Random names for `lookup()` will return
                    # none, not raising stop iteration exception.
                    if isinstance(k, str):
                        yield try_get_value(k)
                    if( k.arg == key_name ):
                        yield try_get_value(k.value)


def try_get_value( arg_obj:Any ) -> Any:
    """try to get the actual value from value-class of AST node"""
    arg_type = type(arg_obj).__name__

    if arg_type == "Str":
        return arg_obj.s

    if arg_type == "NameConstant":
        return arg_obj.value

    if arg_type == "List":
        # look in to list items
        return ",".join( [ try_get_value(v) for v in arg_obj.elts ])

    if arg_type == "Num":
        return arg_obj.n
    
    if arg_type == "Name":
        return arg_obj.id
    
    if arg_type == "Attribute":
        return try_get_value(arg_obj.value)

    return arg_obj

