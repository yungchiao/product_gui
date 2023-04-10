
export type ErrorDetail = {
  isError: boolean,
  errorRes: string
};

/**
 * Extracts all fields of target type and transform their types to ErrorDetail. The new fields store in `errors` field.
 */
export type ExtractForValidationDetail<T extends object> = { errors: { [K in keyof T]?: T[K] extends object ? ExtractForValidationDetail<T[K]> : ErrorDetail } };
/**
 * Generates from all fields except `errors` of target type, and append a new field `errors` where stores all validation details(ErrorDetail).
 */
export type WithVaildationErrors<T extends object, V = Omit<T, "errors">> = V extends object ? { [K in keyof V]: V[K] } & ExtractForValidationDetail<V> : never;


export type NumberRange = {
  min: number,
  max: number
};

export interface Validator {
  /**
   * 實作驗證邏輯, 回傳驗證結果. 如果是空陣列, 代表驗證 OK
   */
  validate(val: any): Array<ErrorDetail>; // TODO: can be generator function
}

/**
 * returns a empty list to represent a valid result
 */
const PASS = (): Array<ErrorDetail> => [];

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

/**
 * https://spark.apache.org/docs/2.4.6/configuration.html#spark-properties
 * 1b (bytes)
1k or 1kb (kibibytes = 1024 bytes)
1m or 1mb (mebibytes = 1024 kibibytes)
1g or 1gb (gibibytes = 1024 mebibytes)
1t or 1tb (tebibytes = 1024 gibibytes)
1p or 1pb (pebibytes = 1024 tebibytes)
 */
class SparkRamDriverValidator implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([0-9]+)|([0-9]+.[0-9]{1,2}))(k|m|g|t|p)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "記憶體數量不正確, 請輸入 2g, 0.5g, 128m" }];
    }
    return PASS();
  }
}


class LabelTableNameValidator implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_]+(\.?)[a-z0-9_]+( *,)|(,* ))*)([a-z0-9_]+(\.?)[a-z0-9_]+)$/gi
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

class LabelColNameValidator implements Validator {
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

class LabelTimeColNameValidator implements Validator {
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


class LabelFieldNameValidator implements Validator {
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

class DatabaseNameSearchValidator implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern1 = /^(([a-z0-9_#$]+( *,)|(,* ))*)([a-z0-9_#$]+( *))$/gi
    const hasError = !verifyPattern1.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "搜尋資料庫名稱不合理" }];
    }
    return PASS();
  }
}

class DatabaseNameOutputValidator implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern1 = /^([a-z0-9_#$]+)$/gi
    const hasError = !verifyPattern1.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "輸出資料庫名稱不合理" }];
    }
    return PASS();
  }
}

class TableListValidator implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_]+\.[a-z0-9_]+( *,)|(,* ))*)([a-z0-9_]+\.[a-z0-9_]+( *))$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "欄位不合理" }];
    }
    return PASS();
  }
}

class KeyTableNameValidator implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_]+(\.?)[a-z0-9_]+( *,)|(,* ))*)([a-z0-9_]+(\.?)[a-z0-9_]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "資料表名稱不合理" }];
    }
    return PASS();
  }
}

class KeyIdColValidator implements Validator {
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

class KeyTimeColValidator implements Validator {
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

class DuplicatedValuesValidator implements Validator {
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

class CommonNumberRangeValidator implements Validator {
  private _range: NumberRange;
  private _isAcceptEmpty: boolean;
  constructor(args: { range: NumberRange, isAcceptEmpty?: boolean } | NumberRange) {
    // tumblebug 專案只用到 NumberRange 作為參數; 因此加入 type guard.
    if( "range" in args ){
      this._range = args.range;
      this._isAcceptEmpty = args.isAcceptEmpty || false;
    }else{
      this._range = args;
      this._isAcceptEmpty = false;
    }
  }

