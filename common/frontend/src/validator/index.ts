export type ErrorDetail = {
  isError: boolean,
  errorRes: string
}

export interface Validator {
  /**
   * 實作驗證邏輯, 回傳驗證結果. 如果是空陣列, 代表驗證 OK
   */
  validate(val: any): Array<ErrorDetail>; // TODO: can be generator function
}

const PASS:Array<ErrorDetail> = [];

class SparkRamDriver implements Validator {
  public validate(val: string):Array<ErrorDetail> {
    const verifyPattern = /^[0-9]+(GB|MB)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if(hasError && len > 0){
      return [{isError: true, errorRes: "invalid value for RAM"}];
    }
    return PASS;
  }
}


class SparkRamExecutor implements Validator {
  public validate(val: any):Array<ErrorDetail> {
    const verifyPattern = /^[0-9]+(GB|MB)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if( hasError && len > 0 ){
      return [{isError: true, errorRes: "invalid value for RAM"}];
    }
    return PASS;
  }
}

class LabelTableName implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_.]+, )*)([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if( hasError && len > 0 ){
      return [{isError: true, errorRes: "invalid table name"}];
    }
    return PASS;
  }
}

class LabelColName implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_.]+, )*)([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if( hasError && len > 0 ){
      return [{isError:true, errorRes: "invalid column name"}];
    }
    return PASS;
  }
}

class LabelTimeColName implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^[a-z0-9_]+$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if(hasError && len > 0){
      return [{isError: true, errorRes: "invalid time column name"}];
    }
    return PASS;
  }
}


class LabelFieldName implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^[a-z0-9_]+$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if( hasError && len > 0 ){
      return [{isError: true, errorRes: "invalid label column name"}]
    }
    return PASS;
  }
}

class FeatureDatabase implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern1 = /^(([a-z0-9_.#$]+, )*)([a-z0-9_.#$]+)$/gi
    const hasError = !verifyPattern1.test(val)
    const len = val.length

    if( hasError && len > 0 ){
      return [{isError: true, errorRes: "invalid database name"}];
    }
    return PASS;
  }
}

class FeatureIncluded implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_.]+, )*)([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if( hasError && len > 0 ){
      return [{isError: true, errorRes: "invalid columns to included"}]
    }
    return PASS;
  }
}

class FeatureExcluded implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_.]+, )*)([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if(hasError && len > 0){
      return [{isError: true, errorRes: "invalid excluded columns"}];
    }
    return PASS;
  }
}

class KeyTableName implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if( hasError && len > 0 ){
      return [{isError: true, errorRes: "invalid table name"}];
    }
    return PASS;
  }
}

class KeyIdCol implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_]+, )*)([a-z0-9_]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if(hasError && len > 0){
      return [{isError:true, errorRes: "invalid id column name"}];
    }
    return PASS;
  }
}

class KeyTimeCol implements Validator {
  public validate(val: string): Array<ErrorDetail> {
    const verifyPattern = /^([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if(hasError && len > 0){
      return [{isError: true, errorRes: "invalid time column"}]
    }
    return PASS;
  }
}

class CompareDataIsSame implements Validator {
  // public validate(val: string, compareVal: string) {
  public validate(o:any): Array<ErrorDetail> {
    const { val, compareVal} = o;
    const strToStrAry = (val: string) => val.split(", ")
    const targetStrAry = strToStrAry(val)
    const compareStrAry = strToStrAry(compareVal)
    const hasSameVal = targetStrAry.some(item => compareStrAry.includes(item))

    if( hasSameVal && val !== "" && compareVal !== "" ){
      return [{isError: true, errorRes: "should not have same items "}];
    }
    return PASS;
  }
}

class ProjectNameValidator implements Validator {

  public validate(val: any): Array<ErrorDetail> {
    if (val == null || val.toString().trim() == "") {
      return [{ isError: true, errorRes: "Null or empty project name " }];
    }

    const verifyPattern = /^[\u4e00-\u9fa5_\-a-z0-9]{3,100}$/gui
    const isValid = verifyPattern.test(val);
    const results:Array<ErrorDetail> = [];
    if(!isValid){
      results.push({isError: true, errorRes: "invalid project name"});
    }

    // DEMO: 條件 2
    if(val.length < 3 ){
      results.push({isError: true, errorRes: "name too short"});
    }

    // ... 可以多加很多驗證條件, 把結果用 array 傳回

    return results;
  }



}



const getValidator = (name: string): Validator => {  
  switch (name) {
    case "SparkRamDriver":
      return new SparkRamDriver()
    case "SparkRamExecutor":
      return new SparkRamExecutor()
    case "LabelTableName":
      return new LabelTableName()
    case "LabelColName":
      return new LabelColName()
    case "LabelTimeColName":
      return new LabelTimeColName()
    case "LabelFieldName":
      return new LabelFieldName()
    case "FeatureDatabase":
      return new FeatureDatabase()
    case "FeatureIncluded":
      return new FeatureIncluded()
    case "FeatureExcluded":
      return new FeatureExcluded()
    case "KeyTableName":
      return new KeyTableName()
    case "KeyIdCol":
      return new KeyIdCol()
    case "KeyTimeCol":
      return new KeyTimeCol()
    case "CompareDataIsSame":
      return new CompareDataIsSame();
    case "ProjectName":
      return new ProjectNameValidator();
    default:
      throw new Error("validator not found");
  }
}

export default getValidator;