
export type ErrorDetail = {
  isError: boolean,
  errorRes: string
}

export type NumberRange = {
  min: number,
  max: number
}

export interface Validator {
  /**
   * 實作驗證邏輯, 回傳驗證結果. 如果是空陣列, 代表驗證 OK
   */
  validate(val: any): Array<ErrorDetail>; // TODO: can be generator function
}

export interface NumberRangeValidator{
  /**
   * 驗證數字的範圍是否合法
   * @param val value to be validated
   * @param range a particular range to be test with
   */
  validate(val:number, range: NumberRange ):Array<ErrorDetail>;
}
/**
 * returns a empty list to represent a valid result
 */
const PASS = ():Array<ErrorDetail> => [] ;

/**
 * 一般用途的「必填欄位」validator.
 */
class RequiredFieldValiator implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    if (val == null || String(val).trim().length == 0) {
      return [{ isError: true, errorRes: "必填欄位" }]
    }

    return PASS();

  }
}

class SparkRamDriver implements Validator {
  public validate(val: string): Array<ErrorDetail> {
    const verifyPattern = /^(([0-9]+)|([0-9]+.[0-9]{1,2}))(GB|MB)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "記憶體數量不正確, 請輸入 2GB, 0.5GB, 128MB" }];
    }
    return PASS();
  }
}


class SparkRamExecutor implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([0-9]+)|([0-9]+.[0-9]{1,2}))(GB|MB)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "記憶體數量不正確, 請輸入 2GB, 0.5GB, 128MB" }];
    }
    return PASS();
  }
}

class LabelTableName implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_.]+, )*)([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length;
    let errors: Array<ErrorDetail> = [];

    if (hasError && len > 0) {
      errors = [{ isError: true, errorRes: "請輸入英文、數字、底線符號(_)、點符號(.)" }];
    }
    errors = new RequiredFieldValiator().validate(val).concat(errors);
    return errors;
  }
}

class LabelColName implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_]+, )*)([a-z0-9_]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "欄位名稱不合理, 請輸入英文、數字、底線符號(_)" }];
    }
    return PASS();
  }
}

class LabelTimeColName implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^[a-z0-9_]+$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "欄位名稱不合理, 請輸入英文、數字、底線符號(_)" }];
    }
    return PASS();
  }
}


class LabelFieldName implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^[a-z0-9_]+$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "欄位名稱不合理" }]
    }
    return PASS();
  }
}

class DatabaseName implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern1 = /^(([a-z0-9_#$]+, )*)([a-z0-9_#$]+)$/gi
    const hasError = !verifyPattern1.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "資料庫名稱不合理" }];
    }
    return PASS();
  }
}

class FeatureIncluded implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_.]+, )*)([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "欄位不合理" }]
    }
    return PASS();
  }
}

class TableList implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_.]+, )*)([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "欄位不合理" }];
    }
    return PASS();
  }
}

class KeyTableName implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_.]+, )*)([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "資料表名稱不合理" }];
    }
    return PASS();
  }
}

class KeyIdCol implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_]+, )*)([a-z0-9_]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "ID 欄位不合理" }];
    }
    return PASS();
  }
}

class KeyTimeCol implements Validator {
  public validate(val: string): Array<ErrorDetail> {
    const verifyPattern = /^([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "時間欄位不合理" }]
    }
    return PASS();
  }
}

class CompareDataIsSame implements Validator {
  // public validate(val: string, compareVal: string) {
  public validate(o: any): Array<ErrorDetail> {
    const { val, compareVal } = o;
    const strToStrAry = (val: string) => val.split(", ")
    const targetStrAry = strToStrAry(val)
    const compareStrAry = strToStrAry(compareVal)
    const hasSameVal = targetStrAry.some(item => compareStrAry.includes(item))

    if (hasSameVal && val !== "" && compareVal !== "") {
      return [{ isError: true, errorRes: "不應該有重複的值" }];
    }
    return PASS();
  }
}

class ProjectNameValidator implements Validator {

  public validate(val: any): Array<ErrorDetail> {
    if (val == null || val.toString().trim() == "") {
      return [{ isError: true, errorRes: "專案名稱不能沒有" }];
    }

    const verifyPattern = /^[\u4e00-\u9fa5_\-a-z0-9]{3,100}$/gui
    const isValid = verifyPattern.test(val);
    const results: Array<ErrorDetail> = [];
    if (!isValid) {
      results.push({ isError: true, errorRes: "名稱不可用" });
    }

    // DEMO: 條件 2
    if (val.length < 3) {
      results.push({ isError: true, errorRes: "名字太短" });
    }

    // ... 可以多加很多驗證條件, 把結果用 array 傳回

    return results;
  }

}

class CommonNumberValidator implements Validator {
  public validate(val: any): Array<ErrorDetail> {

    if (isNaN(Number(val)) || 
        val >= Number.MAX_SAFE_INTEGER || 
        val <= Number.MIN_SAFE_INTEGER || 
        val == Number.NEGATIVE_INFINITY || 
        val == Number.POSITIVE_INFINITY) {
      return [{ isError: true, errorRes: "不合法的數字" }]
    }

    return PASS();
  }

}

class CommonNumberRangeValidator implements NumberRangeValidator{


  private _range: NumberRange;
  constructor(range:NumberRange){
    this._range = range;
  }

  public validate(val:number):Array<ErrorDetail>{
    const common:CommonNumberValidator = new CommonNumberValidator();
    let errors = common.validate(val);

      
    if( val < this._range.min ){
      errors.push({isError: true, errorRes: `數字不合法, 最小是 ${this._range.min}`});
    }
    
    if( val > this._range.max){
      errors.push({isError: true, errorRes: `數字不合法, 最大是 ${this._range.max}`});
    }

    return errors;
  }

}

/**
 * Factory method. Gets the validator instance.
 * @param name name of the target you would like to validate
 * @param args additional properties for the validation rules
 */
const getValidator = (name: string, args: any = null): Validator => {
  switch (name) {
    case "RequiredField":
      return new RequiredFieldValiator();
    case "CommonNumber":
        return new CommonNumberValidator();
    case "CpuCoreNumber":
    case "NumExecutors":
    case "NumberRange":
      return new CommonNumberRangeValidator(args as NumberRange);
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
    case "DatabaseName":
      return new DatabaseName()
    case "FeatureIncluded":
    case "FeatureExcluded":
    case "ReferenceTables":
      return new TableList()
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

  }
  throw new Error(`validator not found for ${name}`);
}

export default getValidator;