  public validate(val: number): Array<ErrorDetail> {
    const common: CommonNumberValidator = new CommonNumberValidator();
    let errors = common.validate(val);

    const isNumberPatternError = /^(0[\d]+)|(0\d+\\.)$/g.test(String(val));
    const minIsInteger = /^[1-9]+$/g.test(String(this._range.min));
    const valIsInteger = /^([1-9]{1})?[0-9]+$/g.test(String(val));
    const inRange = (val >= this._range.min) && (val <= this._range.max);
    const valIsEmpty = String(val).length === 0 || val === null;

    if (valIsEmpty && this._isAcceptEmpty) {
      return errors
    }

    if (isNumberPatternError) {
      errors.push({ isError: true, errorRes: "數字不合法, 格式錯誤" });
    }

    if (!isNumberPatternError) {
      if (minIsInteger && !valIsInteger && inRange) {
        errors.push({ isError: true, errorRes: "數字不合法, 不能有小數點" });
      }

      if (val < this._range.min) {
        errors.push({ isError: true, errorRes: `數字不合法, 最小是 ${this._range.min}` });
      }

      if (val > this._range.max) {
        errors.push({ isError: true, errorRes: `數字不合法, 最大是 ${this._range.max}` });
      }
    }

    return errors;
  }

}

class CommonNumberOfCompareTargetValidator implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([+]*)|([-]{1}))(([\d]+\.[\d]+)|([\d]+))$/g
    const isNumberPatternError = /^(0[\d]+)|(0\d+\\.)$/g.test(String(val));
    const hasError = !verifyPattern.test(val) || isNumberPatternError
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "比較目標數值不合理" }]
    }

    return PASS()
  }
}

/**
 * Tumblebug 專用. 
 * https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/136
 * 
 */
class MutualExclusiveColumnsValidator implements Validator {
  public validate(val: any): Array<ErrorDetail> {

    const errors: ErrorDetail[] = PASS();

    type dbnames = string;
    type tables = string;
    type Scope = {
      dbs: dbnames,
      included: tables,
      excluded: tables
    }

    const scope = val as Scope;
    const databases = scope.dbs.trim().split(",").map((v) => v.trim());
    const includedTables = scope.included.length > 0 ? scope.included.trim().split(",") : [];
    const excluedTables = scope.excluded.length > 0 ? scope.excluded.trim().split(",") : [];

    console.log(`validating scope ${scope.dbs} | ${scope.included} | ${scope.excluded}`)
    let errorsDb: ErrorDetail = {isError: false, errorRes: ""};
    let errorsIncludedTables: ErrorDetail = {isError: false, errorRes: ""};
    let errorsExcludedTables: ErrorDetail = {isError: false, errorRes: ""};

    if (includedTables.length == 0 && excluedTables.length == 0) {
      return [errorsDb, errorsIncludedTables, errorsExcludedTables];
    }

    
    let unknownDbs: string[] = [];
    includedTables.forEach((v) => {
      const dbName = v.trim().split(".")[0];
      console.log('checking1 ', dbName);
      if (dbName && !databases.includes(dbName)) {
        
        // errors.push({ isError: true, errorRes: `資料庫: ${dbName} 沒有在搜尋範圍內` })
        unknownDbs.push(dbName)
      }
    });

    if( unknownDbs.length > 0 ){
      errorsIncludedTables.isError = true;
      errorsIncludedTables.errorRes = `資料庫: ${unknownDbs.join(",")} 沒有在搜尋範圍內`
    }

    unknownDbs = [];
    excluedTables.forEach((v) => {
      const dbName = v.trim().split(".")[0];
      console.log('checking2 ', dbName);
      if (dbName && !databases.includes(dbName)) {
        console.log('.... dbname', dbName, databases)
        // errors.push({ isError: true, errorRes: `資料庫: ${dbName} 沒有在搜尋範圍內` })
        unknownDbs.push(dbName);
      }
    });

    if( unknownDbs.length > 0 ){
      errorsExcludedTables.isError = true;
      errorsExcludedTables.errorRes = `資料庫: ${unknownDbs.join(",")} 沒有在搜尋範圍內`
    }

    const includedDBs = includedTables.map((v) => v.trim().split(".")[0]);
    const excludedDBs = excluedTables.map((v) => v.trim().split(".")[0]);

    let invalidExcluedDbs:string[] = [];
    excludedDBs.forEach((v) => {
      if (v.length > 0 && includedDBs.includes(v)) {
        // errorsExcludedTables = { isError: true, errorRes: `資料庫 ${v} 不應該同時出現在搜尋與排除範圍` }
        invalidExcluedDbs.push(v);
      }
    });

    if(invalidExcluedDbs.length > 0){
      errorsExcludedTables.isError = true;
      errorsExcludedTables.errorRes += `資料庫 ${invalidExcluedDbs.join(",")} 不應該同時出現在搜尋與排除範圍`
    }

    return [errorsDb, errorsIncludedTables, errorsExcludedTables];
  }
}

