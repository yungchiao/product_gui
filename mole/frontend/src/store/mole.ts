import { defineStore } from 'pinia'
import { markRaw } from 'vue'
import axios from '../api/axiosConfig'
import getValidator from '../../../../common/frontend/src/validator'
import { type ErrorDetail, type WithVaildationErrors } from '../../../../common/frontend/src/validator'
import {
  CathayZooExpression,
  ComplexConvert,
  Drop,
  Trimmer,
  FieldConverter,
  Filter,
  Group,
  KeyGenerator,
  QueryExecutor,
  TimeFormatter
} from '../components/transformType'

import {
  CSV,
  Hive,
  MongoDB,
  MySQL,
  Oracle,
  SFTP,
  Teradata
} from '../components/sinkType'

import {
  AllowRange,
  AllowValues,
  DisallowValues,
  IOCount,
  StringVerifier,
  TimerVerifier,
  Unique,
  ValueVerifier
} from '../components/checkerType'

import { LogPrinter } from '../components/postworkType'

import ItemManager from '../components/common/ItemManager'
import { RESOLVE_FILTER } from '@vue/compiler-core'

type StartView = WithVaildationErrors<{
  projectName: string,
}>

type SourceType = {
  name: "HDFS" | "Hive" | "MongoDB" | "JDBC" | "SFTP" | "Hive JDBC Source",
  introduction: {
    name: string,
    des1: string,
    des2: string
  }
}

type HdfsFormat = {
  name: "CSV" | "JSON" | "PARQUET" | "ORC" | "TEXT"
}

type HdfsMode = {
  name: "PERMISSIVE" | "DROPMALFORMED" | "FAILFAST"
}

type JdbcDatabase = {
  name: "MySQL" | "Oracle" | "Teradata" | "SQL Server"
}

type SourceView = {
  sourceList: Readonly<Array<SourceType>>,
  curSourceListType: string,
  hdfs: WithVaildationErrors<{
    formatList: Readonly<Array<HdfsFormat>>,
    format: string,
    path: string,
    sep: string,
    schema: string,
    header: boolean,
    inferSchema: boolean,
    modeList: Readonly<Array<HdfsMode>>,
    mode: string,
  }>,
  hive: WithVaildationErrors<{
    query: string,
  }>,
  mongoDb: WithVaildationErrors<{
    path: string,
  }>,
  jdbc: WithVaildationErrors<{
    databaseList: Readonly<Array<JdbcDatabase>>,
    database: string,
    uri: string,
    user: string,
    password: string,
    query: string,
  }>,
  sftp: WithVaildationErrors<{
    host: string,
    port: string,
    user: string,
    password: string,
    format: string,
    inferSchema: boolean,
    header: boolean,
    sep: string,
    sourcePath: string,
    localTempPath: string,
    hdfsTempPath: string,
  }>,
  hiveJdbc: WithVaildationErrors<{
    uri: string,
    user: string,
    password: string,
    kerboeros: string,
    query: string,
    columnName: string,
    partitionNumber: string,
    whereClause: string,
    allowColumnNull: boolean,
  }>
}

type TransformProgramType = {
  name:
  "Complex Convert" | "Drop" |
  "Field Converter" | "Filter" |
  "Group" | "Key Generator" |
  "Query Executor" | "Time Formatter" |
  "Trimmer" | "CathayZoo Expression"
}

type FilterOperator = {
  name: "大於" | "小於" | "大於等於" | "小於等於" | "等於" | "不等於"
}

type FilterAggregate = {
  name: "sum" | "count" | "max" | "min" | "avg"
}

type TrimerCutType = {
  name: "All" | "Right" | "Left"
}

export type TransformComplexConvert = WithVaildationErrors<{
  fieldName: string,
  fieldType: string
  sourceCols: string,
  dropSource: boolean,
}> & Item;


export type TransformDrop = WithVaildationErrors<{
  dropName: string,
}> & Item;

export type TransformFieldConverter = WithVaildationErrors<{
  from: string,
  to: string,
}> & Item;

export type TransformFilter = WithVaildationErrors<{
  fieldName: string,
  operator: string,
  value: string,
  operatorListActiveIndex: number,
}> & Item;

export type TransformGroup = WithVaildationErrors<{
  key: string,
  aggregate: string,
  aggregateFields: string,
  aggregateListActiveIndex: number,
}> & Item;

export type TransformKeyGenerator = WithVaildationErrors<{
  keyField: string,
  keyName: string,
}> & Item;

export type TransformQueryExecutor = WithVaildationErrors<{
  sourceViewName: string,
  tempViews: string,
  query: string,
}> & Item;

export type TransformTimeFormatter = WithVaildationErrors<{
  field: string,
  format: string,
  outputName: string,
}> & Item;

export type TransformTrimmer = WithVaildationErrors<{
  stringCol: string,
  stringCutType: string,
  stringCutTypeListActiveIndex: number,
}> & Item;

export type TransformExpressionTransformer = WithVaildationErrors<{
  colName: string,
  operation: string,
}> & Item;

/**
 * abstract processs item for step of ETL
 */
type Item = {
  id: string,
  kind: string,
  name: string
}


type TransformTypeMap = {
  "Complex Convert": TransformComplexConvert,
  "Drop": TransformDrop,
  "Filter": TransformFilter,
  "Field Converter": TransformFieldConverter,
  "Group": TransformGroup,
  "Key Generator": TransformKeyGenerator,
  "Query Executor": TransformQueryExecutor,
  "Time Formatter": TransformTimeFormatter,
  "Trimmer": TransformTrimmer,
  "CathayZoo Expression": TransformExpressionTransformer
}

type TransformItems = Required<Item> & Partial<TransformComplexConvert & TransformFieldConverter & TransformDrop &
  TransformFilter & TransformGroup & TransformKeyGenerator & TransformQueryExecutor & TransformTimeFormatter
  & TransformTrimmer & TransformExpressionTransformer>;

type TransformView = {
  transformProgramTypes: Readonly<Array<TransformProgramType>>,
  transformProgramTypeCom: TransformProgramTypeCom,
  curActiveProgramItemIdx: number,
  itemManager: ItemManager<TransformItems>,
  transformObjectDefaults: TransformTypeMap,
  transformName: string,
  transformKind: string,
  errors: { transformName: ErrorDetail }
}

type TransformProgramTypeCom = {
  "CathayZooExpression": typeof CathayZooExpression,
  "ComplexConvert": typeof ComplexConvert,
  "Drop": typeof Drop,
  "FieldConverter": typeof FieldConverter,
  "Filter": typeof Filter,
  "Group": typeof Group,
  "KeyGenerator": typeof KeyGenerator,
  "QueryExecutor": typeof QueryExecutor,
  "TimeFormatter": typeof TimeFormatter,
  "Trimmer": typeof Trimmer
}

type SinkProgramType = {
  name:
    "Hive" | "CSV" | "MongoDB" | "MySQL" |
    "Oracle" | "Cathay Zoo - SFTP" | "Cathay Zoo - Teradata"
}

type SinkProgramTypeCom = {
  "Hive": typeof Hive,
  "CSV": typeof CSV,
  "MongoDB": typeof MongoDB,
  "MySQL": typeof MySQL,
  "Oracle": typeof Oracle,
  "CathayZoo-SFTP": typeof SFTP,
  "CathayZoo-Teradata": typeof Teradata
}

type OperationType = {
  name: "Overwrite" | "Append"
}

export type SinkHive = WithVaildationErrors<{
  databaseName: string,
  operation: string,
  operatorListActiveIndex: number,
  tableName: string,
  partition: string,
  partitionSize: string,
  dateCast: boolean,
  timeCast: boolean,
  decimalCast: boolean,
}> & Item

export type SinkCsv = WithVaildationErrors<{
  path: string,
  operation: string,
  operatorListActiveIndex: number,
  partitionSize: string,
  header: boolean,
  step: string,
}> & Item

export type SinkMySql = WithVaildationErrors<{
  uri: string,
  operation: string,
  operatorListActiveIndex: number,
  databaseName: string,
  table: string,
  userName: string,
  password: string,
}> & Item

export type SinkOracle = WithVaildationErrors<{
  uri: string,
  operation: string,
  operatorListActiveIndex: number,
  databaseName: string,
  table: string,
  userName: string,
  password: string,
}> & Item

export type SinkMongoDb = WithVaildationErrors<{
  path: string,
  operation: string
  operatorListActiveIndex: number
}> & Item

