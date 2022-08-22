import ast
from ast import Call, FunctionDef, NodeVisitor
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

    def visit_FunctionDef(self, node: FunctionDef) -> Any:
        self.functions.append(node)
        return super().generic_visit(node)

    def visit_Call(self, node: Call) -> Any:
        self.calls.append(node)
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
    
    return all_args



def lookup(key_name:str, arg_map: Dict):
    """Looks for the value in the parsed key-arguments-value map.
    Returns a generator. If the key_name can be found multiple time, you can iterate and get values all.
    Otherwise, no value will yield.
    """
    if key_name is None:
        raise Exception("key can not be None")

    for k, list_args in arg_map.items():
        for item in list_args:
            name, args, keywords = item
            # print(f"{name} | {args} | {keywords} \n")
            if len(args) > 0:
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
                       

                        
            if len(keywords) > 0:
                # find in keyword args
                for k in keywords:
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