class MultipleValuesLenValidator implements Validator {
  public validate(o: any): Array<ErrorDetail> {
    const { val, compareVal } = o
    if (val !== compareVal) {
      return [{ isError: true, errorRes: "欄位內容數量不一致" }]
    }
    return PASS()
  }
}

class MultipleDataColValidator implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_]+( *,)|(,* ))*)([a-z0-9_]+( *))$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "資料表欄位不合理" }]
    }
    return PASS()
  }
}

class FieldsDataCutColValidator implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^(([a-z0-9_]+( *,)|(,* ))*)([a-z0-9_]+( *))$|^([*]{1})$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "修剪欄位不合理" }]
    }
    return PASS()
  }
}

class DataStreamNameValidator implements Validator {
  public validate(val: any): Array<ErrorDetail> {
    const verifyPattern = /^([a-z0-9_]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    if (hasError && len > 0) {
      return [{ isError: true, errorRes: "名稱格式錯誤" }]
    }
    return PASS()
  }
}

class DataStreamNameDuplicatedValuesValidator implements Validator {
  public validate(ob: any): Array<ErrorDetail> {
    const { val, compareAry } = ob
    const hasSameVal = compareAry.includes(val)

    if (hasSameVal && val !== "" && compareAry.length !== 0) {
      return [{ isError: true, errorRes: "不應該有重複的名稱" }]
    }
    return PASS()
  }
}


/**
 * Factory method. Gets the validator instance.
 * @param name name of the target you would like to validate
 * @param args additional properties for the validation rules
 */
const getValidator = (name: string, args: any = null): Validator => {
  switch (name) {
    case "DataStreamName":
      return new DataStreamNameValidator()
    case "DataStreamNameHasDuplicatedValues":
      return new DataStreamNameDuplicatedValuesValidator()
    case "RequiredField":
      return new RequiredFieldValiator();
    case "CommonNumber":
      return new CommonNumberValidator();
    case "CpuCoreNumber":
    case "NumExecutors":
    case "NumberRange":
      return new CommonNumberRangeValidator(args as { range: NumberRange, isAcceptEmpty?: boolean });
    case "SparkRamDriver":
    case "SparkRamExecutor":
      return new SparkRamDriverValidator()
    case "LabelTableName":
      return new LabelTableNameValidator()
    case "LabelColName":
      return new LabelColNameValidator()
    case "LabelTimeColName":
      return new LabelTimeColNameValidator()
    case "LabelFieldName":
      return new LabelFieldNameValidator()
    case "FeatureDatabase":
      return new DatabaseNameSearchValidator()
    case "DatabaseName":
      return new DatabaseNameOutputValidator()
    case "FeatureIncluded":
    case "FeatureExcluded":
    case "ReferenceTables":
      return new TableListValidator()
    case "KeyTableName":
      return new KeyTableNameValidator()
    case "KeyIdCol":
      return new KeyIdColValidator()
    case "KeyTimeCol":
      return new KeyTimeColValidator()
    case "CompareDataIsSame":
      return new DuplicatedValuesValidator();
    case "ProjectName":
      return new ProjectNameValidator();
    case "MutualExclusiveColumnName":
      return new MutualExclusiveColumnsValidator();
    case "CompareValueLenIsSame":
      return new MultipleValuesLenValidator()
    case "MultipleDataCol":
      return new MultipleDataColValidator()
    case "FieldsDataCutCol":
      return new FieldsDataCutColValidator()
    case "CommonNumberOfCompareTarget":
      return new CommonNumberOfCompareTargetValidator()

  }
  throw new Error(`validator not found for ${name}`);
}

export default getValidator;