export type SinkTeradata = WithVaildationErrors<{
  uri: string,
  operation: string,
  databaseName: string,
  table: string,
  user: string,
  password: string,
  keepSchema: boolean
  operatorListActiveIndex: number
}> & Item

export type SinkSftp = WithVaildationErrors<{
  host: string,
  operation: string,
  sep: string,
  localTempPath: string,
  hdfsTempPath: string,
  portNumber: string,
  path: string,
  user: string,
  password: string,
  header: boolean,
  operatorListActiveIndex: number
}> & Item

type SinkItems = Required<Item> & Partial<
  SinkHive & SinkCsv & SinkMySql & SinkOracle &
  SinkMongoDb & SinkTeradata & SinkSftp
>

type SinkTypeMap = {
  "Hive": SinkHive,
  "CSV": SinkCsv,
  "MySQL": SinkMySql,
  "Oracle": SinkOracle,
  "MongoDB": SinkMongoDb,
  "Cathay Zoo - SFTP": SinkSftp,
  "Cathay Zoo - Teradata": SinkTeradata
}

type SinkView = {
  sinkProgramTypes: Array<SinkProgramType>,
  sinkProgramTypeCom: SinkProgramTypeCom,
  curActiveProgramItemIdx: number,
  itemManager: ItemManager<SinkItems>,
  sinkObjectDefaults: SinkTypeMap,
  sinkName: string,
  sinkKind: string,
  errors: { sinkName: ErrorDetail }
}

type CheckerProgramType = {
  name:
    "IOCount" | "Value Verifier" |
    "Allow Values" | "Disallow Values" |
    "Unique" | "Allow Range" |
    "Timer Verifier" | "String Verifier"
}

type CheckerProgramTypeCom = {
  "AllowRange": typeof AllowRange,
  "AllowValues": typeof AllowValues,
  "DisallowValues": typeof DisallowValues,
  "IOCount": typeof IOCount,
  "StringVerifier": typeof StringVerifier,
  "TimerVerifier": typeof TimerVerifier,
  "Unique": typeof Unique,
  "ValueVerifier": typeof ValueVerifier
}

export type CheckerAllowRange = WithVaildationErrors<{
  column: string,
  range: string
}> & Item

export type CheckerAllowValues = WithVaildationErrors<{
  columns: string,
  values: string
}> & Item

export type CheckerDisallowValues = WithVaildationErrors<{
  columns: string,
  values: string
}> & Item

export type CheckerIOCount = WithVaildationErrors<{
  value: string,
  compare: string,
  compareListActiveIndex: number
}> & Item

export type CheckerStringVerifier = WithVaildationErrors<{
  column: string,
  compare: string,
  compareListActiveIndex: number,
  string: string,
  enableRegularExpression: boolean
}> & Item

export type CheckerTimerVerifier = WithVaildationErrors<{
  column: string,
  compare: string,
  compareListActiveIndex: number,
  time: string,
  format: string
}> & Item

export type CheckerUnique = WithVaildationErrors<{
  fields: string
}> & Item

export type CheckerValueVerifier = WithVaildationErrors<{
  column: string,
  compare: string,
  compareListActiveIndex: number,
  number: string
}> & Item

type CheckerItems = Required<Item> & Partial<
  CheckerAllowRange & CheckerAllowValues &
  CheckerDisallowValues & CheckerIOCount &
  CheckerStringVerifier & CheckerTimerVerifier &
  CheckerUnique & CheckerValueVerifier
>

type CheckerTypeMap = {
  "Allow Range": CheckerAllowRange,
  "Allow Values": CheckerAllowValues,
  "Disallow Values": CheckerDisallowValues,
  "IOCount": CheckerIOCount,
  "String Verifier": CheckerStringVerifier,
  "Timer Verifier": CheckerTimerVerifier,
  "Unique": CheckerUnique,
  "Value Verifier": CheckerValueVerifier
}

type CheckerIoCountCompareType = {
  name: "=" | ">" | "<" | ">=" | "<=" | "!="
}

type CheckerCommonCompareType = {
  name: "=" | ">" | "<" | ">=" | "<=" | "!=" | "include" | "exclude"
}

type CheckerStringVerifierCompareType = {
  name: "=" | "!=" | "include" | "exclude"
}

type CheckerViewCommon = {
  checkerProgramTypes: Array<CheckerProgramType>,
  checkerProgramTypeCom: CheckerProgramTypeCom,
  checkerObjectDefaults: CheckerTypeMap
}

type TransformCheckerView = {
  itemManager: ItemManager<CheckerItems>,
  curActiveProgramItemIdx: number,
  checkerName: string,
  checkerKind: string,
  errors: { checkerName: ErrorDetail }
}

type SinkCheckerView = {
  itemManager: ItemManager<CheckerItems>,
  curActiveProgramItemIdx: number,
  checkerName: string,
  checkerKind: string,
  errors: { checkerName: ErrorDetail }
}

type PostworkItems = Required<Item> & Partial<PostworkLogPrinter>

export type PostworkLogPrinter = WithVaildationErrors<{}> & Item

type PostworkProgramType = {
  name: "Log Printer"
}

type PostworkTypeMap = {
  "Log Printer": PostworkLogPrinter
}

type PostworkTypeCom = {
  "LogPrinter": typeof LogPrinter
}

type PostworkView = {
  itemManager: ItemManager<PostworkItems>,
  postworkProgramTypes: Array<PostworkProgramType>,
  postworkProgramTypeCom: PostworkTypeCom,
  postworkObjectDefaults: PostworkTypeMap,
  curActiveProgramItemIdx: number,
  postworkName: string,
  postworkKind: string,
  errors: { postworkName: ErrorDetail }
}

type Mole = {
  tabList: Readonly<Array<string>>,
  transformOperatorList: Readonly<Array<FilterOperator>>,
  sinkOperatorList: Readonly<Array<OperationType>>
  aggregateList: Readonly<Array<FilterAggregate>>,
  stringCutTypeList: Readonly<Array<TrimerCutType>>,
  checkerIoCountCompareList: Readonly<Array<CheckerIoCountCompareType>>,
  checkerCommonCompareList: Readonly<Array<CheckerCommonCompareType>>,
  checkerStringVerifierCompareList: Readonly<Array<CheckerStringVerifierCompareType>>,
  isItemCreatorOpen: boolean,
  isAlertPopupOpen: boolean,
  startView: StartView,
  sourceView: SourceView,
  transformView: TransformView,
  sinkView: SinkView,
  transformCheckerView: TransformCheckerView,
  sinkCheckerView: SinkCheckerView,
  checkerViewCommon: CheckerViewCommon,
  postworkView: PostworkView
}

export const useMoleStore = defineStore('mole', {
  state: (): Mole => ({
    tabList: [
      "Start",
      "Source",
      "Transform Checker<br /><選填>",
      "Transform",
      "Sink Checker<br /><選填>",
      "Sink",
      "Postwork<br /><選填>",
      "Export"
    ],
    transformOperatorList: [
      { name: "大於" },
      { name: "小於" },
      { name: "大於等於" },
      { name: "小於等於" },
      { name: "等於" },
      { name: "不等於" }
    ],
    sinkOperatorList: [
      { name: "Overwrite" },
      { name: "Append" }
    ],
    aggregateList: [
      { name: "sum" },
      { name: "count" },
      { name: "max" },
      { name: "min" },
      { name: "avg" }
    ],
    stringCutTypeList: [
      { name: "All" },
      { name: "Right" },
      { name: "Left" }
    ],
    checkerIoCountCompareList: [
      { name: "=" },
      { name: ">" },
      { name: "<" },
      { name: ">=" },
      { name: "<=" },
      { name: "!=" },
    ],
    checkerCommonCompareList: [
      { name: "=" },
      { name: ">" },
      { name: "<" },
      { name: ">=" },
      { name: "<=" },
      { name: "!=" },
      { name: "include" },
      { name: "exclude" },
    ],
    checkerStringVerifierCompareList: [
      { name: "=" },
      { name: "!=" },
      { name: "include" },
      { name: "exclude" }
    ],
    isItemCreatorOpen: false,
    isAlertPopupOpen: false,
    startView: {
      projectName: "",
      errors: {
        projectName: {
          isError: false,
          errorRes: ""
        }
      }
    },
    sourceView: {
      curSourceListType: "",
      sourceList: [
        {
          name: "HDFS",
          introduction: {
            name: "HDFS 資料庫",
            des1: "說明",
            des2: "說明"
          }
        },
        {
          name: "Hive",
          introduction: {
            name: "Hive 資料庫",
            des1: "說明",
            des2: "說明"
          }
        },
        {
          name: "MongoDB",
          introduction: {
            name: "MongoDB 資料庫",
            des1: "說明",
            des2: "說明"
          }
        },
        {
          name: "JDBC",
          introduction: {
            name: "JDBC 之支援資料庫",
            des1: "說明",
            des2: "說明"
          }
        },
        {
          name: "SFTP",
          introduction: {
            name: "SFTP",
            des1: "說明",
            des2: "說明"
          }
        },
        {
          name: "Hive JDBC Source",
          introduction: {
            name: "JDBC 之支援資料庫",
            des1: "說明",
            des2: "說明"
          }
        }
      ],
      hdfs: {
        format: "",
        path: "",
        sep: "",
        schema: "",
        header: false,
        inferSchema: false,
        mode: "",
        formatList: [
          { name: "CSV" },
          { name: "JSON" },
          { name: "PARQUET" },
          { name: "ORC" },
          { name: "TEXT" }
        ],
        modeList: [
          { name: "PERMISSIVE" },
          { name: "DROPMALFORMED" },
          { name: "FAILFAST" }
        ],
        errors: {
          format: {
            isError: false,
            errorRes: ""
          },
          path: {
            isError: false,
            errorRes: ""
          },
          sep: {
            isError: false,
            errorRes: ""
          },
          schema: {
            isError: false,
            errorRes: ""
          },
          header: {
            isError: false,
            errorRes: ""
          },
          inferSchema: {
            isError: false,
            errorRes: ""
          },
          mode: {
            isError: false,
            errorRes: ""
          }
        }
      },
      hive: {
        query: "",
        errors: {
          query: {
            isError: false,
            errorRes: ""
          }
        }
      },
      mongoDb: {
        path: "",
        errors: {
          path: {
            isError: false,
            errorRes: ""
          }
        }
      },
      jdbc: {
        database: "",
        uri: "",
        user: "",
        password: "",
        query: "",
        databaseList: [
          { name: "MySQL" },
          { name: "Oracle" },
          { name: "Teradata" },
          { name: "SQL Server" }
        ],
        errors: {
          database: {
            isError: false,
            errorRes: ""
          },
          uri: {
            isError: false,
            errorRes: ""
          },
          user: {
            isError: false,
            errorRes: ""
          },
          password: {
            isError: false,
            errorRes: ""
          },
          query: {
            isError: false,
            errorRes: ""
          },
        }
      },
      sftp: {
        host: "",
        port: "",
        user: "",
        password: "",
        format: "",
        inferSchema: false,
        header: false,
        sep: "",
        sourcePath: "",
        localTempPath: "",
        hdfsTempPath: "",
        errors: {
          host: {
            isError: false,
            errorRes: ""
          },
          port: {
            isError: false,
            errorRes: ""
          },
          user: {
            isError: false,
            errorRes: ""
          },
          password: {
            isError: false,
            errorRes: ""
          },
          format: {
            isError: false,
            errorRes: ""
          },
          inferSchema: {
            isError: false,
            errorRes: ""
          },
          header: {
            isError: false,
            errorRes: ""
          },
          sep: {
            isError: false,
            errorRes: ""
          },
          sourcePath: {
            isError: false,
            errorRes: ""
          },
          localTempPath: {
            isError: false,
            errorRes: ""
          },
          hdfsTempPath: {
            isError: false,
            errorRes: ""
          },
        }
      },
      hiveJdbc: {
        uri: "",
        user: "",
        password: "",
        kerboeros: "",
        query: "",
        columnName: "",
        partitionNumber: "",
        whereClause: "",
        allowColumnNull: false,
        errors: {
          uri: {
            isError: false,
            errorRes: ""
          },
          user: {
            isError: false,
            errorRes: ""
          },
          password: {
            isError: false,
            errorRes: ""
          },
          kerboeros: {
            isError: false,
            errorRes: ""
          },
          query: {
            isError: false,
            errorRes: ""
          },
          columnName: {
            isError: false,
            errorRes: ""
          },
          partitionNumber: {
            isError: false,
            errorRes: ""
          },
          whereClause: {
            isError: false,
            errorRes: ""
          },
          allowColumnNull: {
            isError: false,
            errorRes: ""
          }
        }
      }
    },
    transformView: {
      transformName: "",
      transformKind: "",
      curActiveProgramItemIdx: -1,
      itemManager: new ItemManager([]),
      transformProgramTypes: [
        { name: "Complex Convert" },
        { name: "Drop" },
        { name: "Field Converter" },
        { name: "Filter" },
        { name: "Group" },
        { name: "Key Generator" },
        { name: "Query Executor" },
        { name: "Time Formatter" },
        { name: "Trimmer" },
        { name: "CathayZoo Expression" }
      ],
      errors: {
        transformName: {
          isError: false,
          errorRes: ""
        }
      },
      transformObjectDefaults: {
        "Complex Convert": {
          id: "",
          kind: "",
          name: "",
          fieldName: "",
          fieldType: "",
          sourceCols: "",
          dropSource: false,
          errors: {
            fieldName: {
              isError: false,
              errorRes: ""
            },
            fieldType: {
              isError: false,
              errorRes: ""
            },
            sourceCols: {
              isError: false,
              errorRes: ""
            },
            dropSource: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "Drop": {
          id: "",
          kind: "",
          name: "",
          dropName: "",
          errors: {
            dropName: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "Field Converter": {
          id: "",
          kind: "",
          name: "",
          from: "",
          to: "",
          errors: {
            from: {
              isError: false,
              errorRes: ""
            },
            to: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "Filter": {
          id: "",
          kind: "",
          name: "",
          fieldName: "",
          operator: "",
          value: "",
          operatorListActiveIndex: 0,
          errors: {
            fieldName: {
              isError: false,
              errorRes: ""
            },
            operator: {
              isError: false,
              errorRes: ""
            },
            value: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "Group": {
          id: "",
          kind: "",
          name: "",
          key: "",
          aggregate: "",
          aggregateFields: "",
          aggregateListActiveIndex: 0,
          errors: {
            key: {
              isError: false,
              errorRes: ""
            },
            aggregate: {
              isError: false,
              errorRes: ""
            },
            aggregateFields: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "Key Generator": {
          id: "",
          kind: "",
          name: "",
          keyField: "",
          keyName: "",
          errors: {
            keyField: {
              isError: false,
              errorRes: ""
            },
            keyName: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "Query Executor": {
          id: "",
          kind: "",
          name: "",
          sourceViewName: "",
          tempViews: "",
          query: "",
          errors: {
            sourceViewName: {
              isError: false,
              errorRes: ""
            },
            tempViews: {
              isError: false,
              errorRes: ""
            },
            query: {
              isError: false,
              errorRes: ""
            },
          }
        },
        "Time Formatter": {
          id: "",
          kind: "",
          name: "",
          field: "",
          format: "",
          outputName: "",
          errors: {
            field: {
              isError: false,
              errorRes: ""
            },
            format: {
              isError: false,
              errorRes: ""
            },
            outputName: {
              isError: false,
              errorRes: ""
            },
          }
        },
        "Trimmer": {
          id: "",
          kind: "",
          name: "",
          stringCol: "",
          stringCutType: "",
          stringCutTypeListActiveIndex: 0,
          errors: {
            stringCol: {
              isError: false,
              errorRes: ""
            },
            stringCutType: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "CathayZoo Expression": {
          id: "",
          kind: "",
          name: "",
          colName: "",
          operation: "",
          errors: {
            colName: {
              isError: false,
              errorRes: ""
            },
            operation: {
              isError: false,
              errorRes: ""
            }
          }
        }
      },
      transformProgramTypeCom: markRaw({
        "CathayZooExpression": CathayZooExpression,
        "ComplexConvert": ComplexConvert,
        "Drop": Drop,
        "FieldConverter": FieldConverter,
        "Filter": Filter,
        "Group": Group,
        "KeyGenerator": KeyGenerator,
        "QueryExecutor": QueryExecutor,
        "TimeFormatter": TimeFormatter,
        "Trimmer": Trimmer
      })
    },
    sinkView: {
      sinkName: "",
      sinkKind: "",
      curActiveProgramItemIdx: -1,
      itemManager: new ItemManager([]),
      sinkProgramTypes: [
        { name: "Hive" },
        { name: "CSV" },
        { name: "MongoDB" },
        { name: "MySQL" },
        { name: "Oracle" },
        { name: "Cathay Zoo - SFTP" },
        { name: "Cathay Zoo - Teradata" }
      ],
      errors: {
        sinkName: {
          isError: false,
          errorRes: ""
        }
      },
      sinkObjectDefaults: {
        "Hive": {
          id: "",
          kind: "",
          name: "",
          databaseName: "",
          operation: "",
          operatorListActiveIndex: 0,
          tableName: "",
          partition: "",
          partitionSize: "",
          dateCast: false,
          timeCast: false,
          decimalCast: false,
          errors: {
            databaseName: {
              isError: false,
              errorRes: ""
            },
            operation: {
              isError: false,
              errorRes: ""
            },
            tableName: {
              isError: false,
              errorRes: ""
            },
            partition: {
              isError: false,
              errorRes: ""
            },
            partitionSize: {
              isError: false,
              errorRes: ""
            },
            dateCast: {
              isError: false,
              errorRes: ""
            },
            timeCast: {
              isError: false,
              errorRes: ""
            },
            decimalCast: {
              isError: false,
              errorRes: ""
            },
          }
        },
        "CSV": {
          id: "",
          kind: "",
          name: "",
          path: "",
          operation: "",
          operatorListActiveIndex: 0,
          partitionSize: "",
          header: false,
          step: "",
          errors: {
            path: {
              isError: false,
              errorRes: ""
            },
            operation: {
              isError: false,
              errorRes: ""
            },
            partitionSize: {
              isError: false,
              errorRes: ""
            },
            header: {
              isError: false,
              errorRes: ""
            },
            step: {
              isError: false,
              errorRes: ""
            },
          }
        },
        "MongoDB": {
          id: "",
          kind: "",
          name: "",
          path: "",
          operation: "",
          operatorListActiveIndex: 0,
          errors: {
            path: {
              isError: false,
              errorRes: ""
            },
            operation: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "MySQL": {
          id: "",
          kind: "",
          name: "",
          uri: "",
          operation: "",
          operatorListActiveIndex: 0,
          databaseName: "",
          table: "",
          userName: "",
          password: "",
          errors: {
            uri: {
              isError: false,
              errorRes: ""
            },
            operation: {
              isError: false,
              errorRes: ""
            },
            databaseName: {
              isError: false,
              errorRes: ""
            },
            table: {
              isError: false,
              errorRes: ""
            },
            userName: {
              isError: false,
              errorRes: ""
            },
            password: {
              isError: false,
              errorRes: ""
            },
          }
        },
        "Oracle": {
          id: "",
          kind: "",
          name: "",
          uri: "",
          operation: "",
          operatorListActiveIndex: 0,
          databaseName: "",
          table: "",
          userName: "",
          password: "",
          errors: {
            uri: {
              isError: false,
              errorRes: ""
            },
            operation: {
              isError: false,
              errorRes: ""
            },
            databaseName: {
              isError: false,
              errorRes: ""
            },
            table: {
              isError: false,
              errorRes: ""
            },
            userName: {
              isError: false,
              errorRes: ""
            },
            password: {
              isError: false,
              errorRes: ""
            },
          }
        },
        "Cathay Zoo - SFTP": {
          id: "",
          kind: "",
          name: "",
          host: "",
          operation: "",
          operatorListActiveIndex: 0,
          sep: "",
          localTempPath: "",
          hdfsTempPath: "",
          portNumber: "",
          path: "",
          user: "",
          password: "",
          header: false,
          errors: {
            host: {
              isError: false,
              errorRes: ""
            },
            operation: {
              isError: false,
              errorRes: ""
            },
            sep: {
              isError: false,
              errorRes: ""
            },
            localTempPath: {
              isError: false,
              errorRes: ""
            },
            hdfsTempPath: {
              isError: false,
              errorRes: ""
            },
            portNumber: {
              isError: false,
              errorRes: ""
            },
            path: {
              isError: false,
              errorRes: ""
            },
            user: {
              isError: false,
              errorRes: ""
            },
            password: {
              isError: false,
              errorRes: ""
            },
            header: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "Cathay Zoo - Teradata": {
          id: "",
          kind: "",
          name: "",
          uri: "",
          operation: "",
          operatorListActiveIndex: 0,
          databaseName: "",
          table: "",
          user: "",
          password: "",
          keepSchema: false,
          errors: {
            uri: {
              isError: false,
              errorRes: ""
            },
            operation: {
              isError: false,
              errorRes: ""
            },
            databaseName: {
              isError: false,
              errorRes: ""
            },
            table: {
              isError: false,
              errorRes: ""
            },
            user: {
              isError: false,
              errorRes: ""
            },
            password: {
              isError: false,
              errorRes: ""
            },
            keepSchema: {
              isError: false,
              errorRes: ""
            }
          }
        }
      },
      sinkProgramTypeCom: markRaw({
        "Hive": Hive,
        "CSV": CSV,
        "MongoDB": MongoDB,
        "MySQL": MySQL,
        "Oracle": Oracle,
        "CathayZoo-SFTP": SFTP,
        "CathayZoo-Teradata": Teradata
      })
    },
    checkerViewCommon: {
      checkerObjectDefaults: {
        "IOCount": {
          id: "",
          kind: "",
          name: "",
          value: "",
          compare: "",
          compareListActiveIndex: 0,
          errors: {
            value: {
              isError: false,
              errorRes: ""
            },
            compare: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "Value Verifier": {
          id: "",
          kind: "",
          name: "",
          column: "",
          compare: "",
          compareListActiveIndex: 0,
          number: "",
          errors: {
            column: {
              isError: false,
              errorRes: ""
            },
            compare: {
              isError: false,
              errorRes: ""
            },
            number: {
              isError: false,
              errorRes: ""
            },
          }
        },
        "Allow Values": {
          id: "",
          kind: "",
          name: "",
          columns: "",
          values: "",
          errors: {
            columns: {
              isError: false,
              errorRes: ""
            },
            values: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "Disallow Values": {
          id: "",
          kind: "",
          name: "",
          columns: "",
          values: "",
          errors: {
            columns: {
              isError: false,
              errorRes: ""
            },
            values: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "Unique": {
          id: "",
          kind: "",
          name: "",
          fields: "",
          errors: {
            fields: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "Allow Range": {
          id: "",
          kind: "",
          name: "",
          column: "",
          range: "",
          errors: {
            column: {
              isError: false,
              errorRes: ""
            },
            range: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "Timer Verifier": {
          id: "",
          kind: "",
          name: "",
          column: "",
          compare: "",
          compareListActiveIndex: 0,
          time: "",
          format: "",
          errors: {
            column: {
              isError: false,
              errorRes: ""
            },
            compare: {
              isError: false,
              errorRes: ""
            },
            time: {
              isError: false,
              errorRes: ""
            },
            format: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "String Verifier": {
          id: "",
          kind: "",
          name: "",
          column: "",
          compare: "",
          compareListActiveIndex: 0,
          string: "",
          enableRegularExpression: true,
          errors: {
            column: {
              isError: false,
              errorRes: ""
            },
            compare: {
              isError: false,
              errorRes: ""
            },
            string: {
              isError: false,
              errorRes: ""
            },
            enableRegularExpression: {
              isError: false,
              errorRes: ""
            },
          }
        }
      },
      checkerProgramTypes: [
        { name: "IOCount" },
        { name: "Value Verifier"},
        { name: "Allow Values" },
        { name: "Disallow Values" },
        { name: "Unique"},
        { name: "Allow Range"},
        { name: "Timer Verifier" },
        { name: "String Verifier" }
      ],
      checkerProgramTypeCom: markRaw({
        "AllowRange": AllowRange,
        "AllowValues": AllowValues,
        "DisallowValues": DisallowValues,
        "IOCount": IOCount,
        "StringVerifier": StringVerifier,
        "TimerVerifier": TimerVerifier,
        "Unique": Unique,
        "ValueVerifier": ValueVerifier
      })
    },
    transformCheckerView: {
      checkerName: "",
      checkerKind: "",
      curActiveProgramItemIdx: -1,
      itemManager: new ItemManager([]),
      errors: {
        checkerName: {
          isError: false,
          errorRes: ""
        }
      }
    },
    sinkCheckerView: {
      checkerName: "",
      checkerKind: "",
      curActiveProgramItemIdx: -1,
      itemManager: new ItemManager([]),
      errors: {
        checkerName: {
          isError: false,
          errorRes: ""
        }
      }
    },
    postworkView: {
      postworkName: "",
      postworkKind: "",
      curActiveProgramItemIdx: 0,
      itemManager: new ItemManager([]),
      postworkProgramTypes: [
        { name: "Log Printer" }
      ],
      postworkObjectDefaults: {
        "Log Printer": {
          id: "",
          kind: "",
          name: "",
          errors: {}
        }
      },
      errors: {
        postworkName: {
          isError: false,
          errorRes: ""
        }
      },
      postworkProgramTypeCom: markRaw({
        "LogPrinter": LogPrinter
      })
    }
  }),
  actions: {
    setProjectName(name: string) {
      this.startView.projectName = name;
      const errors = getValidator("ProjectName").validate(this.startView.projectName);
      this.startView.errors.projectName!.isError = errors.length > 0;
      this.startView.errors.projectName!.errorRes = errors.map((v, i, _) => v.errorRes).join(",");
    },
    setSourceListType(val: string) {
      this.sourceView.curSourceListType = val
    },
    setHdfsFormat(val: string) {
      this.sourceView.hdfs.format = val
    },
    setHdfsPath(val: string) {
      this.sourceView.hdfs.path = val
    },
    setHdfsSep(val: string) {
      this.sourceView.hdfs.sep = val
    },
    setHdfsSchema(val: string) {
      this.sourceView.hdfs.schema = val
    },
    setHdfsHeader(val: boolean) {
      this.sourceView.hdfs.header = val
    },
    setHdfsInferSchema(val: boolean) {
      this.sourceView.hdfs.inferSchema = val
    },
    setHdfsMode(val: string) {
      this.sourceView.hdfs.mode = val
    },
    setHiveQuery(val: string) {
      this.sourceView.hive.query = val
    },
    setMongoDbPath(val: string) {
      this.sourceView.mongoDb.path = val
    },
    setJdbcDatabase(val: string) {
      this.sourceView.jdbc.database = val
    },
    setJdbcUri(val: string) {
      this.sourceView.jdbc.uri = val
    },
    setJdbcUser(val: string) {
      this.sourceView.jdbc.user = val
    },
    setJdbcPassword(val: string) {
      this.sourceView.jdbc.password = val
    },
    setJdbcQuery(val: string) {
      this.sourceView.jdbc.query = val
    },
    setSftpHost(val: string) {
      this.sourceView.sftp.host = val
    },
    setSftpPort(val: string) {
      this.sourceView.sftp.port = val
    },
    setSftpUser(val: string) {
      this.sourceView.sftp.user = val
    },
    setSftpPassword(val: string) {
      this.sourceView.sftp.password = val
    },
    setSftpFormat(val: string) {
      this.sourceView.sftp.format = val
    },
    setSftpInferSchema(val: boolean) {
      this.sourceView.sftp.inferSchema = val
    },
    setSftpHeader(val: boolean) {
      this.sourceView.sftp.header = val
    },
    setSftpSep(val: string) {
      this.sourceView.sftp.sep = val
    },
    setSftpSourcePath(val: string) {
      this.sourceView.sftp.sourcePath = val
    },
    setSftpLocalTempPath(val: string) {
      this.sourceView.sftp.localTempPath = val
    },
    setSftpHdfsTempPath(val: string) {
      this.sourceView.sftp.hdfsTempPath = val
    },
    setHiveJdbcUri(val: string) {
      this.sourceView.hiveJdbc.uri = val
    },
    setHiveJdbcUser(val: string) {
      this.sourceView.hiveJdbc.user = val
    },
    setHiveJdbcPassword(val: string) {
      this.sourceView.hiveJdbc.password = val
    },
    setHiveJdbcKerboeros(val: string) {
      this.sourceView.hiveJdbc.kerboeros = val
    },
    setHiveJdbcQuery(val: string) {
      this.sourceView.hiveJdbc.query = val
    },
    setHiveJdbcColumnName(val: string) {
      this.sourceView.hiveJdbc.columnName = val
    },
    setHiveJdbcPartitionNumber(val: string) {
      this.sourceView.hiveJdbc.partitionNumber = val
    },
    setHiveJdbcWhereClause(val: string) {
      this.sourceView.hiveJdbc.whereClause = val
    },
    setHiveJdbcAllowColumnNull(val: boolean) {
      this.sourceView.hiveJdbc.allowColumnNull = val
    },
    setIsOpenItemCreator(val: boolean) {
      this.isItemCreatorOpen = val
    },
    setIsOpenAlertPopup(val: boolean) {
      this.isAlertPopupOpen = val
    },
    setTransformCurActiveProgramItemIdx(val: number) {
      this.transformView.curActiveProgramItemIdx = val
    },
    setTransformName(val: string) {
      this.transformView.transformName = val
      const errors = getValidator("RequiredField").validate(this.transformView.transformName)
      this.transformView.errors.transformName.isError = errors.length > 0
      this.transformView.errors.transformName.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setTransformKind(val: { name: string, index: number }) {
      this.transformView.transformKind = val.name
    },
    addTransformProgramItem() {
      for (const [key, value] of Object.entries(this.transformView.transformObjectDefaults)) {
        if (key === this.transformView.transformKind) {
          const item = {
            id: `<${this.transformView.transformKind}> ${this.transformView.transformName}`,
            kind: this.transformView.transformKind,
            name: this.transformView.transformName
          }

          const newTarget = Object.assign({}, value, item)
          this.transformView.itemManager.addItemAt(newTarget);
        }
      }

      this.setTransformCurActiveProgramItemIdx(this.getTransformCurProgramList.length - 1)
      this.setTransformName("")
    },
    deleteTransformProgramItemAt(target: number) {
      this.transformView.itemManager.removeItemAt(target)

      this.setIsOpenAlertPopup(false)
      this.setTransformCurActiveProgramItemIdx(-1)
    },
    setComplexConvertFieldName(val: string) {
      this.getTransformCurTargetItem.fieldName = val
    },
    setComplexConvertFieldType(val: string) {
      this.getTransformCurTargetItem.fieldType = val
    },
    setComplexConvertSourceCols(val: string) {
      this.getTransformCurTargetItem.sourceCols = val
    },
    setComplexConvertDropSource(val: boolean) {
      this.getTransformCurTargetItem.dropSource = val
    },
    setDropName(val: string) {
      this.getTransformCurTargetItem.dropName = val
    },
    setFieldConverterFrom(val: string) {
      this.getTransformCurTargetItem.from = val
    },
    setFieldConverterTo(val: string) {
      this.getTransformCurTargetItem.to = val
    },
    setFilterFieldName(val: string) {
      this.getTransformCurTargetItem.fieldName = val
    },
    setFilterOperator(val: { name: string, index: number }) {
      this.setFilterOperatorListActiveIndex(val.index)
      this.getTransformCurTargetItem.operator = val.name;
    },
    setFilterOperatorListActiveIndex(val: number) {
      this.getTransformCurTargetItem.operatorListActiveIndex = val
    },
    setFilterValue(val: string) {
      this.getTransformCurTargetItem.value = val
    },
    setGroupKey(val: string) {
      this.getTransformCurTargetItem.key = val
    },
    setGroupAggregate(val: { name: string, index: number }) {
      this.setGroupAggregateListActiveIndex(val.index)
      this.getTransformCurTargetItem.aggregate = val.name
    },
    setGroupAggregateListActiveIndex(val: number) {
      this.getTransformCurTargetItem.aggregateListActiveIndex = val
    },
    setGroupAggregateFields(val: string) {
      this.getTransformCurTargetItem.aggregateFields = val
    },
    setKeyGeneratorKeyField(val: string) {
      this.getTransformCurTargetItem.keyField = val
    },
    setKeyGeneratorKeyName(val: string) {
      this.getTransformCurTargetItem.keyName = val
    },
    setQueryExecutorSourceViewName(val: string) {
      this.getTransformCurTargetItem.sourceViewName = val
    },
    setQueryExecutorTempViews(val: string) {
      this.getTransformCurTargetItem.tempViews = val
    },
    setQueryExecutorQuery(val: string) {
      this.getTransformCurTargetItem.query = val
    },
    setTimeFormatterField(val: string) {
      this.getTransformCurTargetItem.field = val
    },
    setTimeFormatterFormat(val: string) {
      this.getTransformCurTargetItem.format = val
    },
    setTimeFormatterOutputName(val: string) {
      this.getTransformCurTargetItem.outputName = val
    },
    setTrimerStringCol(val: string) {
      this.getTransformCurTargetItem.stringCol = val
    },
    setTrimmerStringCutType(val: { name: string, index: number }) {
      this.setTrimmerStringCutTypeActiveIndex(val.index)
      this.getTransformCurTargetItem.stringCutType = val.name
    },
    setTrimmerStringCutTypeActiveIndex(val: number) {
      this.getTransformCurTargetItem.stringCutTypeListActiveIndex = val
    },
    setExpressionTransformerColName(val: string) {
      this.getTransformCurTargetItem.colName = val
    },
    setExpressionTransformerOperation(val: string) {
      this.getTransformCurTargetItem.operation = val
    },
    setSinkName(val: string) {
      this.sinkView.sinkName = val
      const errors = getValidator("RequiredField").validate(this.sinkView.sinkName)
      this.sinkView.errors.sinkName.isError = errors.length > 0
      this.sinkView.errors.sinkName.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setSinkKind(val: { name: string, index: number }) {
      this.sinkView.sinkKind = val.name
    },
    setSinkCurActiveProgramItemIdx(val: number) {
      this.sinkView.curActiveProgramItemIdx = val
    },
    addSinkProgramItem() {
      for (const [key, value] of Object.entries(this.sinkView.sinkObjectDefaults)) {
        if (key === this.sinkView.sinkKind) {
          const item = {
            id: `<${this.sinkView.sinkKind}> ${this.sinkView.sinkName}`,
            kind: this.sinkView.sinkKind,
            name: this.sinkView.sinkName
          }

          const newTarget = Object.assign({}, value, item)
          this.sinkView.itemManager.addItemAt(newTarget);
        }
      }

      this.setSinkCurActiveProgramItemIdx(this.getSinkCurProgramList.length - 1)
      this.setSinkName("")
    },
    deleteSinkProgramItemAt(target: number) {
      this.sinkView.itemManager.removeItemAt(target)

      this.setIsOpenAlertPopup(false)
      this.setSinkCurActiveProgramItemIdx(-1)
    },
    setSinkHiveDatabase(val: string) {
      this.getSinkCurTargetItem.databaseName = val
    },
    setSinkHiveOperation(val: { name: string, index: number }) {
      this.setSinkHiveOperationListActiveIndex(val.index)
      this.getSinkCurTargetItem.operation = val.name
    },
    setSinkHiveOperationListActiveIndex(val: number) {
      this.getSinkCurTargetItem.operatorListActiveIndex = val
    },
    setSinkHiveTableName(val: string) {
      this.getSinkCurTargetItem.tableName = val
    },
    setSinkHivePartition(val: string) {
      this.getSinkCurTargetItem.partition = val
    },
    setSinkHivePartitionSize(val: string) {
      this.getSinkCurTargetItem.partitionSize = val
    },
    setSinkHiveDateCast(val: boolean) {
      this.getSinkCurTargetItem.dateCast = val
    },
    setSinkHiveTimeCast(val: boolean) {
      this.getSinkCurTargetItem.timeCast = val
    },
    setSinkHiveDecimalCast(val: boolean) {
      this.getSinkCurTargetItem.decimalCast = val
    },
    setSinkCsvPath(val: string) {
      this.getSinkCurTargetItem.path = val
    },
    setSinkCsvOperation(val: { name: string, index: number }) {
      this.setSinkCsvOperationListActiveIndex(val.index)
      this.getSinkCurTargetItem.operation = val.name
    },
    setSinkCsvOperationListActiveIndex(val: number) {
      this.getSinkCurTargetItem.operatorListActiveIndex = val
    },
    setSinkCsvPartitionSize(val: string) {
      this.getSinkCurTargetItem.partitionSize = val
    },
    setSinkCsvHeader(val: boolean) {
      this.getSinkCurTargetItem.header = val
    },
    setSinkCsvStep(val: string) {
      this.getSinkCurTargetItem.step = val
    },
    setSinkMySqlUri(val: string) {
      this.getSinkCurTargetItem.uri = val
    },
    setSinkMySqlOperation(val: { name: string, index: number }) {
      this.setSinkSinkMySqlOperationListActiveIndex(val.index)
      this.getSinkCurTargetItem.operation = val.name
    },
    setSinkSinkMySqlOperationListActiveIndex(val: number) {
      this.getSinkCurTargetItem.operatorListActiveIndex = val
    },
    setSinkMySqlDatabaseName(val: string) {
      this.getSinkCurTargetItem.databaseName = val
    },
    setSinkMySqlTable(val: string) {
      this.getSinkCurTargetItem.table = val
    },
    setSinkMySqlUserName(val: string) {
      this.getSinkCurTargetItem.userName = val
    },
    setSinkMySqlPassword(val: string) {
      this.getSinkCurTargetItem.password = val
    },
    setSinkOracleUri(val: string) {
      this.getSinkCurTargetItem.uri = val
    },
    setSinkOracleOperation(val: { name: string, index: number }) {
      this.setSinkOracleOperationListActiveIndex(val.index)
      this.getSinkCurTargetItem.operation = val.name
    },
    setSinkOracleOperationListActiveIndex(val: number) {
      this.getSinkCurTargetItem.operatorListActiveIndex = val
    },
    setSinkOracleDatabaseName(val: string) {
      this.getSinkCurTargetItem.databaseName = val
    },
    setSinkOracleTable(val: string) {
      this.getSinkCurTargetItem.table = val
    },
    setSinkOracleUserName(val: string) {
      this.getSinkCurTargetItem.userName = val
    },
    setSinkOraclePassword(val: string) {
      this.getSinkCurTargetItem.password = val
    },
    setSinkMongoDbPath(val: string) {
      this.getSinkCurTargetItem.path = val
    },
    setSinkMongoDbOperation(val: { name: string, index: number }) {
      this.setSinkMongoDbOperationListActiveIndex(val.index)
      this.getSinkCurTargetItem.operation = val.name
    },
    setSinkMongoDbOperationListActiveIndex(val: number) {
      this.getSinkCurTargetItem.operatorListActiveIndex = val
    },
    setSinkTeradataUri(val: string) {
      this.getSinkCurTargetItem.uri = val
    },
    setSinkTeradataOperation(val: { name: string, index: number }) {
      this.setSinkTeradataOperationListActiveIndex(val.index)
      this.getSinkCurTargetItem.operation = val.name
    },
    setSinkTeradataOperationListActiveIndex(val: number) {
      this.getSinkCurTargetItem.operatorListActiveIndex = val
    },
    setSinkTeradataDatabaseName(val: string) {
      this.getSinkCurTargetItem.databaseName = val
    },
    setSinkTeradataTable(val: string) {
      this.getSinkCurTargetItem.table = val
    },
    setSinkTeradataUserName(val: string) {
      this.getSinkCurTargetItem.user = val
    },
    setSinkTeradataPassword(val: string) {
      this.getSinkCurTargetItem.password = val
    },
    setSinkTeradataKeepSchema(val: boolean) {
      this.getSinkCurTargetItem.keepSchema = val
    },
    setSinkSftpHost(val: string) {
      this.getSinkCurTargetItem.host = val
    },
    setSinkSftpOperation(val: { name: string, index: number }) {
      this.setSinkSftpOperationListActiveIndex(val.index)
      this.getSinkCurTargetItem.operation = val.name
    },
    setSinkSftpOperationListActiveIndex(val: number) {
      this.getSinkCurTargetItem.operatorListActiveIndex = val
    },
    setSinkSftpSep(val: string) {
      this.getSinkCurTargetItem.sep = val
    },
    setSinkSftpLocalTempPath(val: string) {
      this.getSinkCurTargetItem.localTempPath = val
    },
    setSinkSftpHdfsTempPath(val: string) {
      this.getSinkCurTargetItem.hdfsTempPath = val
    },
    setSinkSftpPortNumber(val: string) {
      this.getSinkCurTargetItem.portNumber = val
    },
    setSinkSftpPath(val: string) {
      this.getSinkCurTargetItem.path = val
    },
    setSinkSftpUser(val: string) {
      this.getSinkCurTargetItem.user = val
    },
    setSinkSftpPassword(val: string) {
      this.getSinkCurTargetItem.password = val
    },
    setSinkSftpHeader(val: boolean) {
      this.getSinkCurTargetItem.header = val
    },
    setTransformCheckerName(val: string) {
      this.transformCheckerView.checkerName = val
      const errors = getValidator("RequiredField").validate(this.transformCheckerView.checkerName)
      this.transformCheckerView.errors.checkerName.isError = errors.length > 0
      this.transformCheckerView.errors.checkerName.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setTransformCheckerKind(val: { name: string, index: number }) {
      this.transformCheckerView.checkerKind = val.name
    },
    setTransformCheckerCurActiveProgramItemIdx(val: number) {
      this.transformCheckerView.curActiveProgramItemIdx = val
    },
    addTransformCheckerProgramItem() {
      for (const [key, value] of Object.entries(this.checkerViewCommon.checkerObjectDefaults)) {
        if (key === this.transformCheckerView.checkerKind) {
          const item = {
            id: `<${this.transformCheckerView.checkerKind}> ${this.transformCheckerView.checkerName}`,
            kind: this.transformCheckerView.checkerKind,
            name: this.transformCheckerView.checkerName
          }

          const newTarget = Object.assign({}, value, item)
          this.transformCheckerView.itemManager.addItemAt(newTarget);
        }
      }

      this.setTransformCheckerCurActiveProgramItemIdx(this.getTransformCheckerCurProgramList.length - 1)
      this.setTransformCheckerName("")
    },
    deleteTransformCheckerProgramItemAt(target: number) {
      this.transformCheckerView.itemManager.removeItemAt(target)

      this.setIsOpenAlertPopup(false)
      this.setTransformCheckerCurActiveProgramItemIdx(-1)
    },
    setSinkCheckerName(val: string) {
      this.sinkCheckerView.checkerName = val
      const errors = getValidator("RequiredField").validate(this.sinkCheckerView.checkerName)
      this.sinkCheckerView.errors.checkerName.isError = errors.length > 0
      this.sinkCheckerView.errors.checkerName.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setSinkCheckerKind(val: { name: string, index: number }) {
      this.sinkCheckerView.checkerKind = val.name
    },
    setSinkCheckerCurActiveProgramItemIdx(val: number) {
      this.sinkCheckerView.curActiveProgramItemIdx = val
    },
    addSinkCheckerProgramItem() {
      for (const [key, value] of Object.entries(this.checkerViewCommon.checkerObjectDefaults)) {
        if (key === this.sinkCheckerView.checkerKind) {
          const item = {
            id: `<${this.sinkCheckerView.checkerKind}> ${this.sinkCheckerView.checkerName}`,
            kind: this.sinkCheckerView.checkerKind,
            name: this.sinkCheckerView.checkerName
          }

          const newTarget = Object.assign({}, value, item)
          this.sinkCheckerView.itemManager.addItemAt(newTarget);
        }
      }

      this.setSinkCheckerCurActiveProgramItemIdx(this.getSinkCheckerCurProgramList.length - 1)
      this.setSinkCheckerName("")
    },
    deleteSinkCheckerProgramItemAt(target: number) {
      this.sinkCheckerView.itemManager.removeItemAt(target)

      this.setIsOpenAlertPopup(false)
      this.setSinkCheckerCurActiveProgramItemIdx(-1)
    },
    setTransformCheckerIoCountValue(val: string) {
      this.getTransformCheckerCurTargetItem.value = val
    },
    setTransformCheckerIoCountCompare(val: { name: string, index: number }) {
      this.setTransformCheckerIoCountCompareListActiveIndex(val.index)
      this.getTransformCheckerCurTargetItem.compare = val.name
    },
    setTransformCheckerIoCountCompareListActiveIndex(val: number) {
      this.getTransformCheckerCurTargetItem.compareListActiveIndex = val
    },
    setTransformCheckerValueVerifierColumn(val: string) {
      this.getTransformCheckerCurTargetItem.column = val
    },
    setTransformCheckerValueVerifierCompare(val: { name: string, index: number }) {
      this.setTransformCheckerValueVerifierCompareListActiveIndex(val.index)
      this.getTransformCheckerCurTargetItem.compare = val.name
    },
    setTransformCheckerValueVerifierCompareListActiveIndex(val: number) {
      this.getTransformCheckerCurTargetItem.compareListActiveIndex = val
    },
    setTransformCheckerValueVerifierNumber(val: string) {
      this.getTransformCheckerCurTargetItem.number = val
    },
    setTransformCheckerAllowValuesColumns(val: string) {
      this.getTransformCheckerCurTargetItem.columns = val
    },
    setTransformCheckerAllowValuesValues(val: string) {
      this.getTransformCheckerCurTargetItem.values = val
    },
    setTransformCheckerDisallowValuesColumns(val: string) {
      this.getTransformCheckerCurTargetItem.columns = val
    },
    setTransformCheckerDisallowValuesValues(val: string) {
      this.getTransformCheckerCurTargetItem.values = val
    },
    setTransformCheckerUniqueFields(val: string) {
      this.getTransformCheckerCurTargetItem.fields = val
    },
    setTransformCheckerAllowRangeColumn(val: string) {
      this.getTransformCheckerCurTargetItem.column = val
    },
    setTransformCheckerAllowRangeRange(val: string) {
      this.getTransformCheckerCurTargetItem.range = val
    },
    setTransformCheckerTimerVerifierColumn(val: string) {
      this.getTransformCheckerCurTargetItem.column = val
    },
    setTransformCheckerTimerVerifierCompare(val: { name: string, index: number }) {
      this.setTransformCheckerTimerVerifierCompareListActiveIndex(val.index)
      this.getTransformCheckerCurTargetItem.compare = val.name
    },
    setTransformCheckerTimerVerifierCompareListActiveIndex(val: number) {
      this.getTransformCheckerCurTargetItem.compareListActiveIndex = val
    },
    setTransformCheckerTimerVerifierTime(val: string) {
      this.getTransformCheckerCurTargetItem.time = val
    },
    setTransformCheckerTimerVerifierFormat(val: string) {
      this.getTransformCheckerCurTargetItem.format = val
    },
    setTransformCheckerStringVerifierColumn(val: string) {
      this.getTransformCheckerCurTargetItem.column = val
    },
    setTransformCheckerStringVerifierCompare(val: { name: string, index: number }) {
      this.setTransformCheckerStringVerifierCompareListActiveIndex(val.index)
      this.getTransformCheckerCurTargetItem.compare = val.name
    },
    setTransformCheckerStringVerifierCompareListActiveIndex(val: number) {
      this.getTransformCheckerCurTargetItem.compareListActiveIndex = val
    },
    setTransformCheckerStringVerifierString(val: string) {
      this.getTransformCheckerCurTargetItem.string = val
    },
    setTransformCheckerStringVerifierEnableRegularExpression(val: boolean) {
      this.getTransformCheckerCurTargetItem.enableRegularExpression = val
    },
    setSinkCheckerIoCountValue(val: string) {
      this.getSinkCheckerCurTargetItem.value = val
    },
    setSinkCheckerIoCountCompare(val: { name: string, index: number }) {
      this.setSinkCheckerIoCountCompareListActiveIndex(val.index)
      this.getSinkCheckerCurTargetItem.compare = val.name
    },
    setSinkCheckerIoCountCompareListActiveIndex(val: number) {
      this.getSinkCheckerCurTargetItem.compareListActiveIndex = val
    },
    setSinkCheckerValueVerifierColumn(val: string) {
      this.getSinkCheckerCurTargetItem.column = val
    },
    setSinkCheckerValueVerifierCompare(val: { name: string, index: number }) {
      this.setSinkCheckerValueVerifierCompareListActiveIndex(val.index)
      this.getSinkCheckerCurTargetItem.compare = val.name
    },
    setSinkCheckerValueVerifierCompareListActiveIndex(val: number) {
      this.getSinkCheckerCurTargetItem.compareListActiveIndex = val
    },
    setSinkCheckerValueVerifierNumber(val: string) {
      this.getSinkCheckerCurTargetItem.number = val
    },
    setSinkCheckerAllowValuesColumns(val: string) {
      this.getSinkCheckerCurTargetItem.columns = val
    },
    setSinkCheckerAllowValuesValues(val: string) {
      this.getSinkCheckerCurTargetItem.values = val
    },
    setSinkCheckerDisallowValuesColumns(val: string) {
      this.getSinkCheckerCurTargetItem.columns = val
    },
    setSinkCheckerDisallowValuesValues(val: string) {
      this.getSinkCheckerCurTargetItem.values = val
    },
    setSinkCheckerUniqueFields(val: string) {
      this.getSinkCheckerCurTargetItem.fields = val
    },
    setSinkCheckerAllowRangeColumn(val: string) {
      this.getSinkCheckerCurTargetItem.column = val
    },
    setSinkCheckerAllowRangeRange(val: string) {
      this.getSinkCheckerCurTargetItem.range = val
    },
    setSinkCheckerTimerVerifierColumn(val: string) {
      this.getSinkCheckerCurTargetItem.column = val
    },
    setSinkCheckerTimerVerifierCompare(val: { name: string, index: number }) {
      this.setSinkCheckerTimerVerifierCompareListActiveIndex(val.index)
      this.getSinkCheckerCurTargetItem.compare = val.name
    },
    setSinkCheckerTimerVerifierCompareListActiveIndex(val: number) {
      this.getSinkCheckerCurTargetItem.compareListActiveIndex = val
    },
    setSinkCheckerTimerVerifierTime(val: string) {
      this.getSinkCheckerCurTargetItem.time = val
    },
    setSinkCheckerTimerVerifierFormat(val: string) {
      this.getSinkCheckerCurTargetItem.format = val
    },
    setSinkCheckerStringVerifierColumn(val: string) {
      this.getSinkCheckerCurTargetItem.column = val
    },
    setSinkCheckerStringVerifierCompare(val: { name: string, index: number }) {
      this.setSinkCheckerStringVerifierCompareListActiveIndex(val.index)
      this.getSinkCheckerCurTargetItem.compare = val.name
    },
    setSinkCheckerStringVerifierCompareListActiveIndex(val: number) {
      this.getSinkCheckerCurTargetItem.compareListActiveIndex = val
    },
    setSinkCheckerStringVerifierString(val: string) {
      this.getSinkCheckerCurTargetItem.string = val
    },
    setSinkCheckerStringVerifierEnableRegularExpression(val: boolean) {
      this.getSinkCheckerCurTargetItem.enableRegularExpression = val
    },
    setPostworkName(val: string) {
      this.postworkView.postworkName = val
      const errors = getValidator("RequiredField").validate(this.postworkView.postworkName)
      this.postworkView.errors.postworkName.isError = errors.length > 0
      this.postworkView.errors.postworkName.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setPostworkKind(val: { name: string, index: number }) {
      this.postworkView.postworkKind = val.name
    },
    setPostworkCurActiveProgramItemIdx(val: number) {
      this.postworkView.curActiveProgramItemIdx = val
    },
    addPostworkProgramItem() {
      for (const [key, value] of Object.entries(this.postworkView.postworkObjectDefaults)) {
        if (key === this.postworkView.postworkKind) {
          const item = {
            id: `<${this.postworkView.postworkKind}> ${this.postworkView.postworkName}`,
            kind: this.postworkView.postworkKind,
            name: this.postworkView.postworkName
          }

          const newTarget = Object.assign({}, value, item)
          this.postworkView.itemManager.addItemAt(newTarget);
        }
      }

      this.setPostworkCurActiveProgramItemIdx(this.getPostworkCurProgramList.length - 1)
      this.setPostworkName("")
    },
    deletePostworkProgramItemAt(target: number) {
      this.postworkView.itemManager.removeItemAt(target)

      this.setIsOpenAlertPopup(false)
      this.setPostworkCurActiveProgramItemIdx(-1)
    },
    async uploadUserFile(files: any): Promise<boolean> {
      try {
        console.log(`try to upload ${files}`)
        const res = await axios.post(`v1/mole/code_snippet/upload`, files, {
          headers: { 'Content-Type': 'multipart/form-data' },
          timeout: 120 * 1000
        })

        if (res.data.result === 'ok') {
          console.log("OK, upload completed")
          const params = res.data.params
          console.log("returned data", params);
          // this.setAllViewData(params)
          return true;
        } else {
          console.log("upload failed...", res.data.reason)
          return false;
        }
      } catch (e) {
        console.log("error", e)
        // rethrows, let the UI handle.
        throw e;
      }
    },
    setAllViewData(): void { }
  },
  getters: {
    // transform
    hasSelectedTransformProgramItem(): boolean {
      return this.getTransformCurProgramList.length > 0 && this.transformView.curActiveProgramItemIdx !== -1
    },
    getTransformCurTypeComName(): string {
      if (this.getTransformCurProgramList.length < 1)
        return ""

      return this.getTransformCurTargetItem?.kind.split(" ").join("")
    },
    getTransformTypeCom(): any {
      for (const [key, value] of Object.entries(this.transformView.transformProgramTypeCom)) {
        if (key === this.getTransformCurTypeComName)
          return value
      }
    },
    getTransformCurTargetItem(): TransformItems {
      return this.transformView.itemManager.getItemAt(this.transformView.curActiveProgramItemIdx) as TransformItems;
    },
    getTransformCurProgramList(): Array<TransformItems> {
      return this.transformView.itemManager?.items as Array<TransformItems>
    },
    // sink
    hasSelectedSinkProgramItem(): boolean {
      return this.getSinkCurProgramList.length > 0 && this.sinkView.curActiveProgramItemIdx !== -1
    },
    getSinkCurTypeComName(): string {
      if (this.getSinkCurProgramList.length < 1)
        return ""

      return this.getSinkCurTargetItem?.kind.split(" ").join("")
    },
    getSinkTypeCom(): any {
      for (const [key, value] of Object.entries(this.sinkView.sinkProgramTypeCom)) {
        if (key === this.getSinkCurTypeComName)
          return value
      }
    },
    getSinkCurTargetItem(): SinkItems {
      return this.sinkView.itemManager.getItemAt(this.sinkView.curActiveProgramItemIdx) as SinkItems
    },
    getSinkCurProgramList(): Array<SinkItems> {
      return this.sinkView.itemManager?.items as Array<SinkItems>
    },
    // transformChecker
    hasSelectedTransformCheckerProgramItem(): boolean {
      return this.getTransformCheckerCurProgramList.length > 0 && this.transformCheckerView.curActiveProgramItemIdx !== -1
    },
    getTransformCheckerCurTypeComName(): string {
      if (this.getTransformCheckerCurProgramList.length < 1)
        return ""

      return this.getTransformCheckerCurTargetItem?.kind.split(" ").join("")
    },
    getTransformCheckerTypeCom(): any {
      for (const [key, value] of Object.entries(this.checkerViewCommon.checkerProgramTypeCom)) {
        if (key === this.getTransformCheckerCurTypeComName)
          return value
      }
    },
    getTransformCheckerCurTargetItem(): CheckerItems {
      return this.transformCheckerView.itemManager.getItemAt(this.transformCheckerView.curActiveProgramItemIdx) as CheckerItems
    },
    getTransformCheckerCurProgramList(): Array<CheckerItems> {
      return this.transformCheckerView.itemManager?.items as Array<CheckerItems>
    },
    // sinkChecker
    hasSelectedSinkCheckerProgramItem(): boolean {
      return this.getSinkCheckerCurProgramList.length > 0 && this.sinkCheckerView.curActiveProgramItemIdx !== -1
    },
    getSinkCheckerCurTypeComName(): string {
      if (this.getSinkCheckerCurProgramList.length < 1)
        return ""

      return this.getSinkCheckerCurTargetItem?.kind.split(" ").join("")
    },
    getSinkCheckerTypeCom(): any {
      for (const [key, value] of Object.entries(this.checkerViewCommon.checkerProgramTypeCom)) {
        if (key === this.getSinkCheckerCurTypeComName)
          return value
      }
    },
    getSinkCheckerCurTargetItem(): CheckerItems {
      return this.sinkCheckerView.itemManager.getItemAt(this.sinkCheckerView.curActiveProgramItemIdx) as CheckerItems
    },
    getSinkCheckerCurProgramList(): Array<CheckerItems> {
      return this.sinkCheckerView.itemManager?.items as Array<CheckerItems>
    },
    // postwork
    hasSelectedPostworkProgramItem(): boolean {
      return this.getPostworkCurProgramList.length > 0 && this.postworkView.curActiveProgramItemIdx !== -1
    },
    getPostworkCurTypeComName(): string {
      if (this.getPostworkCurProgramList.length < 1)
        return ""

      return this.getPostworkCurTargetItem?.kind.split(" ").join("")
    },
    getPostworkTypeCom(): any {
      for (const [key, value] of Object.entries(this.postworkView.postworkProgramTypeCom)) {
        if (key === this.getPostworkCurTypeComName)
          return value
      }
    },
    getPostworkCurTargetItem(): PostworkItems {
      return this.postworkView.itemManager.getItemAt(this.postworkView.curActiveProgramItemIdx) as PostworkItems
    },
    getPostworkCurProgramList(): Array<PostworkItems> {
      return this.postworkView.itemManager?.items as Array<PostworkItems>
    }
  }
})
