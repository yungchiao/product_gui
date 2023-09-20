import { defineStore } from 'pinia'
import { markRaw } from 'vue'
import axios from '../api/axiosConfig'
import getValidator from '../../../../common/frontend/src/validator'
import { type ErrorDetail, type WithVaildationErrors } from '../../../../common/frontend/src/validator'
import {
  CathayZooExpression,
  ComplexConvert,
  Drop,
  Trimer,
  FieldConverter,
  Filter,
  Group,
  KeyGenerator,
  QueryExecutor,
  TimeFormatter
} from '../components/transformType'

import { useAuthStore } from './auth'
import { ListManager } from '../../../../common/frontend/src/components/userDataList'
import { type HeaderCol, type ListerItem } from '../../../../common/frontend/src/components/userDataList/type'


type TableItem = ListerItem<ListerHeaderColKeys>
type ListerHeaderColKeys = "id"  | "name" | "description" | "date"

type Lister = {
  headerCols: Array<HeaderCol<ListerHeaderColKeys>>,
  sortedType: string,
  isAsc: boolean | undefined,
  searchVal: string,
  listManager: ListManager<TableItem>
}

import {
  CSV,
  Hive,
  MongoDB,
  MySQL,
  Oracle,
  SFTP,
  Teradata,
  RemoteHive
} from '../components/sinkType'

import {
  AllowRange,
  AllowValues,
  DisallowValues,
  IOCount,
  StringVerifier,
  TimeVerifier,
  Unique,
  ValueVerifier
} from '../components/checkerType'

import { LogPrinter } from '../components/postworkType'

import ItemManager from '../components/common/ItemManager'

let _notificationCloseTimeoutId: number = NaN;

type StartView = WithVaildationErrors<{
  projectName: string,
}>

type SourceType = {
  name: "HDFS" | "Hive" | "MongoDB" | "JDBC" | "SFTP" | "Hive JDBC Source" | "S3",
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

type JdbcDatabaseType = {
  name: "MySQL" | "Oracle" | "Teradata" | "SQL Server"
}

type AuthenticationMode = "simple" | "kerberos"
type Authentication = {
  simple: {
    username: string,
    password: string
  },
  kerberos: {
    principal: string
  }
}
type AuthenticationErrors = {
  simple: {
    username: ErrorDetail,
    password: ErrorDetail
  },
  kerberos: {
    principal: ErrorDetail
  }
}

type SourceHdfs = WithVaildationErrors<{
  type: string,
  format: string,
  formatListActiveIndex: number,
  path: string,
  sep: string,
  schema: string,
  header: boolean,
  inferSchema: boolean,
  mode: string,
  modeListActiveIndex: number
}>

type SourceHive = WithVaildationErrors<{
  type: string,
  query: string
}>

type SourceMongoDb = WithVaildationErrors<{
  type: string,
  path: string
}>

type SourcePartitionBy = {
  isPartitionEnabled: boolean,
  partitionBy: {
    columnName: string,
    partitionNum: string,
    whereClause: string,
    allowColNull: boolean,
  }
}

type SourcePartitionByErrors = {
  columnName: ErrorDetail,
  partitionNum: ErrorDetail,
  whereClause: ErrorDetail,
  allowColNull: ErrorDetail,
}

type SourceJdbc = {
  type: string,
  databaseType: string,
  database: string,
  databaseListActiveIndex: number,
  uri: string,
  user: string,
  password: string,
  query: string,
  errors: {
    database: ErrorDetail,
    databaseType: ErrorDetail,
    uri: ErrorDetail,
    user: ErrorDetail,
    password: ErrorDetail,
    query: ErrorDetail,
    partitionBy: SourcePartitionByErrors
  }
} & SourcePartitionBy

type SourceSftp = WithVaildationErrors<{
  type: string,
  host: string,
  port: string,
  username: string,
  password: string,
  format: string,
  inferSchema: boolean,
  header: boolean,
  sep: string,
  sourcePath: string,
  localTempPath: string,
  hdfsTempPath: string,
  formatListActiveIndex: number
}>

type SourceHiveJdbc = {
  type: string,
  uri: string,
  database: string,
  authenticationMode: AuthenticationMode,
  authentication: Authentication,
  query: string,
  errors: {
    uri: ErrorDetail,
    database: ErrorDetail,
    query: ErrorDetail,
    partitionBy: SourcePartitionByErrors
    authentication: AuthenticationErrors
  }
} & SourcePartitionBy

type SourceS3 = {
  type: string,
  format: string,
  formatListActiveIndex: number,
  path: string,
  sep: string,
  inferSchema: boolean,
  header: boolean,
  errors: {
    path: ErrorDetail
  }
}

type SourceItems = Partial<
  SourceHdfs & SourceHive & SourceMongoDb &
  SourceJdbc & SourceSftp & SourceHiveJdbc &
  SourceS3
>

type SourceView = {
  sourceList: Readonly<Array<SourceType>>,
  sourceListActiveIndex: number,
  curSourceListType: string,
  hdfs: SourceHdfs,
  hive: SourceHive,
  mongoDb: SourceMongoDb,
  jdbc: SourceJdbc,
  sftp: SourceSftp,
  hiveJdbc: SourceHiveJdbc,
  s3: SourceS3
}

type TransformProgramType = Readonly<{
  // this is for displaying
  name:
    "Complex Convert" | "Drop" |
    "Field Converter" | "Filter" |
    "Group" | "Key Generator" |
    "Query Executor" | "Time Formatter" |
    "Trimer" | "CathayZoo Expression",

  // this is for the API usage
  actionId: // see mole internal doc 
    "Complex" | "Drop" |
    "Rename" | "Filtering" |
    "GroupBy" | "KeyGenerating" |
    "Query" | "Time" |
    "Triming" | "EXPR_TRANSFORM_Plugin",
}>

type FilterOperator = {
  name: ">" | "<" | ">=" | "<=" | "==" | "!="
}

type FilterAggregate = {
  name: "sum" | "count" | "max" | "min" | "avg"
}

type TrimerCutType = {
  name: "all" | "right" | "left"
}

type ComplexConvertFieldType = {
  name: "map" | "struct"
}

export type TransformComplexConvert = {
  field_name: string,
  field_type: string,
  fieldListActiveIndex: number,
  source_cols: [
    { new_col: string, source_col: string }
  ],
  drop_source: boolean,
  errors: {
    field_name: ErrorDetail,
    field_type: ErrorDetail,
    source_cols: {
      new_col: ErrorDetail,
      source_col: ErrorDetail
    },
    drop_source: ErrorDetail
  }
} & Item;


export type TransformDrop = WithVaildationErrors<{
  columns: string,
}> & Item;

export type TransformFieldConverter = WithVaildationErrors<{
  from: string,
  to: string,
}> & Item;

export type TransformFilter = WithVaildationErrors<{
  field: string,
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
  keyFields: string,
  keyName: string,
}> & Item;

type TransformQueryExecutorItem = {
  name: string,
  query: string
}

export type TransformQueryExecutor = {
  sourceViewName: string,
  tempViews: Array<TransformQueryExecutorItem>,
  query: string,
  errors: {
    sourceViewName: ErrorDetail,
    tempViews: {
      item1: {
        name: ErrorDetail,
        query: ErrorDetail
      },
      item2: {
        name: ErrorDetail,
        query: ErrorDetail
      }
    },
    query: ErrorDetail
  }
} & Item;

export type TransformTimeFormatter = WithVaildationErrors<{
  field: string,
  format: string,
  outputName: string,
}> & Item;

export type TransformTrimer = WithVaildationErrors<{
  field: string,
  operator: string,
  operatorListActiveIndex: number,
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
  name: string,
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
  "Trimer": TransformTrimer,
  "CathayZoo Expression": TransformExpressionTransformer
}

type TransformItems =
  Required<Item> & Partial<TransformComplexConvert & TransformFieldConverter &
  TransformDrop & TransformFilter & TransformGroup & TransformKeyGenerator &
  TransformQueryExecutor & TransformTimeFormatter & TransformTrimer &
  TransformExpressionTransformer> & { "action": string };

type TransformView = {
  transformProgramTypes: Array<TransformProgramType>,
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
  "Trimer": typeof Trimer
}

type SinkProgramType = Readonly<{
  // this is for displaying
  name:
    "Hive" | "CSV" | "MongoDB" | "MySQL" | "Oracle" |
    "Cathay Zoo - SFTP" | "Cathay Zoo - Teradata" | "Remote Hive"

  // this is for the API usage
  actionId:
    "HIVE" | "CSV" | "MONGODB_SINK_Plugin" |
    "MYSQL_SINK_Plugin" | "ORACLE_SINK_Plugin" |
    "SFTP_SINK_Plugin" | "TERADATA_SINK_Plugin" |
    "REMOTEHIVE_SINK_Plugin"
}>

type SinkProgramTypeCom = {
  "Hive": typeof Hive,
  "CSV": typeof CSV,
  "MongoDB": typeof MongoDB,
  "MySQL": typeof MySQL,
  "Oracle": typeof Oracle,
  "CathayZoo-SFTP": typeof SFTP,
  "CathayZoo-Teradata": typeof Teradata,
  "RemoteHive": typeof RemoteHive
}

type OperationType = {
  name: "OVERWRITE" | "APPEND"
}

type SinkSftpFormatList = {
  name: "CSV" | "JSON" | "PARQUET"
}

export type SinkHive = WithVaildationErrors<{
  database: string,
  externalTablePath: string,
  operation: string,
  operatorListActiveIndex: number,
  table: string,
  partitionBy: string,
  partitionSize: number,  // https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/220
  dateCast: boolean,
  timeCast: boolean,
  decimalCast: boolean,
}> & Item

export type SinkCsv = WithVaildationErrors<{
  path: string,
  operation: string,
  operatorListActiveIndex: number,
  partitionSize: number, // https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/220
  header: boolean,
  sep: string,
}> & Item

export type SinkMySql = WithVaildationErrors<{
  uri: string,
  operation: string,
  operatorListActiveIndex: number,
  database: string,
  table: string,
  user: string,
  password: string,
}> & Item

export type SinkOracle = WithVaildationErrors<{
  uri: string,
  operation: string,
  operatorListActiveIndex: number,
  database: string,
  table: string,
  user: string,
  password: string,
}> & Item

export type SinkMongoDb = WithVaildationErrors<{
  path: string,
  operation: string,
  operatorListActiveIndex: number,
  primaryKey: string
}> & Item

export type SinkTeradata = WithVaildationErrors<{
  uri: string,
  operation: string,
  database: string,
  table: string,
  user: string,
  password: string,
  keepSchema: boolean
  operatorListActiveIndex: number
}> & Item

export type SinkSftp = WithVaildationErrors<{
  host: string,
  operation: string,
  format: string,
  sep: string,
  localTempPath: string,
  hdfsTempPath: string,
  portNumber: string,
  path: string,
  username: string,
  password: string,
  header: boolean,
  operatorListActiveIndex: number
  formatListActiveIndex: number,
}> & Item

type SinkRemoteHiveJdbc = {
  uri: string,
  database: string,
  table: string,
  authentication: Authentication
}

type SinkRemoteHiveErrors = {
  "hive.jdbc": {
    uri: ErrorDetail,
    database: ErrorDetail,
    table: ErrorDetail,
    authentication: AuthenticationErrors
  },
  "fs.path": ErrorDetail,
  partitionBy: ErrorDetail,
  partitionSize: ErrorDetail
}

export type SinkRemoteHive = {
  operation: string,
  operatorListActiveIndex: number
  authenticationMode: AuthenticationMode,
  "hive.jdbc": SinkRemoteHiveJdbc,
  "fs.path": string,
  format: string,
  formatListActiveIndex: number,
  sep: string,
  partitionBy: string,
  partitionSize: number,
  dateCast: boolean,
  timeCast: boolean,
  decimalCast: boolean,
  errors: SinkRemoteHiveErrors
} & Item

type SinkItems =
  Required<Item> & Partial<SinkHive & SinkCsv &
  SinkMySql & SinkOracle & SinkMongoDb & SinkTeradata &
  SinkSftp & SinkRemoteHive> & { "type": string }

type SinkTypeMap = {
  "Hive": SinkHive,
  "CSV": SinkCsv,
  "MySQL": SinkMySql,
  "Oracle": SinkOracle,
  "MongoDB": SinkMongoDb,
  "Cathay Zoo - SFTP": SinkSftp,
  "Cathay Zoo - Teradata": SinkTeradata,
  "Remote Hive": SinkRemoteHive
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

type CheckerProgramType = Readonly<{
  name:
    "IOCount" | "Value Verifier" |
    "Allow Values" | "Disallow Values" |
    "Unique" | "Allow Range" |
    "Time Verifier" | "String Verifier",
  actionId:
    "IOCount" | "ValueVerifier" |
    "AllowValues" | "DisallowValues" |
    "Unique" | "AllowRange" |
    "TimeVerifier" | "String Verifier",
}>

type CheckerProgramTypeCom = {
  "AllowRange": typeof AllowRange,
  "AllowValues": typeof AllowValues,
  "DisallowValues": typeof DisallowValues,
  "IOCount": typeof IOCount,
  "StringVerifier": typeof StringVerifier,
  "TimeVerifier": typeof TimeVerifier,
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
  number: string,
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

export type CheckerTimeVerifier = WithVaildationErrors<{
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
  CheckerStringVerifier & CheckerTimeVerifier &
  CheckerUnique & CheckerValueVerifier
> & { "type": string }

type CheckerTypeMap = {
  "Allow Range": CheckerAllowRange,
  "Allow Values": CheckerAllowValues,
  "Disallow Values": CheckerDisallowValues,
  "IOCount": CheckerIOCount,
  "String Verifier": CheckerStringVerifier,
  "Time Verifier": CheckerTimeVerifier,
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

type PostworkItems = Required<Item>

export type PostworkLogPrinter = {} & Item

type PostworkProgramType = Readonly<{
  name: "Log Printer",
  actionId: "LOGPRINTER_POSTWORK_Plugin"
}>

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

export type SettingResult = TransformItems & SinkItems & CheckerItems & PostworkItems

type DefaultMaps = TransformTypeMap | SinkTypeMap | CheckerTypeMap

type TabItem = {
  id:
    "start" | "source" | "transformChecker" |
    "transform" | "sinkChecker" | "sink" |
    "postwork" | "export",
  name:
    "Start" | "Source" | "Transform Checker<br /><選填>" |
    "Transform" | "Sink Checker<br /><選填>" |
    "Sink" | "Postwork<br /><選填>" | "Export"
}

type Mole = {
  lister: Lister,
  generateCodeFailRes: {
    title : string,
    content: string
  },
  isGenerateCodeSuccess: boolean,
  sourceCode: string,
  sourceCodeId: string,
  isNotificationVisible: boolean,
  notificationMessage: string,
  notificationType: "normal" | "alert",
  tabList: Readonly<Array<TabItem>>,
  tabSelectedIndex: number,
  formatList: Readonly<Array<HdfsFormat>>,
  fieldList: Readonly<Array<ComplexConvertFieldType>>,
  sinkSftpFormatList: Readonly<Array<SinkSftpFormatList>>
  modeList: Readonly<Array<HdfsMode>>,
  databaseList: Readonly<Array<JdbcDatabaseType>>,
  transformOperatorList: Readonly<Array<FilterOperator>>,
  sinkOperatorList: Readonly<Array<OperationType>>,
  sinkMongoDbOperatorList: Readonly<Array<OperationType>>,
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
    lister: {
      headerCols: [
        {
          key: "id",
          name: "ID",
          canSort: false,
          isAsc: false
        },
        {
          key: "name",
          name: "檔案名稱",
          canSort: true,
          isAsc: false
        },
        {
          key: "description",
          name: "註解",
          canSort: true,
          isAsc: false
        },
        {
          key: "date",
          name: "修改日期",
          canSort: true,
          isAsc: false
        }
      ],
      sortedType: "",
      isAsc: undefined,
      searchVal: "",
      listManager: new ListManager<TableItem>([])
    },
    // #region defaults
    generateCodeFailRes: {
      title: "",
      content: ""
    },
    isGenerateCodeSuccess: false,
    sourceCode: "",
    sourceCodeId: "",
    isNotificationVisible: false,
    notificationMessage: "",
    notificationType: "normal",
    tabSelectedIndex: 0,
    tabList: [
      {
        id: "start",
        name: "Start"
      },
      {
        id: "source",
        name: "Source"
      },
      {
        id: "transformChecker",
        name: "Transform Checker<br /><選填>",
      },
      {
        id: "transform",
        name: "Transform"
      },
      {
        id: "sinkChecker",
        name: "Sink Checker<br /><選填>"
      },
      {
        id: "sink",
        name: "Sink"
      },
      {
        id: "postwork",
        name: "Postwork<br /><選填>"
      },
      {
        id: "export",
        name: "Export"
      }
    ],
    formatList: [
      { name: "CSV" },
      { name: "JSON" },
      { name: "PARQUET" },
      { name: "ORC" },
      { name: "TEXT" }
    ],
    fieldList: [
      { name: "map" },
      { name: "struct"}
    ],
    sinkSftpFormatList: [
      { name: "CSV" },
      { name: "JSON" },
      { name: "PARQUET" }
    ],
    modeList: [
      { name: "PERMISSIVE" },
      { name: "DROPMALFORMED" },
      { name: "FAILFAST" }
    ],
    databaseList: [
      { name: "MySQL" },
      { name: "Oracle" },
      { name: "Teradata" },
      { name: "SQL Server" }
    ],
    transformOperatorList: [
      { name: ">" },
      { name: "<" },
      { name: ">=" },
      { name: "<=" },
      { name: "==" },
      { name: "!=" }
    ],
    sinkOperatorList: [
      { name: "OVERWRITE" },
      { name: "APPEND" }
    ],
    sinkMongoDbOperatorList: [
      { name: "OVERWRITE" }
    ],
    aggregateList: [
      { name: "sum" },
      { name: "count" },
      { name: "max" },
      { name: "min" },
      { name: "avg" }
    ],
    stringCutTypeList: [
      { name: "all" },
      { name: "right" },
      { name: "left" }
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
    // #endregion
    // #region source view 
    sourceView: {
      curSourceListType: "HDFS",
      sourceList: [
        {
          name: "HDFS",
          introduction: {
            name: "Mole 運行環境裡的 HDFS 資料",
            des1: "支援各種檔案形式",
            des2: "可自訂 Schema "
          }
        },
        {
          name: "Hive",
          introduction: {
            name: "Mole 運行環境裡的 Hive 資料庫",
            des1: "輸入 Hive SQL 查詢所需資料",
            des2: " "
          }
        },
        {
          name: "Hive JDBC Source",
          introduction: {
            name: "各種支援 JDBC 之關聯式資料庫",
            des1: "Cathay Zoo 專用",
            des2: "支援兩種認證方式"
          }
        },
        {
          name: "SFTP",
          introduction: {
            name: "使用 Secure FTP 作為資料來源",
            des1: "Cathay Zoo 專用",
            des2: "可用於 CD 傳檔的資料程序"
          }
        },
        {
          name: "JDBC",
          introduction: {
            name: "一般支援 JDBC 之關聯式資料庫",
            des1: "使用 JDBC library 抽取關聯式資料庫內容",
            des2: "常見資料都適用"
          }
        },
        {
          name: "MongoDB",
          introduction: {
            name: "MongoDB 資料庫",
            des1: "抽取 NoSQL 資料",
            des2: ""
          }
        },
        {
          name: "S3",
          introduction: {
            name: "AWS S3",
            des1: "讀取遠端 S3 Bucket 裡面的檔案",
            des2: ""
          }
        },
      ],
      sourceListActiveIndex: 0,
      "hdfs": {
        type: "HDFS",
        format: "",
        formatListActiveIndex: 0,
        path: "",
        sep: "",
        schema: "",
        header: false,
        inferSchema: false,
        mode: "",
        modeListActiveIndex: 0,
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
      "hive": {
        type: "HIVE",
        query: "",
        errors: {
          query: {
            isError: false,
            errorRes: ""
          }
        }
      },
      "mongoDb": {
        type: "MONGODB_SOURCE_Plugin",
        path: "",
        errors: {
          path: {
            isError: false,
            errorRes: ""
          }
        }
      },
      "jdbc": {
        type: "JDBC_SOURCE_Plugin",
        databaseType: "",
        database: "",
        databaseListActiveIndex: 0,
        uri: "",
        user: "",
        password: "",
        query: "",
        isPartitionEnabled: true,
        partitionBy: {
          columnName: "",
          partitionNum: "",
          whereClause: "",
          allowColNull: false,
        },
        errors: {
          databaseType: {
            isError: false,
            errorRes: ""
          },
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
          partitionBy: {
            columnName: {
              isError: false,
              errorRes: ""
            },
            partitionNum: {
              isError: false,
              errorRes: ""
            },
            whereClause: {
              isError: false,
              errorRes: ""
            },
            allowColNull: {
              isError: false,
              errorRes: ""
            },
          }
        }
      },
      "sftp": {
        type: "SFTP_SOURCE_Plugin",
        host: "",
        port: "",
        username: "",
        password: "",
        format: "",
        formatListActiveIndex: 0,
        inferSchema: false,
        header: false,
        sep: ",",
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
          username: {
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
      "hiveJdbc": {
        type: "HIVEJDBC_SOURCE_Plugin",
        uri: "",
        database: "",
        authenticationMode: "simple",
        authentication: {
          simple: {
            username: "",
            password: ""
          },
          kerberos: {
            principal: ""
          }
        },
        query: "",
        isPartitionEnabled: true,
        partitionBy: {
          columnName: "",
          partitionNum: "",
          whereClause: "",
          allowColNull: false,
        },
        errors: {
          uri: {
            isError: false,
            errorRes: ""
          },
          database: {
            isError: false,
            errorRes: ""
          },
          authentication: {
            simple: {
              username: {
                isError: false,
                errorRes: ""
              },
              password: {
                isError: false,
                errorRes: ""
              },
            },
            kerberos: {
              principal: {
                isError: false,
                errorRes: ""
              },
            }
          },
          query: {
            isError: false,
            errorRes: ""
          },
          partitionBy: {
            columnName: {
              isError: false,
              errorRes: ""
            },
            partitionNum: {
              isError: false,
              errorRes: ""
            },
            whereClause: {
              isError: false,
              errorRes: ""
            },
            allowColNull: {
              isError: false,
              errorRes: ""
            },
          }
        }
      },
      "s3": {
        type: "S3_SOURCE_Plugin",
        format: "",
        formatListActiveIndex: 0,
        path: "",
        sep: ",",
        inferSchema: false,
        header: false,
        errors: {
          path: {
            isError: false,
            errorRes: ""
          }
        }
      }
    },
    // #endregion

    // #region transform view
    transformView: {
      transformName: "",
      transformKind: "",
      curActiveProgramItemIdx: -1,
      itemManager: new ItemManager([]),
      transformProgramTypes: [
        { name: "CathayZoo Expression", actionId: "EXPR_TRANSFORM_Plugin" },
        { name: "Query Executor", actionId: "Query" },
        { name: "Complex Convert", actionId: "Complex" },
        { name: "Drop", actionId: "Drop" },
        { name: "Field Converter", actionId: "Rename" },
        { name: "Filter", actionId: "Filtering" },
        { name: "Group", actionId: "GroupBy" },
        { name: "Key Generator", actionId: "KeyGenerating" },
        { name: "Time Formatter", actionId: "Time" },
        { name: "Trimer", actionId: "Triming" }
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
          fieldListActiveIndex: 0,
          field_name: "",
          field_type: "",
          source_cols: [
            {
              new_col: "",
              source_col: ""
            }
          ],
          drop_source: false,
          errors: {
            field_name: {
              isError: false,
              errorRes: ""
            },
            field_type: {
              isError: false,
              errorRes: ""
            },
            source_cols: {
              new_col: {
                isError: false,
                errorRes: ""
              },
              source_col: {
                isError: false,
                errorRes: ""
              }
            },
            drop_source: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "Drop": {
          id: "",
          kind: "",
          name: "",
          columns: "",
          errors: {
            columns: {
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
          field: "",
          operator: "",
          value: "",
          operatorListActiveIndex: 0,
          errors: {
            field: {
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
          keyFields: "",
          keyName: "",
          errors: {
            keyFields: {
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
          tempViews: [
            {
              name: "",
              query: ""
            },
            {
              name: "",
              query: ""
            }
          ],
          query: "",
          errors: {
            sourceViewName: {
              isError: false,
              errorRes: ""
            },
            tempViews: {
              item1: {
                name: {
                  isError: false,
                  errorRes: ""
                },
                query: {
                  isError: false,
                  errorRes: ""
                }
              },
              item2: {
                name: {
                  isError: false,
                  errorRes: ""
                },
                query: {
                  isError: false,
                  errorRes: ""
                }
              }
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
        "Trimer": {
          id: "",
          kind: "",
          name: "",
          field: "",
          operator: "",
          operatorListActiveIndex: 0,
          errors: {
            field: {
              isError: false,
              errorRes: ""
            },
            operator: {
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
        "Trimer": Trimer
      })
    },
    //#endregion

    sinkView: {
      sinkName: "",
      sinkKind: "",
      curActiveProgramItemIdx: -1,
      itemManager: new ItemManager([]),
      sinkProgramTypes: [
        { name: "Hive", actionId: "HIVE" },
        { name: "CSV", actionId: "CSV" },
        { name: "MongoDB", actionId: "MONGODB_SINK_Plugin" },
        { name: "MySQL", actionId: "MYSQL_SINK_Plugin" },
        { name: "Oracle", actionId: "ORACLE_SINK_Plugin" },
        { name: "Cathay Zoo - SFTP", actionId: "SFTP_SINK_Plugin" },
        { name: "Cathay Zoo - Teradata", actionId: "TERADATA_SINK_Plugin" },
        { name: "Remote Hive", actionId: "REMOTEHIVE_SINK_Plugin" }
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
          database: "",
          externalTablePath: "",
          operation: "",
          operatorListActiveIndex: 0,
          table: "",
          partitionBy: "",
          partitionSize: 1,
          dateCast: false,
          timeCast: false,
          decimalCast: false,
          errors: {
            database: {
              isError: false,
              errorRes: ""
            },
            externalTablePath: {
              isError: false,
              errorRes: ""
            },
            operation: {
              isError: false,
              errorRes: ""
            },
            table: {
              isError: false,
              errorRes: ""
            },
            partitionBy: {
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
          partitionSize: 1,
          header: false,
          sep: ",",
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
            sep: {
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
          primaryKey: "",
          errors: {
            path: {
              isError: false,
              errorRes: ""
            },
            operation: {
              isError: false,
              errorRes: ""
            },
            primaryKey: {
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
          database: "",
          table: "",
          user: "",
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
            database: {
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
          }
        },
        "Oracle": {
          id: "",
          kind: "",
          name: "",
          uri: "",
          operation: "",
          operatorListActiveIndex: 0,
          database: "",
          table: "",
          user: "",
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
            database: {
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
          }
        },
        "Cathay Zoo - SFTP": {
          id: "",
          kind: "",
          name: "",
          host: "",
          operation: "",
          operatorListActiveIndex: 0,
          format: "",
          formatListActiveIndex: 0,
          sep: "",
          localTempPath: "",
          hdfsTempPath: "",
          portNumber: "",
          path: "",
          username: "",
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
            username: {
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
          database: "",
          table: "",
          user: "",
          password: "",
          keepSchema: true,
          errors: {
            uri: {
              isError: false,
              errorRes: ""
            },
            operation: {
              isError: false,
              errorRes: ""
            },
            database: {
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
        },
        "Remote Hive": {
          id: "",
          kind: "",
          name: "",
          authenticationMode: "simple",
          operation: "",
          operatorListActiveIndex: 0,
          "hive.jdbc": {
            uri: "",
            database: "",
            table: "",
            authentication: {
              simple: {
                username: "",
                password: ""
              },
              kerberos: {
                principal: ""
              }
            }
          },
          "fs.path": "",
          format: "",
          formatListActiveIndex: 0,
          sep: ",",
          partitionBy: "",
          partitionSize: 1,
          dateCast: true,
          timeCast: false,
          decimalCast: false,
          errors: {
            "hive.jdbc": {
              uri: {
                isError: false,
                errorRes: ""
              },
              database: {
                isError: false,
                errorRes: ""
              },
              table: {
                isError: false,
                errorRes: ""
              },
              authentication: {
                simple: {
                  username: {
                    isError: false,
                    errorRes: ""
                  },
                  password: {
                    isError: false,
                    errorRes: ""
                  }
                },
                kerberos: {
                  principal: {
                    isError: false,
                    errorRes: ""
                  }
                }
              }
            },
            "fs.path": {
              isError: false,
              errorRes: ""
            },
            partitionBy: {
              isError: false,
              errorRes: ""
            },
            partitionSize: {
              isError: false,
              errorRes: ""
            }
          }
        },
      },
      sinkProgramTypeCom: markRaw({
        "Hive": Hive,
        "CSV": CSV,
        "MongoDB": MongoDB,
        "MySQL": MySQL,
        "Oracle": Oracle,
        "CathayZoo-SFTP": SFTP,
        "CathayZoo-Teradata": Teradata,
        "RemoteHive": RemoteHive
      })
    },
    checkerViewCommon: {
      checkerObjectDefaults: {
        "IOCount": {
          id: "",
          kind: "",
          name: "",
          number: "",
          compare: "",
          compareListActiveIndex: 0,
          errors: {
            number: {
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
        "Time Verifier": {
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
          enableRegularExpression: false,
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
        { name: "IOCount", actionId: "IOCount" },
        { name: "Value Verifier", actionId: "ValueVerifier" },
        { name: "Allow Values", actionId: "AllowValues" },
        { name: "Disallow Values", actionId: "DisallowValues" },
        { name: "Unique", actionId: "Unique" },
        { name: "Allow Range", actionId: "AllowRange" },
        { name: "Time Verifier", actionId: "TimeVerifier" },
        { name: "String Verifier", actionId: "String Verifier" }
      ],
      checkerProgramTypeCom: markRaw({
        "AllowRange": AllowRange,
        "AllowValues": AllowValues,
        "DisallowValues": DisallowValues,
        "IOCount": IOCount,
        "StringVerifier": StringVerifier,
        "TimeVerifier": TimeVerifier,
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
        { name: "Log Printer", actionId: "LOGPRINTER_POSTWORK_Plugin" }
      ],
      postworkObjectDefaults: {
        "Log Printer": {
          id: "",
          kind: "",
          name: ""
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
    getSortResult<T>(prev: T[keyof T], next: T[keyof T]): number {
      return prev < next ? -1 : prev > next ? 1 : 0
    },
    sortByName<T>(keyName: keyof T) {
      return (prev: T, next: T) => {
        const prevName = `${prev[keyName]}`.toUpperCase()
        const nextName = `${next[keyName]}`.toUpperCase()

        return this.getSortResult<TableItem>(prevName, nextName)
      }
    },
    sortByComment<T>(keyName: keyof T) {
      return (prev: T, next: T) => {
        const prevComment = `${prev[keyName]}`.toUpperCase()
        const nextComment = `${next[keyName]}`.toUpperCase()

        return this.getSortResult<TableItem>(prevComment, nextComment)
      }
    },
    sortByAbstract<T>(keyName: keyof T) {
      return (prev: T, next: T) => {
        const prevAbstract = `${prev[keyName]}`.toUpperCase()
        const nextAbstract = `${next[keyName]}`.toUpperCase()

        return this.getSortResult<TableItem>(prevAbstract, nextAbstract)
      }
    },
    initListerSorters() {
      this.lister.listManager.addSorter("name", this.sortByName<TableItem>("name"))
      this.lister.listManager.addSorter("description", this.sortByComment<TableItem>("description"))
      // this.lister.listManager.addSorter("abstract", this.sortByAbstract<TableItem>("abstract"))
    },
    listerSort(col: HeaderCol<ListerHeaderColKeys>) {
      this.lister.sortedType = col.key
      this.lister.headerCols.forEach(item => {
        if (item.key === this.lister.sortedType) {
          item.isAsc = !item.isAsc
        }
      })

      this.lister.isAsc = col.isAsc
      if (this.listerItems.length > 1 && col.canSort) {
        this.lister.listManager.sortBy(col.key, col.isAsc)
      } else return
    },
    listerSearch(val: string) {
      this.lister.searchVal = val
      this.updateListerFilterItems(val)
    },
    updateListerFilterItems(val: string) {
      this.lister.listManager.filterItems = this.listerItems.filter((item: TableItem) => {
        const regexp = new RegExp(String(val), "gi")
        return (
          regexp.test(item.name) ||
          regexp.test(item.description)
        )
      })
    },
    async removeListerItem(_item: TableItem) {

      console.log(`start to delete ${_item.id}`)
      if(!_item.id) return;

      const useStore = useAuthStore()
      const isOK = await useStore.deleteUserDoc(_item.id);
      
      if(!isOK) {
        this.displayNotification(true, "alert", "刪除失敗", true, 5000)
        return;
      }

      const targetIdx = this.listerItems.findIndex(item => item.name === _item.name)
      // 刪除指定位置
      this.lister.listManager.removeItemAt(targetIdx)
      // 承上，items改變，更新filterItems
      this.updateListerFilterItems(this.lister.searchVal)
      // sort更新的filterItems
      if (this.lister.sortedType !== "" && this.lister.isAsc !== undefined) {
        this.lister.listManager.sortBy(this.lister.sortedType, this.lister.isAsc)
      }
      this.displayNotification(true, "normal", "刪除成功", true, 3000)
    },
    async downloadListerItem(index: number) {
      let item = this.lister.listManager.filterItems[index]
      if(!item) return;

      console.log(`downloading item=${item.id}`)
      const useStore = useAuthStore()
      const data:any = await useStore.downloadUserDocContent(item.id)
      console.log(`done. data=${JSON.stringify(data)}`)
      if(data.data.content.config_map.file){
        let url = window.URL.createObjectURL(new Blob([data.data.content.config_map.file]))
        let link = document.createElement('a')
        link.style.display = 'none'
        link.href = url
        link.setAttribute('download', `${item.name}`)

        document.body.appendChild(link)
        link.click()
      }

      // this.lister.listManager.downloadItem(index)
    },

    async duplicateItem(index: number){
      let item = this.lister.listManager.filterItems[index]
      if(!item) return;

      console.log(`download source item=${item.id}`)
      const useStore = useAuthStore()
      const data:any = await useStore.downloadUserDocContent(item.id)
      console.log(`done. data=${JSON.stringify(data)}`)
      if(data.data.content.config_map.file){
        let text = data.data.content.config_map.file
        // create file object from text
        let file = new File([text], `${item.name}`, {type: "text/plain;charset=utf-8"});
        let fd = new FormData();
        fd.append("file", file as Blob);
        // call upload api
        try{

          const res = await this.uploadUserFile(fd)
          if(res) 
            this.displayNotification(true, "normal", "副本建立成功", true, 3000)
          else
            this.displayNotification(true, "alert", "沒有副本", true, 5000)

        }catch(e){
          this.displayNotification(true, "alert", "部分副本內容無法顯示", true, 5000)
        }

      }else{

        this.displayNotification(true, "alert", "找不到副本", true, 5000)
      }

    },
    tabBackwardTriggered() {
      if (this.tabSelectedIndex === 0)
        return

      this.tabSelectedIndex--
    },
    tabFowardTriggered() {
      if (this.tabSelectedIndex >= this.tabList.length - 1)
        return

      this.tabSelectedIndex++
    },
    updateTabIndex(val: number) {
      this.tabSelectedIndex = val
    },
    setProjectName(name: string) {
      this.startView.projectName = name;
      const errors = getValidator("ProjectName").validate(name);
      this.startView.errors.projectName!.isError = errors.length > 0;
      this.startView.errors.projectName!.errorRes = errors.map((v, i, _) => v.errorRes).join(",");
    },
    setSourceListType(val: { name: string, index: number }) {
      this.setSourceListActiveTypeIndex(val.index)
      this.sourceView.curSourceListType = val.name
    },
    setSourceListActiveTypeIndex(val: number) {
      this.sourceView.sourceListActiveIndex = val
    },
    setHdfsFormat(val: { name: string, index: number }) {
      this.setHdfsFormatListActiveIndex(val.index)
      this.sourceView.hdfs.format = val.name
    },
    setHdfsFormatListActiveIndex(val: number) {
      this.sourceView.hdfs.formatListActiveIndex = val
    },
    setHdfsPath(val: string) {
      this.sourceView.hdfs.path = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.hdfs.errors.path!.isError = errors.length > 0
      this.sourceView.hdfs.errors.path!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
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
    setHdfsMode(val: { name: string, index: number }) {
      this.setHdfsModeListActiveIndex(val.index)
      this.sourceView.hdfs.mode = val.name
    },
    setHdfsModeListActiveIndex(val: number) {
      this.sourceView.hdfs.modeListActiveIndex = val
    },
    setHiveQuery(val: string) {
      this.sourceView.hive.query = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.hive.errors.query!.isError = errors.length > 0
      this.sourceView.hive.errors.query!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setMongoDbPath(val: string) {
      this.sourceView.mongoDb.path = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.mongoDb.errors.path!.isError = errors.length > 0
      this.sourceView.mongoDb.errors.path!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setJdbcDatabaseType(val: { name: string, index: number }) {
      this.setJdbcDatabaseListActiveIndex(val.index)
      this.sourceView.jdbc.databaseType = val.name
    },
    setJdbcDatabaseListActiveIndex(val: number) {
      this.sourceView.jdbc.databaseListActiveIndex = val
    },
    setJdbcDatabase(val: string) {
      this.sourceView.jdbc.database = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.jdbc.errors.database!.isError = errors.length > 0
      this.sourceView.jdbc.errors.database!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setJdbcUri(val: string) {
      this.sourceView.jdbc.uri = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.jdbc.errors.uri!.isError = errors.length > 0
      this.sourceView.jdbc.errors.uri!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setJdbcUser(val: string) {
      this.sourceView.jdbc.user = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.jdbc.errors.user!.isError = errors.length > 0
      this.sourceView.jdbc.errors.user!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setJdbcPassword(val: string) {
      this.sourceView.jdbc.password = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.jdbc.errors.password!.isError = errors.length > 0
      this.sourceView.jdbc.errors.password!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setJdbcQuery(val: string) {
      this.sourceView.jdbc.query = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.jdbc.errors.query!.isError = errors.length > 0
      this.sourceView.jdbc.errors.query!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setJdbcPartitionBy(val: boolean) {
      this.sourceView.jdbc.isPartitionEnabled = val
    },
    setJdbcColumnName(val: string) {
      this.sourceView.jdbc.partitionBy.columnName = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.jdbc.errors.partitionBy.columnName!.isError = errors.length > 0
      this.sourceView.jdbc.errors.partitionBy.columnName!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setJdbcPartitionNumber(val: string) {
      this.sourceView.jdbc.partitionBy.partitionNum = val
    },
    setJdbcWhereClause(val: string) {
      this.sourceView.jdbc.partitionBy.whereClause = val
    },
    setJdbcAllowColumnNull(val: boolean) {
      this.sourceView.jdbc.partitionBy.allowColNull = val
    },
    setSftpHost(val: string) {
      this.sourceView.sftp.host = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.sftp.errors.host!.isError = errors.length > 0
      this.sourceView.sftp.errors.host!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setSftpPort(val: string) {
      this.sourceView.sftp.port = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.sftp.errors.port!.isError = errors.length > 0
      this.sourceView.sftp.errors.port!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setSftpUsername(val: string) {
      this.sourceView.sftp.username = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.sftp.errors.username!.isError = errors.length > 0
      this.sourceView.sftp.errors.username!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setSftpPassword(val: string) {
      this.sourceView.sftp.password = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.sftp.errors.password!.isError = errors.length > 0
      this.sourceView.sftp.errors.password!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setSftpFormat(val: { name: string, index: number }) {
      this.sourceView.sftp.format = val.name
      this.setSftpFormatListActiveIndex(val.index)
    },
    setSftpFormatListActiveIndex(val: number) {
      this.sourceView.sftp.formatListActiveIndex = val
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
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.sftp.errors.sourcePath!.isError = errors.length > 0
      this.sourceView.sftp.errors.sourcePath!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setSftpLocalTempPath(val: string) {
      this.sourceView.sftp.localTempPath = val
    },
    setSftpHdfsTempPath(val: string) {
      this.sourceView.sftp.hdfsTempPath = val
    },
    setHiveJdbcUri(val: string) {
      this.sourceView.hiveJdbc.uri = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.hiveJdbc.errors.uri!.isError = errors.length > 0
      this.sourceView.hiveJdbc.errors.uri!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setHiveJdbcDatabase(val: string) {
      this.sourceView.hiveJdbc.database = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.hiveJdbc.errors.database!.isError = errors.length > 0
      this.sourceView.hiveJdbc.errors.database!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setHiveJdbcAuthenticationUsername(val: string) {
      this.sourceView.hiveJdbc.authentication.simple.username = val

      if (this.sourceView.hiveJdbc.authenticationMode === "simple") {
        const errors = getValidator("RequiredField").validate(val)
        this.sourceView.hiveJdbc.errors.authentication.simple.username.isError = errors.length > 0
        this.sourceView.hiveJdbc.errors.authentication.simple.username.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
      }
    },
    setHiveJdbcAuthenticationPassword(val: string) {
      this.sourceView.hiveJdbc.authentication.simple.password = val

      if (this.sourceView.hiveJdbc.authenticationMode === "simple") {
        const errors = getValidator("RequiredField").validate(val)
        this.sourceView.hiveJdbc.errors.authentication.simple.password.isError = errors.length > 0
        this.sourceView.hiveJdbc.errors.authentication.simple.password.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
      }
    },
    setHiveJdbcAuthenticationPrincipal(val: string) {
      this.sourceView.hiveJdbc.authentication.kerberos.principal = val

      if (this.sourceView.hiveJdbc.authenticationMode === "kerberos") {
        const errors = getValidator("RequiredField").validate(val)
        this.sourceView.hiveJdbc.errors.authentication.kerberos.principal.isError = errors.length > 0
        this.sourceView.hiveJdbc.errors.authentication.kerberos.principal.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
      }
    },
    setHiveJdbcQuery(val: string) {
      this.sourceView.hiveJdbc.query = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.hiveJdbc.errors.query!.isError = errors.length > 0
      this.sourceView.hiveJdbc.errors.query!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setHiveJdbcPartitionBy(val: boolean) {
      this.sourceView.hiveJdbc.isPartitionEnabled = val
    },
    setHiveJdbcColumnName(val: string) {
      this.sourceView.hiveJdbc.partitionBy.columnName = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.hiveJdbc.errors.partitionBy.columnName!.isError = errors.length > 0
      this.sourceView.hiveJdbc.errors.partitionBy.columnName!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setHiveJdbcPartitionNumber(val: string) {
      this.sourceView.hiveJdbc.partitionBy.partitionNum = val
    },
    setHiveJdbcWhereClause(val: string) {
      this.sourceView.hiveJdbc.partitionBy.whereClause = val
    },
    setHiveJdbcAllowColumnNull(val: boolean) {
      this.sourceView.hiveJdbc.partitionBy.allowColNull = val
    },
    setS3Format(val: { name: string, index: number }) {
      this.sourceView.s3.format = val.name
      this.setS3FormatListActiveIndex(val.index)
    },
    setS3FormatListActiveIndex(val: number) {
      this.sourceView.s3.formatListActiveIndex = val
    },
    setS3Path(val: string) {
      this.sourceView.s3.path = val
      const errors = getValidator("RequiredField").validate(val)
      this.sourceView.s3.errors.path!.isError = errors.length > 0
      this.sourceView.s3.errors.path!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setS3Sep(val: string) {
      this.sourceView.s3.sep = val
    },
    setS3InferSchema(val: boolean) {
      this.sourceView.s3.inferSchema = val
    },
    setS3Header(val: boolean) {
      this.sourceView.s3.header = val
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
      const errors = getValidator("RequiredField").validate(val)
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
            id: `<${this.transformView.transformKind}> - ${this.transformView.transformName}`,
            kind: this.transformView.transformKind,
            name: this.transformView.transformName,
            // `action` 是 API 專用 action 屬性，UI 不會用到, 但交換資料時都要用到
            // refer to  https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/218
            action: this.transformView.transformProgramTypes.find( item => item.name == this.transformView.transformKind )?.actionId
          }
          if(!item.action){
            throw new Error("action can not be null.")
          }
          const newTarget = JSON.parse(JSON.stringify(Object.assign({}, value, item))) as TransformItems
          this.transformView.itemManager.addItemAt(newTarget);
        }
      }

      this.setTransformCurActiveProgramItemIdx(this.getTransformCurProgramList.length - 1)
      this.setTransformErrors(this.getTransformCurTargetItem)
      this.setTransformName("")
    },
    deleteTransformProgramItemAt(target: number) {
      this.transformView.itemManager.removeItemAt(target)

      this.setIsOpenAlertPopup(false)
      this.setTransformCurActiveProgramItemIdx(-1)
    },
    setComplexConvertFieldName(val: string) {
      this.getTransformCurTargetItem.field_name = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCurTargetItem.errors!.field_name!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.field_name!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setComplexConvertFieldType(val: { name: string, index: number }) {
      this.setComplexConvertFieldListActiveIndex(val.index)
      this.getTransformCurTargetItem.field_type = val.name;
    },
    setComplexConvertFieldListActiveIndex(val: number) {
      this.getTransformCurTargetItem.fieldListActiveIndex = val
    },
    setComplexConvertSourceColumnName(val: string) {
      if (this.getTransformCurTargetItem.source_cols) {
        this.getTransformCurTargetItem.source_cols[0].source_col = val
        const errors = getValidator("RequiredField").validate(val)
        this.getTransformCurTargetItem.errors!.source_cols!.source_col!.isError = errors.length > 0
        this.getTransformCurTargetItem.errors!.source_cols!.source_col.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
      }
    },
    setComplexConvertSourceNewColumnName(val: string) {
      if (this.getTransformCurTargetItem.source_cols) {
        this.getTransformCurTargetItem.source_cols[0].new_col = val
        const errors = getValidator("RequiredField").validate(val)
        this.getTransformCurTargetItem.errors!.source_cols!.new_col!.isError = errors.length > 0
        this.getTransformCurTargetItem.errors!.source_cols!.new_col.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
      }
    },
    setComplexConvertDropSource(val: boolean) {
      this.getTransformCurTargetItem.drop_source = val
    },
    setDropColumns(val: string) {
      this.getTransformCurTargetItem.columns = val
      const errors = getValidator("MultipleDataCol")
        .validate(val).concat(getValidator("RequiredField").validate(val))
      this.getTransformCurTargetItem.errors!.columns!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.columns!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setFieldConverterFrom(val: string) {
      this.getTransformCurTargetItem.from = val

      const valLen = this.getStrToAryLen(val)
      const compareValLen = this.getStrToAryLen(this.getTransformCurTargetItem.to as string)

      const errors = getValidator("RequiredField").validate(val)
        ?.concat(getValidator("MultipleDataCol").validate(val))
        ?.concat(getValidator("CompareValueLenIsSame").validate({
          "val": valLen,
          "compareVal": compareValLen
        }))

      this.getTransformCurTargetItem.errors!.from!.isError = errors?.length > 0
      this.getTransformCurTargetItem.errors!.from!.errorRes = errors?.map((v, i, _) => v?.errorRes).join(", ")
    },
    setFieldConverterTo(val: string) {
      this.getTransformCurTargetItem.to = val

      const valLen = this.getStrToAryLen(val)
      const compareValLen = this.getStrToAryLen(this.getTransformCurTargetItem.from as string)

      const errors = getValidator("RequiredField").validate(val)
        ?.concat(getValidator("MultipleDataCol").validate(val))
        ?.concat(getValidator("CompareValueLenIsSame").validate({
          "val": valLen,
          "compareVal": compareValLen
        }))

      this.getTransformCurTargetItem.errors!.to!.isError = errors?.length > 0
      this.getTransformCurTargetItem.errors!.to!.errorRes = errors?.map((v, i, _) => v?.errorRes).join(", ")
    },
    setFilterField(val: string) {
      this.getTransformCurTargetItem.field = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCurTargetItem.errors!.field!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.field!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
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
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCurTargetItem.errors!.value!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.value!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setGroupKey(val: string) {
      this.getTransformCurTargetItem.key = val
      const errors = getValidator("MultipleDataCol").validate(val).concat(getValidator("RequiredField").validate(val))
      this.getTransformCurTargetItem.errors!.key!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.key!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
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
      const errors = getValidator("MultipleDataCol").validate(val).concat(getValidator("RequiredField").validate(val))
      this.getTransformCurTargetItem.errors!.aggregateFields!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.aggregateFields!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setKeyGeneratorKeyFields(val: string) {
      this.getTransformCurTargetItem.keyFields = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCurTargetItem.errors!.keyFields!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.keyFields!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setKeyGeneratorKeyName(val: string) {
      this.getTransformCurTargetItem.keyName = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCurTargetItem.errors!.keyName!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.keyName!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setQueryExecutorSourceViewName(val: string) {
      this.getTransformCurTargetItem.sourceViewName = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCurTargetItem.errors!.sourceViewName!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.sourceViewName!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setQueryExecutorTempViewTableOne(val: string) {
      if (this.getTransformCurTargetItem.tempViews) {
        this.getTransformCurTargetItem.tempViews[0].name = val
        const errors = getValidator("RequiredField").validate(val)
        this.getTransformCurTargetItem.errors!.tempViews!.item1!.name.isError = errors.length > 0
        this.getTransformCurTargetItem.errors!.tempViews!.item1!.name.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
      }
    },
    setQueryExecutorTempViewQueryOne(val: string) {
      if (this.getTransformCurTargetItem.tempViews) {
        this.getTransformCurTargetItem.tempViews[0].query = val
        const errors = getValidator("RequiredField").validate(val)
        this.getTransformCurTargetItem.errors!.tempViews!.item1!.query.isError = errors.length > 0
        this.getTransformCurTargetItem.errors!.tempViews!.item1!.query.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
      }
    },
    setQueryExecutorTempViewTableTwo(val: string) {
      if (this.getTransformCurTargetItem.tempViews) {
        this.getTransformCurTargetItem.tempViews[1].name = val
        const errors = getValidator("RequiredField").validate(val)
        this.getTransformCurTargetItem.errors!.tempViews!.item2!.name.isError = errors.length > 0
        this.getTransformCurTargetItem.errors!.tempViews!.item2!.name.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
      }
    },
    setQueryExecutorTempViewQueryTwo(val: string) {
      if (this.getTransformCurTargetItem.tempViews) {
        this.getTransformCurTargetItem.tempViews[1].query = val
        const errors = getValidator("RequiredField").validate(val)
        this.getTransformCurTargetItem.errors!.tempViews!.item2!.query.isError = errors.length > 0
        this.getTransformCurTargetItem.errors!.tempViews!.item2!.query.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
      }
    },
    setQueryExecutorQuery(val: string) {
      this.getTransformCurTargetItem.query = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCurTargetItem.errors!.query!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.query!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setTimeFormatterField(val: string) {
      this.getTransformCurTargetItem.field = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCurTargetItem.errors!.field!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.field!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setTimeFormatterFormat(val: string) {
      this.getTransformCurTargetItem.format = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCurTargetItem.errors!.format!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.format!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setTimeFormatterOutputName(val: string) {
      this.getTransformCurTargetItem.outputName = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCurTargetItem.errors!.outputName!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.outputName!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setTrimerField(val: string) {
      this.getTransformCurTargetItem.field = val
      const errors = getValidator("FieldsDataCutCol").validate(val).concat(getValidator("RequiredField").validate(val))
      this.getTransformCurTargetItem.errors!.field!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.field!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setTrimerOperator(val: { name: string, index: number }) {
      this.setTrimerOperatorActiveIndex(val.index)
      this.getTransformCurTargetItem.operator = val.name
    },
    setTrimerOperatorActiveIndex(val: number) {
      this.getTransformCurTargetItem.operatorListActiveIndex = val
    },
    setExpressionTransformerColName(val: string) {
      this.getTransformCurTargetItem.colName = val
      const errors = getValidator("KeyTableName").validate(val).concat(getValidator("RequiredField").validate(val))
      this.getTransformCurTargetItem.errors!.colName!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.colName!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setExpressionTransformerOperation(val: string) {
      this.getTransformCurTargetItem.operation = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCurTargetItem.errors!.operation!.isError = errors.length > 0
      this.getTransformCurTargetItem.errors!.operation!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setSinkName(val: string) {
      this.sinkView.sinkName = val
      const errors = getValidator("RequiredField").validate(val)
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
            id: `<${this.sinkView.sinkKind}> - ${this.sinkView.sinkName}`,
            kind: this.sinkView.sinkKind,
            name: this.sinkView.sinkName,
            // 跟transform一樣，`type` 是 API 專用 action 屬性，UI 不會用到, 但交換資料時都要用到
            type: this.sinkView.sinkProgramTypes.find(item => item.name === this.sinkView.sinkKind)?.actionId
          }

          if(!item.type){
            throw new Error("action can not be null.")
          }

          const newTarget = JSON.parse(JSON.stringify(Object.assign({}, value, item)))
          this.sinkView.itemManager.addItemAt(newTarget);
        }
      }

      this.setSinkCurActiveProgramItemIdx(this.getSinkCurProgramList.length - 1)
      this.setSinkErrors(this.getSinkCurTargetItem)
      this.setSinkName("")
    },
    deleteSinkProgramItemAt(target: number) {
      this.sinkView.itemManager.removeItemAt(target)

      this.setIsOpenAlertPopup(false)
      this.setSinkCurActiveProgramItemIdx(-1)
    },
    setSinkHiveDatabaseName(val: string) {
      this.getSinkCurTargetItem.database = val
      const errors = getValidator("DatabaseName").validate(val).concat(
        getValidator("RequiredField").validate(val)
      )
      this.getSinkCurTargetItem.errors!.database!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.database!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkExternalTablePath(val: string) {
      this.getSinkCurTargetItem.externalTablePath = val
    },
    setSinkHiveOperation(val: { name: string, index: number }) {
      this.setSinkHiveOperationListActiveIndex(val.index)
      this.getSinkCurTargetItem.operation = val.name
    },
    setSinkHiveOperationListActiveIndex(val: number) {
      this.getSinkCurTargetItem.operatorListActiveIndex = val
    },
    setSinkHiveTableName(val: string) {
      this.getSinkCurTargetItem.table = val
      const errors = getValidator("LabelTableName").validate(val)
      this.getSinkCurTargetItem.errors!.table!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.table!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkHivePartition(val: string) {
      this.getSinkCurTargetItem.partitionBy = val
      const errors = getValidator("LabelTimeColName").validate(val)
      this.getSinkCurTargetItem.errors!.partitionBy!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.partitionBy!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkHivePartitionSize(val: any) {
      // https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/220
      // 確保最後產出的 JSON 格式會保留數字的型態
      this.getSinkCurTargetItem.partitionSize = val
      const errors = getValidator("NumberRange", { range: { min: 1, max: Infinity }, isAcceptEmpty: true }).validate(val)
      this.getSinkCurTargetItem.errors!.partitionSize!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.partitionSize!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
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
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.path!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.path!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkCsvOperation(val: { name: string, index: number }) {
      this.setSinkCsvOperationListActiveIndex(val.index)
      this.getSinkCurTargetItem.operation = val.name
    },
    setSinkCsvOperationListActiveIndex(val: number) {
      this.getSinkCurTargetItem.operatorListActiveIndex = val
    },
    setSinkCsvPartitionSize(val: any) {
      // https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/220
      // 確保最後產出的 JSON 格式會保留數字的型態
      this.getSinkCurTargetItem.partitionSize = Number.parseInt(val)
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.partitionSize!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.partitionSize!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkCsvHeader(val: boolean) {
      this.getSinkCurTargetItem.header = val
    },
    setSinkCsvSep(val: string) {
      this.getSinkCurTargetItem.sep = val
    },
    setSinkMySqlUri(val: string) {
      this.getSinkCurTargetItem.uri = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.uri!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.uri!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkMySqlOperation(val: { name: string, index: number }) {
      this.setSinkSinkMySqlOperationListActiveIndex(val.index)
      this.getSinkCurTargetItem.operation = val.name
    },
    setSinkSinkMySqlOperationListActiveIndex(val: number) {
      this.getSinkCurTargetItem.operatorListActiveIndex = val
    },
    setSinkMySqlDatabaseName(val: string) {
      this.getSinkCurTargetItem.database = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.database!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.database!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkMySqlTable(val: string) {
      this.getSinkCurTargetItem.table = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.table!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.table!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkMySqlUser(val: string) {
      this.getSinkCurTargetItem.user = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.user!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.user!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkMySqlPassword(val: string) {
      this.getSinkCurTargetItem.password = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.password!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.password!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkOracleUri(val: string) {
      this.getSinkCurTargetItem.uri = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.uri!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.uri!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkOracleOperation(val: { name: string, index: number }) {
      this.setSinkOracleOperationListActiveIndex(val.index)
      this.getSinkCurTargetItem.operation = val.name
    },
    setSinkOracleOperationListActiveIndex(val: number) {
      this.getSinkCurTargetItem.operatorListActiveIndex = val
    },
    setSinkOracleDatabaseName(val: string) {
      this.getSinkCurTargetItem.database = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.database!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.database!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkOracleTable(val: string) {
      this.getSinkCurTargetItem.table = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.table!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.table!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkOracleUser(val: string) {
      this.getSinkCurTargetItem.user = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.user!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.user!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkOraclePassword(val: string) {
      this.getSinkCurTargetItem.password = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.password!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.password!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkMongoDbPath(val: string) {
      this.getSinkCurTargetItem.path = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.path!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.path!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkMongoDbOperation(val: { name: string, index: number }) {
      this.setSinkMongoDbOperationListActiveIndex(val.index)
      this.getSinkCurTargetItem.operation = val.name
    },
    setSinkMongoDbOperationListActiveIndex(val: number) {
      this.getSinkCurTargetItem.operatorListActiveIndex = val
    },
    setSinkMongoDbPrimaryKey(val: string) {
      this.getSinkCurTargetItem.primaryKey = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.primaryKey!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.primaryKey!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkTeradataUri(val: string) {
      this.getSinkCurTargetItem.uri = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.uri!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.uri!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkTeradataOperation(val: { name: string, index: number }) {
      this.setSinkTeradataOperationListActiveIndex(val.index)
      this.getSinkCurTargetItem.operation = val.name
    },
    setSinkTeradataOperationListActiveIndex(val: number) {
      this.getSinkCurTargetItem.operatorListActiveIndex = val
    },
    setSinkTeradataDatabaseName(val: string) {
      this.getSinkCurTargetItem.database = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.database!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.database!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkTeradataTable(val: string) {
      this.getSinkCurTargetItem.table = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.table!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.table!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkTeradataUser(val: string) {
      this.getSinkCurTargetItem.user = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.user!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.user!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkTeradataPassword(val: string) {
      this.getSinkCurTargetItem.password = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.password!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.password!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkTeradataKeepSchema(val: boolean) {
      this.getSinkCurTargetItem.keepSchema = val
    },
    setSinkSftpHost(val: string) {
      this.getSinkCurTargetItem.host = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.host!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.host!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkSftpOperation(val: { name: string, index: number }) {
      this.setSinkSftpOperationListActiveIndex(val.index)
      this.getSinkCurTargetItem.operation = val.name
    },
    setSinkSftpOperationListActiveIndex(val: number) {
      this.getSinkCurTargetItem.operatorListActiveIndex = val
    },
    setSinkSftpFormat(val: { name: string, index: number }) {
      this.setSinkSftpformatListActiveIndex(val.index)
      this.getSinkCurTargetItem.format = val.name
    },
    setSinkSftpformatListActiveIndex(val: number) {
      this.getSinkCurTargetItem.formatListActiveIndex = val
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
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.portNumber!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.portNumber!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkSftpPath(val: string) {
      this.getSinkCurTargetItem.path = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.path!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.path!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkSftpUsername(val: string) {
      this.getSinkCurTargetItem.username = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.username!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.username!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkSftpPassword(val: string) {
      this.getSinkCurTargetItem.password = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!.password!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.password!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkSftpHeader(val: boolean) {
      this.getSinkCurTargetItem.header = val
    },
    setSinkRemoteHiveOperation(val: { name: string, index: number }) {
      this.setSinkRemoteHiveOperationListActiveIndex(val.index)
      this.getSinkCurTargetItem.operation = val.name
    },
    setSinkRemoteHiveOperationListActiveIndex(val: number) {
      this.getSinkCurTargetItem.operatorListActiveIndex = val
    },
    setSinkRemoteHiveFormat(val: { name: string, index: number }) {
      this.setSinkRemoteHiveFormatListActiveIndex(val.index)
      this.getSinkCurTargetItem.format = val.name
    },
    setSinkRemoteHiveFormatListActiveIndex(val: number) {
      this.getSinkCurTargetItem.formatListActiveIndex = val
    },
    setSinkRemoteHiveUri(val: string) {
      const item = this.getSinkCurTargetItem["hive.jdbc"] as SinkRemoteHiveJdbc
      item.uri = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!["hive.jdbc"].uri!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!["hive.jdbc"].uri!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkRemoteHiveDatabase(val: string) {
      const item = this.getSinkCurTargetItem["hive.jdbc"] as SinkRemoteHiveJdbc
      item.database = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!["hive.jdbc"].database!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!["hive.jdbc"].database!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkRemoteHiveTable(val: string) {
      const item = this.getSinkCurTargetItem["hive.jdbc"] as SinkRemoteHiveJdbc
      item.table = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!["hive.jdbc"].table!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!["hive.jdbc"].table!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkRemoteHiveAuthenticationErrorState() {
      const item = this.getSinkCurTargetItem["hive.jdbc"] as SinkRemoteHiveJdbc
      const itemErrors = this.getSinkCurTargetItem.errors as SinkRemoteHiveErrors
      const { simple, kerberos } = item.authentication
      const { simple: simpleError, kerberos: kerberosError } = itemErrors["hive.jdbc"].authentication

      if (this.getSinkCurTargetItem.authenticationMode === "simple") {
        this.setSinkRemoteHiveAuthenticationUsername(simple.username)
        this.setSinkRemoteHiveAuthenticationPassword(simple.password)
      } else {
        simpleError.username.isError = false
        simpleError.password.isError = false
      }

      if (this.getSinkCurTargetItem.authenticationMode === "kerberos") {
        this.setSinkRemoteHiveAuthenticationPrincipal(kerberos.principal)
      } else {
        kerberosError.principal.isError = false
      }
    },
    setSinkRemoteHiveAuthenticationUsername(val: string) {
      const item = this.getSinkCurTargetItem["hive.jdbc"] as SinkRemoteHiveJdbc
      item.authentication.simple.username = val

      if (this.getSinkCurTargetItem.authenticationMode === "simple") {
        const errors = getValidator("RequiredField").validate(val)
        this.getSinkCurTargetItem.errors!["hive.jdbc"].authentication.simple.username!.isError = errors.length > 0
        this.getSinkCurTargetItem.errors!["hive.jdbc"].authentication.simple.username!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
      }
    },
    setSinkRemoteHiveAuthenticationPassword(val: string) {
      const item = this.getSinkCurTargetItem["hive.jdbc"] as SinkRemoteHiveJdbc
      item.authentication.simple.password = val

      if (this.getSinkCurTargetItem.authenticationMode === "simple") {
        const errors = getValidator("RequiredField").validate(val)
        this.getSinkCurTargetItem.errors!["hive.jdbc"].authentication.simple.password!.isError = errors.length > 0
        this.getSinkCurTargetItem.errors!["hive.jdbc"].authentication.simple.password!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
      }
    },
    setSinkRemoteHiveAuthenticationPrincipal(val: string) {
      const item = this.getSinkCurTargetItem["hive.jdbc"] as SinkRemoteHiveJdbc
      item.authentication.kerberos.principal = val

      if (this.getSinkCurTargetItem.authenticationMode === "kerberos") {
        const errors = getValidator("RequiredField").validate(val)
        this.getSinkCurTargetItem.errors!["hive.jdbc"].authentication.kerberos.principal!.isError = errors.length > 0
        this.getSinkCurTargetItem.errors!["hive.jdbc"].authentication.kerberos.principal!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
      }
    },
    setSinkRemoteHivePath(val: string) {
      this.getSinkCurTargetItem["fs.path"] = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCurTargetItem.errors!["fs.path"]!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!["fs.path"]!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkRemoteHiveSep(val: string) {
      this.getSinkCurTargetItem.sep = val
    },
    setSinkRemoteHiveHeader(val: boolean) {
      this.getSinkCurTargetItem.header = val
    },
    setSinkRemoteHivePartitionBy(val: string) {
      this.getSinkCurTargetItem.partitionBy = val
    },
    setSinkRemoteHivePartitionSize(val: number) {
      this.getSinkCurTargetItem.partitionSize = val
      const errors = getValidator("NumberRange", { range: { min: 1, max: Infinity }, isAcceptEmpty: true }).validate(val)
      this.getSinkCurTargetItem.errors!.partitionSize!.isError = errors.length > 0
      this.getSinkCurTargetItem.errors!.partitionSize!.errorRes = errors.map((v, i, _) => v.errorRes).join(",")
    },
    setSinkRemoteHiveDateCast(val: boolean) {
      this.getSinkCurTargetItem.dateCast = val
    },
    setSinkRemoteHiveTimeCast(val: boolean) {
      this.getSinkCurTargetItem.timeCast = val
    },
    setSinkRemoteHiveDecimalCast(val: boolean) {
      this.getSinkCurTargetItem.decimalCast = val
    },
    setTransformCheckerName(val: string) {
      this.transformCheckerView.checkerName = val
      const errors = getValidator("RequiredField").validate(val)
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
            id: `<${this.transformCheckerView.checkerKind}> - ${this.transformCheckerView.checkerName}`,
            kind: this.transformCheckerView.checkerKind,
            name: this.transformCheckerView.checkerName,
            // `type` 是 API 專用 action 屬性，UI 不會用到, 但交換資料時都要用到 
            type: this.checkerViewCommon.checkerProgramTypes.find(item => item.name === this.transformCheckerView.checkerKind)?.actionId
          }

          if (!item.type) {
            throw new Error("action can not be null.")
          }

          const newTarget = JSON.parse(JSON.stringify(Object.assign({}, value, item)))
          this.transformCheckerView.itemManager.addItemAt(newTarget);
        }
      }

      this.setTransformCheckerCurActiveProgramItemIdx(this.getTransformCheckerCurProgramList.length - 1)
      this.setTransformCheckerErrors(this.getTransformCheckerCurTargetItem)
      this.setTransformCheckerName("")
    },
    deleteTransformCheckerProgramItemAt(target: number) {
      this.transformCheckerView.itemManager.removeItemAt(target)

      this.setIsOpenAlertPopup(false)
      this.setTransformCheckerCurActiveProgramItemIdx(-1)
    },
    setSinkCheckerName(val: string) {
      this.sinkCheckerView.checkerName = val
      const errors = getValidator("RequiredField").validate(val)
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
            id: `<${this.sinkCheckerView.checkerKind}> - ${this.sinkCheckerView.checkerName}`,
            kind: this.sinkCheckerView.checkerKind,
            name: this.sinkCheckerView.checkerName,
            // `type` 是 API 專用 action 屬性，UI 不會用到, 但交換資料時都要用到 
            type: this.checkerViewCommon.checkerProgramTypes.find(item => item.name === this.sinkCheckerView.checkerKind)?.actionId
          }

          if (!item.type) {
            throw new Error("action can not be null.")
          }

          const newTarget = JSON.parse(JSON.stringify(Object.assign({}, value, item)))
          this.sinkCheckerView.itemManager.addItemAt(newTarget);
        }
      }

      this.setSinkCheckerCurActiveProgramItemIdx(this.getSinkCheckerCurProgramList.length - 1)
      this.setSinkCheckerErrors(this.getSinkCheckerCurTargetItem)
      this.setSinkCheckerName("")
    },
    deleteSinkCheckerProgramItemAt(target: number) {
      this.sinkCheckerView.itemManager.removeItemAt(target)

      this.setIsOpenAlertPopup(false)
      this.setSinkCheckerCurActiveProgramItemIdx(-1)
    },
    /** 用來取得需要比較內容長度的欄位，經過條件切割(split: ",")後的內容長度 **/
    getStrToAryLen(val: string) {
      const strToStrAry = val.split(",")
      const hasSpacePattern = /^[\s]*$/

      return strToStrAry.filter(item => item.length > 0 && !hasSpacePattern.test(item)).length
    },
    setTransformCheckerIoCountNumber(val: string) {
      this.getTransformCheckerCurTargetItem.number = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCheckerCurTargetItem.errors!.number!.isError = errors.length > 0
      this.getTransformCheckerCurTargetItem.errors!.number!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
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
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCheckerCurTargetItem.errors!.column!.isError = errors.length > 0
      this.getTransformCheckerCurTargetItem.errors!.column!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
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
      const errors = getValidator("CommonNumberOfCompareTarget").validate(val).concat(getValidator("RequiredField").validate(val))
      this.getTransformCheckerCurTargetItem.errors!.number!.isError = errors.length > 0
      this.getTransformCheckerCurTargetItem.errors!.number!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setTransformCheckerAllowValuesColumns(val: string) {
      this.getTransformCheckerCurTargetItem.columns = val

      const errors = getValidator("RequiredField").validate(val)
        ?.concat(getValidator("MultipleDataCol").validate(val))

      this.getTransformCheckerCurTargetItem.errors!.columns!.isError = errors.length > 0
      this.getTransformCheckerCurTargetItem.errors!.columns!.errorRes = errors.map((v, i, _) => v.errorRes).join(", ")
    },
    setTransformCheckerAllowValuesValues(val: string) {
      this.getTransformCheckerCurTargetItem.values = val

      const errors = getValidator("RequiredField").validate(val)
        ?.concat(getValidator("MultipleDataCol").validate(val))

      this.getTransformCheckerCurTargetItem.errors!.values!.isError = errors.length > 0
      this.getTransformCheckerCurTargetItem.errors!.values!.errorRes = errors.map((v, i, _) => v.errorRes).join(", ")
    },
    setTransformCheckerDisallowValuesColumns(val: string) {
      this.getTransformCheckerCurTargetItem.columns = val

      const errors = getValidator("RequiredField").validate(val)
        ?.concat(getValidator("MultipleDataCol").validate(val))

      this.getTransformCheckerCurTargetItem.errors!.columns!.isError = errors.length > 0
      this.getTransformCheckerCurTargetItem.errors!.columns!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setTransformCheckerDisallowValuesValues(val: string) {
      this.getTransformCheckerCurTargetItem.values = val

      const errors = getValidator("RequiredField").validate(val)
        ?.concat(getValidator("MultipleDataCol").validate(val))

      this.getTransformCheckerCurTargetItem.errors!.values!.isError = errors.length > 0
      this.getTransformCheckerCurTargetItem.errors!.values!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setTransformCheckerUniqueFields(val: string) {
      this.getTransformCheckerCurTargetItem.fields = val
      const errors = getValidator("MultipleDataCol").validate(val).concat(getValidator("RequiredField").validate(val))
      this.getTransformCheckerCurTargetItem.errors!.fields!.isError = errors.length > 0
      this.getTransformCheckerCurTargetItem.errors!.fields!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setTransformCheckerAllowRangeColumn(val: string) {
      this.getTransformCheckerCurTargetItem.column = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCheckerCurTargetItem.errors!.column!.isError = errors.length > 0
      this.getTransformCheckerCurTargetItem.errors!.column!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setTransformCheckerAllowRangeRange(val: string) {
      this.getTransformCheckerCurTargetItem.range = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCheckerCurTargetItem.errors!.range!.isError = errors.length > 0
      this.getTransformCheckerCurTargetItem.errors!.range!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setTransformCheckerTimeVerifierColumn(val: string) {
      this.getTransformCheckerCurTargetItem.column = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCheckerCurTargetItem.errors!.column!.isError = errors.length > 0
      this.getTransformCheckerCurTargetItem.errors!.column!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setTransformCheckerTimeVerifierCompare(val: { name: string, index: number }) {
      this.setTransformCheckerTimeVerifierCompareListActiveIndex(val.index)
      this.getTransformCheckerCurTargetItem.compare = val.name
    },
    setTransformCheckerTimeVerifierCompareListActiveIndex(val: number) {
      this.getTransformCheckerCurTargetItem.compareListActiveIndex = val
    },
    setTransformCheckerTimeVerifierTime(val: string) {
      this.getTransformCheckerCurTargetItem.time = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCheckerCurTargetItem.errors!.time!.isError = errors.length > 0
      this.getTransformCheckerCurTargetItem.errors!.time!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setTransformCheckerTimeVerifierFormat(val: string) {
      this.getTransformCheckerCurTargetItem.format = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCheckerCurTargetItem.errors!.format!.isError = errors.length > 0
      this.getTransformCheckerCurTargetItem.errors!.format!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setTransformCheckerStringVerifierColumn(val: string) {
      this.getTransformCheckerCurTargetItem.column = val
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCheckerCurTargetItem.errors!.column!.isError = errors.length > 0
      this.getTransformCheckerCurTargetItem.errors!.column!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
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
      const errors = getValidator("RequiredField").validate(val)
      this.getTransformCheckerCurTargetItem.errors!.string!.isError = errors.length > 0
      this.getTransformCheckerCurTargetItem.errors!.string!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setTransformCheckerStringVerifierEnableRegularExpression(val: boolean) {
      this.getTransformCheckerCurTargetItem.enableRegularExpression = val
    },
    setSinkCheckerIoCountNumber(val: string) {
      this.getSinkCheckerCurTargetItem.number = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCheckerCurTargetItem.errors!.number!.isError = errors.length > 0
      this.getSinkCheckerCurTargetItem.errors!.number!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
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
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCheckerCurTargetItem.errors!.column!.isError = errors.length > 0
      this.getSinkCheckerCurTargetItem.errors!.column!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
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
      const errors = getValidator("CommonNumberOfCompareTarget").validate(val).concat(getValidator("RequiredField").validate(val))
      this.getSinkCheckerCurTargetItem.errors!.number!.isError = errors.length > 0
      this.getSinkCheckerCurTargetItem.errors!.number!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkCheckerAllowValuesColumns(val: string) {
      this.getSinkCheckerCurTargetItem.columns = val

      const errors = getValidator("RequiredField").validate(val)
        ?.concat(getValidator("MultipleDataCol").validate(val))

      this.getSinkCheckerCurTargetItem.errors!.columns!.isError = errors.length > 0
      this.getSinkCheckerCurTargetItem.errors!.columns!.errorRes = errors.map((v, i, _) => v.errorRes).join(", ")
    },
    setSinkCheckerAllowValuesValues(val: string) {
      this.getSinkCheckerCurTargetItem.values = val

      const errors = getValidator("RequiredField").validate(val)
        ?.concat(getValidator("MultipleDataCol").validate(val))

      this.getSinkCheckerCurTargetItem.errors!.values!.isError = errors.length > 0
      this.getSinkCheckerCurTargetItem.errors!.values!.errorRes = errors.map((v, i, _) => v.errorRes).join(", ")
    },
    setSinkCheckerDisallowValuesColumns(val: string) {
      this.getSinkCheckerCurTargetItem.columns = val

      const errors = getValidator("RequiredField").validate(val)
        ?.concat(getValidator("MultipleDataCol").validate(val))

      this.getSinkCheckerCurTargetItem.errors!.columns!.isError = errors.length > 0
      this.getSinkCheckerCurTargetItem.errors!.columns!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkCheckerDisallowValuesValues(val: string) {
      this.getSinkCheckerCurTargetItem.values = val

      const errors = getValidator("RequiredField").validate(val)
        ?.concat(getValidator("MultipleDataCol").validate(val))

      this.getSinkCheckerCurTargetItem.errors!.values!.isError = errors.length > 0
      this.getSinkCheckerCurTargetItem.errors!.values!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkCheckerUniqueFields(val: string) {
      this.getSinkCheckerCurTargetItem.fields = val
      const errors = getValidator("MultipleDataCol").validate(val).concat(getValidator("RequiredField").validate(val))
      this.getSinkCheckerCurTargetItem.errors!.fields!.isError = errors.length > 0
      this.getSinkCheckerCurTargetItem.errors!.fields!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkCheckerAllowRangeColumn(val: string) {
      this.getSinkCheckerCurTargetItem.column = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCheckerCurTargetItem.errors!.column!.isError = errors.length > 0
      this.getSinkCheckerCurTargetItem.errors!.column!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkCheckerAllowRangeRange(val: string) {
      this.getSinkCheckerCurTargetItem.range = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCheckerCurTargetItem.errors!.range!.isError = errors.length > 0
      this.getSinkCheckerCurTargetItem.errors!.range!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkCheckerTimeVerifierColumn(val: string) {
      this.getSinkCheckerCurTargetItem.column = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCheckerCurTargetItem.errors!.column!.isError = errors.length > 0
      this.getSinkCheckerCurTargetItem.errors!.column!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkCheckerTimeVerifierCompare(val: { name: string, index: number }) {
      this.setSinkCheckerTimeVerifierCompareListActiveIndex(val.index)
      this.getSinkCheckerCurTargetItem.compare = val.name
    },
    setSinkCheckerTimeVerifierCompareListActiveIndex(val: number) {
      this.getSinkCheckerCurTargetItem.compareListActiveIndex = val
    },
    setSinkCheckerTimeVerifierTime(val: string) {
      this.getSinkCheckerCurTargetItem.time = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCheckerCurTargetItem.errors!.time!.isError = errors.length > 0
      this.getSinkCheckerCurTargetItem.errors!.time!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkCheckerTimeVerifierFormat(val: string) {
      this.getSinkCheckerCurTargetItem.format = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCheckerCurTargetItem.errors!.format!.isError = errors.length > 0
      this.getSinkCheckerCurTargetItem.errors!.format!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkCheckerStringVerifierColumn(val: string) {
      this.getSinkCheckerCurTargetItem.column = val
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCheckerCurTargetItem.errors!.column!.isError = errors.length > 0
      this.getSinkCheckerCurTargetItem.errors!.column!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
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
      const errors = getValidator("RequiredField").validate(val)
      this.getSinkCheckerCurTargetItem.errors!.string!.isError = errors.length > 0
      this.getSinkCheckerCurTargetItem.errors!.string!.errorRes = errors.map((v, i, _) => v.errorRes).join("")
    },
    setSinkCheckerStringVerifierEnableRegularExpression(val: boolean) {
      this.getSinkCheckerCurTargetItem.enableRegularExpression = val
    },
    setPostworkName(val: string) {
      this.postworkView.postworkName = val
      const errors = getValidator("RequiredField").validate(val)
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
            id: `<${this.postworkView.postworkKind}> - ${this.postworkView.postworkName}`,
            kind: this.postworkView.postworkKind,
            name: this.postworkView.postworkName
          }

          const newTarget = JSON.parse(JSON.stringify(Object.assign({}, value, item)))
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
    setTransformCheckerErrors(target: CheckerItems) {
      const validateMap = {
        "IOCount": {
          setNumber: this.setTransformCheckerIoCountNumber
        },
        "Value Verifier": {
          setColumn: this.setTransformCheckerValueVerifierColumn,
          setNumber: this.setTransformCheckerValueVerifierNumber
        },
        "Allow Values": {
          setColumns: this.setTransformCheckerAllowValuesColumns,
          setValues: this.setTransformCheckerAllowValuesValues
        },
        "Disallow Values": {
          setColumns: this.setTransformCheckerDisallowValuesColumns,
          setValues: this.setTransformCheckerDisallowValuesValues
        },
        "Unique": {
          setFields: this.setTransformCheckerUniqueFields
        },
        "Allow Range": {
          setColumn: this.setTransformCheckerAllowRangeColumn,
          setRange: this.setTransformCheckerAllowRangeRange
        },
        "Time Verifier": {
          setColumn: this.setTransformCheckerTimeVerifierColumn,
          setTime: this.setTransformCheckerTimeVerifierTime,
          setFormat: this.setTransformCheckerTimeVerifierFormat
        },
        "String Verifier": {
          setColumn: this.setTransformCheckerStringVerifierColumn,
          setString: this.setTransformCheckerStringVerifierString
        }
      }

      this.setErrors(target, validateMap)
    },
    setSinkCheckerErrors(target: CheckerItems) {
      const validateMap = {
        "IOCount": {
          setNumber: this.setSinkCheckerIoCountNumber
        },
        "Value Verifier": {
          setColumn: this.setSinkCheckerValueVerifierColumn,
          setNumber: this.setSinkCheckerValueVerifierNumber
        },
        "Allow Values": {
          setColumns: this.setSinkCheckerAllowValuesColumns,
          setValues: this.setSinkCheckerAllowValuesValues
        },
        "Disallow Values": {
          setColumns: this.setSinkCheckerDisallowValuesColumns,
          setValues: this.setSinkCheckerDisallowValuesValues
        },
        "Unique": {
          setFields: this.setSinkCheckerUniqueFields
        },
        "Allow Range": {
          setColumn: this.setSinkCheckerAllowRangeColumn,
          setRange: this.setSinkCheckerAllowRangeRange
        },
        "Time Verifier": {
          setColumn: this.setSinkCheckerTimeVerifierColumn,
          setTime: this.setSinkCheckerTimeVerifierTime,
          setFormat: this.setSinkCheckerTimeVerifierFormat
        },
        "String Verifier": {
          setColumn: this.setSinkCheckerStringVerifierColumn,
          setString: this.setSinkCheckerStringVerifierString
        }
      }

      this.setErrors(target, validateMap)
    },
    setTransformErrors(target: TransformItems) {
      const validateMap = {
        "Complex Convert": {
          setField_name: this.setComplexConvertFieldName,
          setField_type: this.setComplexConvertFieldType,
          setSource_col: this.setComplexConvertSourceColumnName,
          setNew_col: this.setComplexConvertSourceNewColumnName
        },
        "Drop": {
          setColumns: this.setDropColumns
        },
        "Field Converter": {
          setFrom: this.setFieldConverterFrom,
          setTo: this.setFieldConverterTo
        },
        "Filter": {
          setField: this.setFilterField,
          setValue: this.setFilterValue
        },
        "Group": {
          setKey: this.setGroupKey,
          setAggregateFields: this.setGroupAggregateFields
        },
        "Key Generator": {
          setKeyFields: this.setKeyGeneratorKeyFields,
          setKeyName: this.setKeyGeneratorKeyName
        },
        "Query Executor": {
          setSourceViewName: this.setQueryExecutorSourceViewName,
          setTempViewsItem1Name: this.setQueryExecutorTempViewTableOne,
          setTempViewsItem1Query: this.setQueryExecutorTempViewQueryOne,
          setTempViewsItem2Name: this.setQueryExecutorTempViewTableTwo,
          setTempViewsItem2Query: this.setQueryExecutorTempViewQueryTwo,
          setQuery: this.setQueryExecutorQuery
        },
        "Time Formatter": {
          setField: this.setTimeFormatterField,
          setFormat: this.setTimeFormatterFormat,
          setOutputName: this.setTimeFormatterOutputName
        },
        "Trimer": {
          setField: this.setTrimerField
        },
        "CathayZoo Expression": {
          setColName: this.setExpressionTransformerColName,
          setOperation: this.setExpressionTransformerOperation
        },
      }

      this.setErrors(target, validateMap)
    },
    setSinkErrors(target: SinkItems) {
      const validateMap = {
        "Hive": {
          setDatabase: this.setSinkHiveDatabaseName,
          setTable: this.setSinkHiveTableName
        },
        "CSV": {
          setPath: this.setSinkCsvPath,
          setPartitionSize: this.setSinkCsvPartitionSize
        },
        "MongoDB": {
          setPath: this.setSinkMongoDbPath,
          setPrimaryKey: this.setSinkMongoDbPrimaryKey
        },
        "MySQL": {
          setUri: this.setSinkMySqlUri,
          setDatabase: this.setSinkMySqlDatabaseName,
          setTable: this.setSinkMySqlTable,
          setUser: this.setSinkMySqlUser,
          setPassword: this.setSinkMySqlPassword
        },
        "Oracle": {
          setUri: this.setSinkOracleUri,
          setDatabase: this.setSinkOracleDatabaseName,
          setTable: this.setSinkOracleTable,
          setUser: this.setSinkOracleUser,
          setPassword: this.setSinkOraclePassword
        },
        "Cathay Zoo - SFTP": {
          setHost: this.setSinkSftpHost,
          setPortNumber: this.setSinkSftpPortNumber,
          setPath: this.setSinkSftpPath,
          setUsername: this.setSinkSftpUsername,
          setPassword: this.setSinkSftpPassword
        },
        "Cathay Zoo - Teradata": {
          setUri: this.setSinkTeradataUri,
          setDatabase: this.setSinkTeradataDatabaseName,
          setTable: this.setSinkTeradataTable,
          setUser: this.setSinkTeradataUser,
          setPassword: this.setSinkTeradataPassword
        },
        "Remote Hive": {
          setUri: this.setSinkRemoteHiveUri,
          setDatabase: this.setSinkRemoteHiveDatabase,
          setTable: this.setSinkRemoteHiveTable,
          setUsername: this.setSinkRemoteHiveAuthenticationUsername,
          setPassword: this.setSinkRemoteHiveAuthenticationPassword,
          setPrincipal: this.setSinkRemoteHiveAuthenticationPrincipal,
          "setFs.path": this.setSinkRemoteHivePath,
          setPartitionBy: this.setSinkRemoteHivePartitionBy,
          setPartitionSize: this.setSinkRemoteHivePartitionSize
        }
      }

      this.setErrors(target, validateMap)
    },
    setErrors(
      target: TransformItems | SinkItems | CheckerItems,
      validateMap: { [kind: string]: { [actionName: string]: Function } }
    ) {
      for (const [kind, actions] of Object.entries(validateMap)) {
        if (kind === target?.kind) {
          for (const [actionName, action] of Object.entries(actions)) {
            for (const [key, val] of Object.entries(target)) {
              const handleActionName = (val: string) =>
                val.charAt("set".length).toLowerCase().concat(val.slice("set".length + 1))

              if (key === handleActionName(actionName)) action(val as string)

              /** 處理Transform ComplexConvert中source_cols物件下key的初始error狀態 **/
              if (key === "source_cols") {
                for (const v of Object.values(val)) {
                  for (const [tk, tv] of Object.entries(v as object)) {
                    if (tk === handleActionName(actionName)) {
                      action(tv as string)
                    }
                  }
                }
              }

              /** 處理Transform QueryExecutor中tempViews物件下key的初始error狀態 **/
              if (key === "tempViews") {
                if (actionName === "setTempViewsItem1Name") {
                  action(val[0].name)
                }

                if (actionName === "setTempViewsItem1Query") {
                  action(val[0].query)
                }

                if (actionName === "setTempViewsItem2Name") {
                  action(val[1].name)
                }

                if (actionName === "setTempViewsItem2Query") {
                  action(val[1].query)
                }
              }

              /** 處理Sink RemoteHive中hive.jdbc物件下key的初始error狀態 **/
              if (key === "hive.jdbc") {
                for (const [k, v] of Object.entries(val)) {
                  if (k === handleActionName(actionName)) {
                    action(v)
                  }

                  if (k === "authentication") {
                    for (const [authKey, authVal] of Object.entries(v as any)) {
                      if (this.getSinkCurTargetItem.authenticationMode === authKey) {
                        for (const [k, v] of Object.entries(authVal as any)) {
                          if (k === handleActionName(actionName)) {
                            action(v)
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    async generateCode() {
      // colllect all data
      try {
        const params = {
          source: this.getSourceResult,
          transform: {
            flow: this.getTransformResult,
            preStart: {
              checkStatements: this.getTransformCheckerResult
            }
          },
          sink: {
            destinations: this.getSinkResult,
            preStart: {
              checkStatements: this.getSinkCheckerResult
            }
          },
          postWork: this.getPostworkResult,
          uiProjectName: this.startView.projectName
        }

        const payload = {
          product: {
            name: "mole",
            version: "1"
          },
          action: "code generation",
          params: params
        }

        const res = await axios.post("v1/mole/code_snippet", payload)

        if (res.data.result === "ok") {
          this.sourceCode = res.data.code
          this.sourceCodeId = res.data.snippet_id
          this.isGenerateCodeSuccess = true
        } else throw new Error(res.data.reason)
      } catch(e) {
        if(e instanceof InvalidHdfsSchemaDefError){
          this.generateCodeFailRes.title = "設定錯誤";
          this.generateCodeFailRes.content = "Schema 欄位定義不符合 JSON 格式";
        }else{
          this.generateCodeFailRes.title = "設定錯誤"
          this.generateCodeFailRes.content = "我們檢查到有些欄位似乎不合理，請檢查看看"
        }
        this.isGenerateCodeSuccess = false
        console.log("error", e)
      }
    },
    async getDownloadFile(id: string) {
      try {
        const res = await axios.get(`v1/mole/code_snippet/download/${id}`, {
          responseType: "blob"
        })

        if (res.data.result !== "failed") {
          let url = window.URL.createObjectURL(new Blob([res.data]))
          let link = document.createElement("a")
          link.style.display = "none"
          link.href = url
          link.setAttribute("download", `${id}`)

          document.body.appendChild(link)
          link.click()
        } else throw new Error(res.data.reason)
      } catch(e) {
        console.log("error", e)
      }
    },
    async uploadUserFile(files: any): Promise<boolean> {
      try {
        console.log(`try to upload ${files}`)
        const res = await axios.post("v1/mole/code_snippet/upload", files, {
          timeout: 120 * 1000,
          headers: { 'Content-Type': 'multipart/form-data' }
        })

        if (res.data.result === 'ok') {
          console.log("OK, upload completed")
          const params = JSON.parse(res.data.params).mole
          this.setUploadAllViewData(params)
          return true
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
    async refreshUserDocs():Promise<boolean>{
      const authStore = useAuthStore()
      if(authStore.hasUserDocFeature){
        try{
          await authStore.loadUserDoc();
          this.setUserDocs(authStore.displayDocs)
        }catch(err){
          this.setUserDocs([])
          return Promise.reject("unable to load user docs")
        }

      }else{
        this.setUserDocs([])
      }
      return Promise.resolve(true)

    },
    setUserDocs(collection: Array<any>) {
      this.lister.listManager.filterItems = this.lister.listManager.items = collection;
    },
    setSourceViewHiveJdbcAuthenticationErrorState() {
      const { simple, kerberos } = this.sourceView.hiveJdbc.authentication
      const { simple: simpleError, kerberos: kerberosError } = this.sourceView.hiveJdbc.errors.authentication

      if (this.sourceView.hiveJdbc.authenticationMode === "simple") {
        this.setHiveJdbcAuthenticationUsername(simple.username)
        this.setHiveJdbcAuthenticationPassword(simple.password)
      } else {
        simpleError.username.isError = false
        simpleError.password.isError = false
      }

      if (this.sourceView.hiveJdbc.authenticationMode === "kerberos") {
        this.setHiveJdbcAuthenticationPrincipal(kerberos.principal)
      } else {
        kerberosError.principal.isError = false
      }
    },
    setSourceViewData() {
      this.setHdfsPath(this.sourceView.hdfs.path)
      this.setHiveQuery(this.sourceView.hive.query)
      this.setMongoDbPath(this.sourceView.mongoDb.path)
      this.setJdbcDatabase(this.sourceView.jdbc.database)
      this.setJdbcUri(this.sourceView.jdbc.uri)
      this.setJdbcUser(this.sourceView.jdbc.user)
      this.setJdbcPassword(this.sourceView.jdbc.password)
      this.setJdbcQuery(this.sourceView.jdbc.query)
      this.setJdbcColumnName(this.sourceView.jdbc.partitionBy.columnName)
      this.setJdbcPartitionNumber(this.sourceView.jdbc.partitionBy.partitionNum)
      this.setJdbcWhereClause(this.sourceView.jdbc.partitionBy.whereClause)
      this.setSftpHost(this.sourceView.sftp.host)
      this.setSftpPort(this.sourceView.sftp.port)
      this.setSftpUsername(this.sourceView.sftp.username)
      this.setSftpPassword(this.sourceView.sftp.password)
      this.setSftpSourcePath(this.sourceView.sftp.sourcePath)
      this.setHiveJdbcUri(this.sourceView.hiveJdbc.uri)
      this.setHiveJdbcDatabase(this.sourceView.hiveJdbc.database)
      this.setSourceViewHiveJdbcAuthenticationErrorState()
      this.setHiveJdbcQuery(this.sourceView.hiveJdbc.query)
      this.setHiveJdbcColumnName(this.sourceView.hiveJdbc.partitionBy.columnName)
      this.setHiveJdbcPartitionNumber(this.sourceView.hiveJdbc.partitionBy.partitionNum)
      this.setHiveJdbcWhereClause(this.sourceView.hiveJdbc.partitionBy.whereClause)
      this.setS3Path(this.sourceView.s3.path)
    },
    setUploadSourceData(uploadItem: SourceItems) {
      let target: any = {} as SourceItems

      const getSourceTypeNameAry = this.sourceView.sourceList.map(item => {
        const strAry = item.name.toUpperCase().split(" ")
        let newName = ""
        if (strAry.length > 1) {
          newName = strAry[0].concat(strAry[1])
        } else newName = strAry[0]

        return newName
      })

      const { type } = uploadItem as any
      const targetType = type.split("_")[0]
      let sourceListTargetIndex: number = 0

      const hasJdbcType = (target: string) => ["MYSQL", "ORACLE", "TERADATA", "SQLSERVER"].includes(target)
      const assignPartitionVal = (
        target: SourceJdbc | SourceHiveJdbc,
        uploadItem: any
      ) => {
        const {
          columnName,
          partitionNum,
          whereClause,
          allowColNull
        } = uploadItem.partitionBy

        target.partitionBy.columnName = columnName
        target.partitionBy.partitionNum = partitionNum
        target.partitionBy.whereClause = whereClause
        target.partitionBy.allowColNull = allowColNull
      }

      if (hasJdbcType(targetType)) {
        sourceListTargetIndex = getSourceTypeNameAry.findIndex(item => item === "JDBC")
        target = this.sourceView["jdbc"]

        if (uploadItem.partitionBy) {
          this.setJdbcPartitionBy(true)
          assignPartitionVal(target, uploadItem)
        } else {
          this.setJdbcPartitionBy(false)
        }

        const databaseDropdownIndex = this.databaseList.findIndex(
          listItem =>
            listItem.name.split(" ").join("").toUpperCase() === uploadItem.type?.split("_")[0]
        )
        this.setJdbcDatabaseListActiveIndex(databaseDropdownIndex)
      } else {
        for (const [key, val] of Object.entries(this.sourceView)) {
          const { type } = val as SourceItems
          if (type === uploadItem.type) target = this.sourceView[key as keyof SourceView]
        }

        sourceListTargetIndex = getSourceTypeNameAry.findIndex(item => item === targetType)
      }

      for (const [key, val] of Object.entries(target.errors as object)) {
        val.isError = false

        if (hasJdbcType(targetType) || targetType === "HIVEJDBC") {
          /** 處理JDBC and HiveJDBC的partitionBy下屬性columnName的isError狀態 **/
          if (key === "partitionBy") {
            target.errors.partitionBy.columnName.isError = false
          }

          if (!uploadItem.partitionBy) {
            target.errors.partitionBy.columnName.isError = true
          }
        }

        if (targetType === "HIVEJDBC") {
          /** 處理HiveJDBC的authentication下被選中mode中屬性的isError狀態 **/
          if (key === "authentication") {
            for (const [authType, value] of Object.entries(val as object)) {
              const { mode } = uploadItem.authentication as any
  
              if (mode === authType) {
                for (const ev of Object.values(value as object)) {
                  ev.isError = false
                }
              }
            }
          }
        }
      }

      if (targetType === "HDFS") {
        const formatDropdownIndex = this.formatList.findIndex(listItem => listItem.name === uploadItem.format)
        this.setHdfsFormatListActiveIndex(formatDropdownIndex)

        const modeDropdownIndex = this.modeList.findIndex(listItem => listItem.name === uploadItem.mode)
        this.setHdfsModeListActiveIndex(modeDropdownIndex)
        // 特別處理 schema 的 user 輸入值得轉換，因為輸出的 schema 是 HOCON 格式的物件表達，
        // 我們在 upload 時，必須要轉成合法的 JSON 字串
        // https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/272
        this.setHdfsSchema( JSON.stringify( uploadItem.schema ) );
      }

      if (targetType === "SFTP" || targetType === "S3") {
        const formatDropdownIndex = this.sinkSftpFormatList.findIndex(listItem => listItem.name === uploadItem.format)

        switch(targetType) {
          case "SFTP":
            this.setSftpFormatListActiveIndex(formatDropdownIndex)
            break
          case "S3":
            this.setS3FormatListActiveIndex(formatDropdownIndex)
            break
        }
      }

      if (targetType === "HIVEJDBC") {
        const { mode } = uploadItem.authentication as any
        target.authenticationMode = mode

        if (mode === "simple") {
          const { username, password } = uploadItem.authentication as any
          target.authentication.simple.username = username
          target.authentication.simple.password = password
        }

        if (mode === "kerberos") {
          const { principal } = uploadItem.authentication as any
          target.authentication.kerberos.principal = principal
        }

        if (uploadItem.partitionBy) {
          this.setHiveJdbcPartitionBy(true)
          assignPartitionVal(target, uploadItem)
        } else {
          this.setHiveJdbcPartitionBy(false)
        }
      }

      for (const [k, v] of Object.entries(uploadItem)) {
        if (k !== "authentication" 
          && k !== "partitionBy" 
          && k != 'schema' /* https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/272 */) {
          target[k] = v
        }
      }

      this.setSourceListActiveTypeIndex(sourceListTargetIndex)
      this.sourceView.curSourceListType = this.sourceView.sourceList[sourceListTargetIndex].name
    },
    assignUploadItemCount(
      types: Array<TransformProgramType | SinkProgramType | CheckerProgramType | PostworkProgramType>,
      item: { [key: string]: string },
      itemType: string,
      count: number
    ) {
      const getMappingTarget = (val: string) => types.find((typeOb: any) => typeOb.actionId === val)
      const target = getMappingTarget(itemType)

      Object.assign(item, { "id": `<${target?.name}> - Item${count}` })
    },
    setUploadTransformItemCount(item: { [key: string]: string }, count: number) {
      this.assignUploadItemCount(this.transformView.transformProgramTypes, item, item.action, count)
    },
    setUploadSinkItemCount(item: { [key: string]: string }, count: number) {
      this.assignUploadItemCount(this.sinkView.sinkProgramTypes, item, item.type, count)
    },
    setUploadCheckerItemCount(item: { [key: string]: string }, count: number) {
      this.assignUploadItemCount(this.checkerViewCommon.checkerProgramTypes, item, item.type, count)
    },
    setUploadPostworkItemCount(item: { [key: string]: string }, count: number) {
      this.assignUploadItemCount(this.postworkView.postworkProgramTypes, item, item.type, count)
    },
    mergeBackendResInDefaultTypeOb(
      typeName: string,
      defaults: DefaultMaps,
      item: any
    ): DefaultMaps {
      for (const [k, v] of Object.entries(defaults as object)) {
        if (k === typeName) {
          const copyDefaultTarget = JSON.parse(JSON.stringify(v))
          item.errors = copyDefaultTarget.errors
          item = { ...copyDefaultTarget, ...item }
        }
      }

      return item
    },
    setUploadTransformData(items: Array<TransformItems>) {
      if (items.length === 0) 
        return items

      let complexConvertItemCount = 0
      let dropItemCount = 0
      let fieldConverterItemCount = 0
      let filterItemCount = 0
      let groupItemCount = 0
      let keyGeneratorItemCount = 0
      let queryExecutorItemCount = 0
      let timeFormatterItemCount = 0
      let trimerItemCount = 0
      let cathayZooExpressionItemCount = 0

      items.forEach((item: any) => {
        /** 將api response合併進前端default type物件 **/
        const getTypeName = this.transformView.transformProgramTypes.find(type => type.actionId === item.action)?.name
        item = this.mergeBackendResInDefaultTypeOb(getTypeName as string, this.transformView.transformObjectDefaults, item)

        type ActionId = TransformProgramType["actionId"]

        for (const [key, val] of Object.entries(item as TransformItems)) {
          if (key === "action") {
            let action:ActionId = val as ActionId
            if (action === "Complex") {
              /** 解構Complex Convert下convert中屬性 **/
              const { drop_source, field_name, field_type, source_cols } = item.convert[0]
              item.drop_source = drop_source
              item.field_name = field_name
              item.field_type = field_type
              item.source_cols = source_cols
              delete item.convert

              const fieldTypeDropdownIndex = this.fieldList.findIndex(listItem => listItem.name === item.field_type)
              Object.assign(item, { "fieldListActiveIndex": fieldTypeDropdownIndex })
            }

            if (action === "Filtering") {
              let operationDropdownIndex: number = 0

              if (item.operator === "==" || item.operator === "!=") {
                const filterList = this.transformOperatorList.filter(item => item.name === "==" || item.name === "!=")
                operationDropdownIndex = filterList.findIndex(listItem => listItem.name === item.operator)
              } else {
                operationDropdownIndex = this.transformOperatorList.findIndex(listItem => listItem.name === item.operator)
              }

              Object.assign(item, { "operatorListActiveIndex": operationDropdownIndex })
            }

            if (action === "GroupBy") {
              const aggregateDropdownIndex = this.aggregateList.findIndex(listItem => listItem.name === item.aggregate)
              Object.assign(item, { "aggregateListActiveIndex": aggregateDropdownIndex })
            }

            if (action === "Triming") {
              const operatorListActiveIndex = this.stringCutTypeList.findIndex(listItem => listItem.name === item.operator)
              Object.assign(item, { "operatorListActiveIndex": operatorListActiveIndex })
            }

            /** 處理Expression Transformer下的colExprs中的值 **/
            if (action === "EXPR_TRANSFORM_Plugin") {
              const { col, expr } = item.colExprs[0]
              item.colName = col
              item.operation = expr

              delete item.colExprs
            }

            /** 轉換KeyGenerating下的keyFields資料型態 **/
            if (action === "KeyGenerating") {
              item.keyFields = item.keyFields.pop()
            }
          }
        }

        switch(item.action as ActionId) {
          case "Complex":
            this.setUploadTransformItemCount(item, ++complexConvertItemCount)
            break
          case "Drop":
            this.setUploadTransformItemCount(item, ++dropItemCount)
            break
          case "Rename":
            this.setUploadTransformItemCount(item, ++fieldConverterItemCount)
            break
          case "Filtering":
            this.setUploadTransformItemCount(item, ++filterItemCount)
            break
          case "GroupBy":
            this.setUploadTransformItemCount(item, ++groupItemCount)
            break
          case "KeyGenerating":
            this.setUploadTransformItemCount(item, ++keyGeneratorItemCount)
            break
          case "Query":
            this.setUploadTransformItemCount(item, ++queryExecutorItemCount)
            break
          case "Time":
            this.setUploadTransformItemCount(item, ++timeFormatterItemCount)
            break
          case "Triming":
            this.setUploadTransformItemCount(item, ++trimerItemCount)
            break
          case "EXPR_TRANSFORM_Plugin":
            this.setUploadTransformItemCount(item, ++cathayZooExpressionItemCount)
            break
        }

        this.transformView.itemManager.addItemAt(item)
        // console.log("transform items", this.transformView.itemManager.items)
      })
    },
    setUploadSinkData(items: Array<SinkItems>) {
      if (items.length === 0)
        return items

      let hiveItemCount = 0
      let csvItemCount = 0
      let mongoDbItemCount = 0
      let mySqlItemCount = 0
      let oracleItemCount = 0
      let sftpItemCount = 0
      let teradataItemCount = 0
      let remoteHiveItemCount = 0

      items.forEach((item: any) => {
        /** 將api response合併進前端default type物件 **/
        const getTypeName = this.sinkView.sinkProgramTypes.find(type => type.actionId === item.type)?.name
        item = this.mergeBackendResInDefaultTypeOb(getTypeName as string, this.sinkView.sinkObjectDefaults, item)

        const operationDropdownIndex = this.sinkOperatorList.findIndex(listItem => listItem.name === item.operation)
        Object.assign(item, { "operatorListActiveIndex": operationDropdownIndex })

        if (item.type === "SFTP_SINK_Plugin" || item.type === "REMOTEHIVE_SINK_Plugin") {
          const formatDropdownIndex = this.sinkSftpFormatList.findIndex(listItem => listItem.name === item.format)
          Object.assign(item, { "formatListActiveIndex": formatDropdownIndex })
        }

        /** 將合併後Remote Hive下authentication的欄位格式轉換為前端view所需的格式(simple or kerberos) **/
        if (item.type === "REMOTEHIVE_SINK_Plugin") {
          const newAuth = {
            simple: {
              username: "",
              password: ""
            },
            kerberos: {
              principal: ""
            }
          }

          if (item["hive.jdbc"].authentication.mode === "simple") {
            const { username, password } = item["hive.jdbc"].authentication
            newAuth.simple.username = username
            newAuth.simple.password = password
            item["hive.jdbc"].authentication = newAuth
            item.authenticationMode = "simple"
          } else if (item["hive.jdbc"].authentication.mode === "kerberos") {
            newAuth.kerberos.principal = item["hive.jdbc"].authentication.principal
            item["hive.jdbc"].authentication = newAuth
            item.authenticationMode = "kerberos"
          }
        }

        type ActionId = SinkProgramType["actionId"]

        switch(item.type as ActionId) {
          case "HIVE":
            this.setUploadSinkItemCount(item, ++hiveItemCount)
            break
          case "CSV":
            this.setUploadSinkItemCount(item, ++csvItemCount)
            break
          case "MONGODB_SINK_Plugin":
            this.setUploadSinkItemCount(item, ++mongoDbItemCount)
            break
          case "MYSQL_SINK_Plugin":
            this.setUploadSinkItemCount(item, ++mySqlItemCount)
            break
          case "ORACLE_SINK_Plugin":
            this.setUploadSinkItemCount(item, ++oracleItemCount)
            break
          case "SFTP_SINK_Plugin":
            this.setUploadSinkItemCount(item, ++sftpItemCount)
            break
          case "TERADATA_SINK_Plugin":
            this.setUploadSinkItemCount(item, ++teradataItemCount)
            break
          case "REMOTEHIVE_SINK_Plugin":
            this.setUploadSinkItemCount(item, ++remoteHiveItemCount)
          default:
            break
        }

        this.sinkView.itemManager.addItemAt(item)
        // console.log("sink items", this.sinkView.itemManager.items)
      })
    },
    setCheckerCompareDropdownIndex(target: CheckerItems, index: number) {
      Object.assign(target, { "compareListActiveIndex": index })
    },
    setUploadTransformCheckerData(items: Array<CheckerItems>) {
      console.log("transform checker items", items)
      if (items.length === 0) return items

      let ioItemCount = 0
      let valueVerifierItemCount = 0
      let allowValuesItemCount = 0
      let disallowValuesItemCount = 0
      let uniqueItemCount = 0
      let allowRangeItemCount = 0
      let timeVerifierItemCount = 0
      let stringVerifierItemCount = 0

      items.forEach((item: any) => {
        /** 將api response合併進前端default type物件 **/
        const getTypeName = this.checkerViewCommon.checkerProgramTypes.find(type => type.actionId === item.type)?.name
        item = this.mergeBackendResInDefaultTypeOb(getTypeName as string, this.checkerViewCommon.checkerObjectDefaults, item)

        const ioCountCompareDropdownIndex = this.checkerIoCountCompareList.findIndex(listItem => listItem.name === item.compare)
        const commonCompareDropdownIndex = this.checkerCommonCompareList.findIndex(listItem => listItem.name === item.compare)
        const stringVerifierDropdownIndex = this.checkerStringVerifierCompareList.findIndex(listItem => listItem.name === item.compare)

        type ActionId = CheckerProgramType["actionId"]

        for (const [key, val] of Object.entries(item as CheckerItems)) {
          if (key === "type") {
            let type: ActionId = val as ActionId
            if (type === "IOCount") this.setCheckerCompareDropdownIndex(item, ioCountCompareDropdownIndex)
            if (type === "ValueVerifier") this.setCheckerCompareDropdownIndex(item, commonCompareDropdownIndex)
            if (type === "TimeVerifier") this.setCheckerCompareDropdownIndex(item, commonCompareDropdownIndex)
            if (type === "String Verifier") this.setCheckerCompareDropdownIndex(item, stringVerifierDropdownIndex)

            /** 處理upload checker type Allow Values裡的字串(columns、values) **/  
            if (type === "AllowValues" || type === "DisallowValues") {
              item.columns = item.columns.join()
              item.values = item.values.join()
            }

            /** 處理upload checker type Unique裡的字串(fields) **/  
            if (type === "Unique") {
              item.fields = item.fields.join()
            }
          }
        }

        switch(item.type as ActionId) {
          case "IOCount":
            this.setUploadCheckerItemCount(item, ++ioItemCount)
            break
          case "ValueVerifier":
            this.setUploadCheckerItemCount(item, ++valueVerifierItemCount)
            break
          case "AllowValues":
            this.setUploadCheckerItemCount(item, ++allowValuesItemCount)
            break
          case "DisallowValues":
            this.setUploadCheckerItemCount(item, ++disallowValuesItemCount)
            break
          case "Unique":
            this.setUploadCheckerItemCount(item, ++uniqueItemCount)
            break
          case "AllowRange":
            this.setUploadCheckerItemCount(item, ++allowRangeItemCount)
            break
          case "TimeVerifier":
            this.setUploadCheckerItemCount(item, ++timeVerifierItemCount)
            break
          case "String Verifier":
            this.setUploadCheckerItemCount(item, ++stringVerifierItemCount)
            break
          default:
            break
        }

        this.transformCheckerView.itemManager.addItemAt(item)
        // console.log("transformChecker items", this.transformCheckerView.itemManager.items)
      })
    },
    setUploadSinkCheckerData(items: Array<CheckerItems>) {
      if (items.length === 0) return items

      let ioItemCount = 0
      let valueVerifierItemCount = 0
      let allowValuesItemCount = 0
      let disallowValuesItemCount = 0
      let uniqueItemCount = 0
      let allowRangeItemCount = 0
      let timeVerifierItemCount = 0
      let stringVerifierItemCount = 0

      items.forEach((item: any) => {
        /** 將api response合併進前端default type物件 **/
        const getTypeName = this.checkerViewCommon.checkerProgramTypes.find(type => type.actionId === item.type)?.name
        item = this.mergeBackendResInDefaultTypeOb(getTypeName as string, this.checkerViewCommon.checkerObjectDefaults, item)

        const ioCountCompareDropdownIndex = this.checkerIoCountCompareList.findIndex(listItem => listItem.name === item.compare)
        const commonCompareDropdownIndex = this.checkerCommonCompareList.findIndex(listItem => listItem.name === item.compare)
        const stringVerifierDropdownIndex = this.checkerStringVerifierCompareList.findIndex(listItem => listItem.name === item.compare)

        type ActionId = CheckerProgramType["actionId"]

        for (const [key, val] of Object.entries(item as CheckerItems)) {
          if (key === "type") {
            let type: ActionId = val as ActionId
            if (type === "IOCount") this.setCheckerCompareDropdownIndex(item, ioCountCompareDropdownIndex)
            if (type === "ValueVerifier") this.setCheckerCompareDropdownIndex(item, commonCompareDropdownIndex)
            if (type === "TimeVerifier") this.setCheckerCompareDropdownIndex(item, commonCompareDropdownIndex)
            if (type === "String Verifier") this.setCheckerCompareDropdownIndex(item, stringVerifierDropdownIndex)

            /** 處理upload checker type Allow Values裡的字串(columns、values) **/  
            if (type === "AllowValues" || type === "DisallowValues") {
              item.columns = item.columns.join()
              item.values = item.values.join()
            }

            /** 處理upload checker type Unique裡的字串(fields) **/  
            if (type === "Unique") {
              item.fields = item.fields.join()
            }
          }
        }

        switch(item.type as ActionId) {
          case "IOCount":
            this.setUploadCheckerItemCount(item, ++ioItemCount)
            break
          case "ValueVerifier":
            this.setUploadCheckerItemCount(item, ++valueVerifierItemCount)
            break
          case "AllowValues":
            this.setUploadCheckerItemCount(item, ++allowValuesItemCount)
            break
          case "DisallowValues":
            this.setUploadCheckerItemCount(item, ++disallowValuesItemCount)
            break
          case "Unique":
            this.setUploadCheckerItemCount(item, ++uniqueItemCount)
            break
          case "AllowRange":
            this.setUploadCheckerItemCount(item, ++allowRangeItemCount)
            break
          case "TimeVerifier":
            this.setUploadCheckerItemCount(item, ++timeVerifierItemCount)
            break
          case "String Verifier":
            this.setUploadCheckerItemCount(item, ++stringVerifierItemCount)
            break
          default:
            break
        }

        this.sinkCheckerView.itemManager.addItemAt(item)
        // console.log("sinkChecker items", this.sinkCheckerView.itemManager.items)
      })
    },
    setUploadPostworkData(items: Array<PostworkItems>) {
      if (items.length === 0)
        return items

      let logPrinterItemCount = 0

      items.forEach((item: any) => {
        item.kind = this.postworkView.postworkProgramTypes.find(type => type.actionId === item.type)?.name
        logPrinterItemCount += 1
        this.setUploadPostworkItemCount(item, logPrinterItemCount)

        this.postworkView.itemManager.addItemAt(item)
        // console.log("postworkView items", this.postworkView.itemManager.items)
      })
    },
    resetAllItemManagerItems() {
      this.transformView.itemManager.removeAllItem()
      this.sinkView.itemManager.removeAllItem()
      this.transformCheckerView.itemManager.removeAllItem()
      this.sinkCheckerView.itemManager.removeAllItem()
      this.postworkView.itemManager.removeAllItem()
    },
    setUploadAllViewData(kv: { [k: string]: any }): void {
      // console.log("params", kv)
      this.resetAllItemManagerItems()

      const { source, transform, sink, postWork, uiProjectName } = kv
      this.setProjectName(uiProjectName)
      this.setUploadSourceData(source)
      this.setUploadTransformData(transform.flow)
      this.setUploadTransformCheckerData(transform.preStart.checkStatements)
      this.setUploadSinkData(sink.destinations)
      this.setUploadSinkCheckerData(sink.preStart.checkStatements)
      this.setUploadPostworkData(postWork)
    },
    displayNotification(
      show: boolean,
      type: "normal" | "alert" = "normal",
      message: string = "",
      isAutoClose: boolean = false,
      timeoutInMilliseconds: number = 10000, 
    ) {
      if (this.isNotificationVisible === show)
        return
      
      if (!show && !isNaN(_notificationCloseTimeoutId)) {
        window.clearTimeout(_notificationCloseTimeoutId)
      }

      if (!isAutoClose && isNaN(_notificationCloseTimeoutId)) {
        window.clearTimeout(_notificationCloseTimeoutId)
      }

      this.isNotificationVisible = show
      this.notificationMessage = message
      this.notificationType = type

      if (isAutoClose && show) {
        _notificationCloseTimeoutId = window.setTimeout(() => {
          this.isNotificationVisible = false
        }, timeoutInMilliseconds)
      }
    },
    /**
     * 重設 Ui Tab 狀態與正在使用的 view. 
     */
    resetAndNavigateToHome():void {
      while(this.canBackward){
        this.tabBackwardTriggered()
      }
    }
  },
  getters: {
    // lister
    listerItems(): Array<TableItem> {
      return this.lister.listManager.items as Array<TableItem>
    },
    listerfilterItems(): Array<TableItem> {
      return this.lister.listManager.filterItems as Array<TableItem>
    },
    // transform
    hasSelectedTransformProgramItem(): boolean {
      return this.getTransformCurProgramList.length > 0 && this.transformView.curActiveProgramItemIdx !== -1
    },
    getTransformCurTypeComName(): string {
      if (this.getTransformCurProgramList.length < 1)
        return ""

      const target = this.transformView.transformProgramTypes.find(
        item =>
          item.actionId === this.getTransformCurTargetItem?.action
      )
      const comName = target?.name as string
      const isHasSpace = /\s/gi.test(comName)

      return isHasSpace ? comName.split(" ").join("") : comName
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

      const target = this.sinkView.sinkProgramTypes.find(
        item =>
          item.actionId === this.getSinkCurTargetItem?.type
      )
      const comName = target?.name as string
      const isHasSpace = /\s/gi.test(comName)

      return isHasSpace ? comName.split(" ").join("") : comName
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

      const comName = this.getTransformCheckerCurTargetItem?.type
      const isHasSpace = /\s/gi.test(comName)

      return isHasSpace ? comName.split(" ").join("") : comName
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

      const comName = this.getSinkCheckerCurTargetItem?.type
      const isHasSpace = /\s/gi.test(comName)

      return isHasSpace ? comName.split(" ").join("") : comName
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
    },
    // get export and api result
    getSourceResultItems(state): Array<SourceItems> {
      const copyHiveJdbc = JSON.parse(JSON.stringify(state.sourceView.hiveJdbc))
      copyHiveJdbc.authentication = {
        mode: state.sourceView.hiveJdbc.authenticationMode,
        ...copyHiveJdbc.authentication[state.sourceView.hiveJdbc.authenticationMode]
      }

      const sourceResult: Array<SourceItems> = JSON.parse(JSON.stringify([
        { name: "Hive", result: state.sourceView.hive },
        { name: "Hive JDBC Source", result: copyHiveJdbc },
        { name: "SFTP", result: state.sourceView.sftp },
        { name: "JDBC", result: state.sourceView.jdbc },
        { name: "MongoDB", result: state.sourceView.mongoDb },
        { name: "HDFS", result: state.sourceView.hdfs },
        { name: "S3", result: state.sourceView.s3 }
      ]))
      
      const hasSourceExcludeKeys = (val: string) => [
        "formatListActiveIndex",
        "modeListActiveIndex",
        "databaseListActiveIndex",
        "authenticationMode",
        "isPartitionEnabled"
      ].includes(val)

      sourceResult.forEach((item: any) => {
        /** 當Source HiveJDBC底下partitionBy為false則不將partitionBy物件加入API中 **/
        if (item.name === "Hive JDBC Source" || item.name === "JDBC") {
          if (!item.result.isPartitionEnabled) {
            delete item.result.partitionBy
          } 
        }

        for (const key of Object.keys(item.result)) {
          if (hasSourceExcludeKeys(key)) delete item.result[key]
        }
      })

      return sourceResult
    },
    getSourceJdbcDatabaseTypes(): Array<String> {
      return [
        "MYSQL_SOURCE_Plugin",
        "ORACLE_SOURCE_Plugin",
        "TERADATA_SOURCE_Plugin",
        "SQLSERVER_SOURCE_Plugin"
      ]
    },
    getCurSourceItem(): SourceItems {
      let targetItems = JSON.parse(JSON.stringify(this.getSourceResultItems))
      targetItems = targetItems.filter((item: any) => item.name === this.sourceView.curSourceListType)

      return targetItems[0].result
    },
    getSourceResult(): SourceItems {
      const targetItem = JSON.parse(JSON.stringify(this.getCurSourceItem))

      if (
        targetItem.type === "JDBC_SOURCE_Plugin" ||
        this.getSourceJdbcDatabaseTypes.includes(targetItem.type)
      ) {
        /** export檔案時更新type並加上後綴，如果是upload檔案則直接使用upload data type **/
        if (targetItem.databaseType?.length !== 0) {
          targetItem.type = `${targetItem.databaseType?.split(" ").join("").toUpperCase()}_SOURCE_Plugin`
        }

        delete targetItem.databaseType
      }else if(targetItem.type == "HDFS"){
        // 特別檢查 user 在 schema 欄位的文字是否為合法的 JSON; 不能是 HOCON 或其他格式
        // 但僅僅只檢查 JSON 格式，不會檢查裡面的定義細節
        // https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/272
        const hdfs = targetItem as SourceHdfs;
        if(!this.hasEmpty(hdfs.schema)){
          try{
            hdfs.schema = JSON.parse(String(hdfs.schema));
          }catch(error){
            throw new InvalidHdfsSchemaDefError("HDFS Schema 定義錯誤")
          }
        }
      }

      for (const [k, v] of Object.entries(targetItem as object)) {
        /** 如果不是必填且為空值的屬性則不納入API中 **/
        if (v.length === 0) {
          delete targetItem[k]
        }

        /** 如果HIVEJDBC type下的partitionBy物件中有空值且不是必填的屬性則不納入API中 **/
        if (
          (
            targetItem.type === "HIVEJDBC_SOURCE_Plugin" ||
            this.getSourceJdbcDatabaseTypes.includes(targetItem.type)
          ) && k === "partitionBy"
        ) {
          for (const [key, val] of Object.entries(v as object)) {
            if (val.length === 0) {
              delete targetItem.partitionBy[key]
            }
          }
        }
      }

      delete targetItem.errors

      return targetItem
    },
    getExportViewSourceResult(): SourceItems & { errorKeys: Array<string> } {
      const targetItem = JSON.parse(JSON.stringify(this.getCurSourceItem))
      const errorKeys = []

      if (this.getSourceJdbcDatabaseTypes.includes(targetItem.type)) {
        /** 使用upload上傳檔案且沒有重新選擇databaseType的狀態下使用上傳值為view值 **/
        if (targetItem.databaseType?.length === 0) {
          const uploadValue = this.databaseList.find(
            item =>
              item.name.split(" ").join("").toUpperCase() === targetItem.type.split("_")[0]
          )

          targetItem.databaseType = uploadValue?.name
        }
      }

      for (const [key, val] of Object.entries(targetItem)) {
        if (typeof val === "string" && val.length === 0 && key !== "type") {
          delete Object.assign({}, { [key]: targetItem[key] = "(無)" })[key]
        }

        /** 處理HiveJDBC的authentication下被選中mode中有空值的欄位 **/
        if (key === "authentication") {
          for (const [k, v] of Object.entries(val as object)) {
            if (k !== "mode" && typeof v === "string" && v.length === 0) {
              delete Object.assign({}, { [k]: targetItem["authentication"][k] = "(無)" })[k]
            }
          }
        }

        /** 處理HiveJDBC的partitionBy下有空值的欄位 **/
        if (key === "partitionBy") {
          for (const [k, v] of Object.entries(val as object)) {
            if (v.length === 0) {
              delete Object.assign({}, { [k]: targetItem["partitionBy"][k] = "(無)" })[k]
            }
          }
        }

        if (key === "errors") {
          for (const [errorKey, errorKeyVal] of Object.entries(val as object)) {
            if (errorKeyVal.isError) errorKeys.push(errorKey)

            /** 處理HiveJDBC的authentication下被選中mode中有錯誤的欄位 **/
            if (errorKey === "authentication") {
              for (const [type, val] of Object.entries(errorKeyVal as object)) {
                if (type === this.sourceView.hiveJdbc.authenticationMode) {
                  for (const [ek, ev] of Object.entries(val as object)) {
                    if (ev.isError) errorKeys.push(ek, "authentication")
                  }
                }
              }
            }

            /** 處理HiveJDBC的partitionBy下有錯誤的欄位 **/
            if (
              (this.sourceView.hiveJdbc.isPartitionEnabled && this.getCurSourceItem.type === "HIVEJDBC_SOURCE_Plugin" ||
                (this.sourceView.jdbc.isPartitionEnabled && (
                  this.getSourceJdbcDatabaseTypes.includes(this.getCurSourceItem.type as string)||
                  this.getCurSourceItem.type === "JDBC_SOURCE_Plugin")
                ) && errorKey === "partitionBy"
              )
            ) {
              for (const [k, v] of Object.entries(errorKeyVal as object)) {
                if (k === "columnName" && v.isError) {
                  errorKeys.push(k, "partitionBy")
                }
              }
            }
          }

          Object.assign(targetItem, { ["errorKeys"]: errorKeys })
        }
      }
    
      return targetItem
    },
    getExportViewSettingsResult(): SettingResult & { errorKeys: Array<string> } {
      const settingsResult = JSON.parse(JSON.stringify({
        "TransformChecker": this.getTransformCheckerCurProgramList,
        "Transform": this.getTransformCurProgramList,
        "SinkChecker": this.getSinkCheckerCurProgramList,
        "Sink": this.getSinkCurProgramList
      }))

      const settingsExcludeKeys = (val: string) => [
        "kind", "name", "type", "action",
        "operatorListActiveIndex",
        "aggregateListActiveIndex",
        "curActiveProgramItemIdx",
        "compareListActiveIndex",
      ].includes(val)

      for (const items of Object.values(settingsResult as object)) {
        items.forEach((item: any) => {
          const errorKeys = []

          for (const [key, val] of Object.entries(item as object)) {
            if (settingsExcludeKeys(key)) delete item[key]
            if (String(val).length === 0 || val === null) item[key] = "(無)"

            /** 處理Transform下的Query Executor type中的tempViews下屬性為空的欄位 **/
            if (key === "tempViews") {
              for (const [k, v] of Object.entries(val as object)) {
                if (v.name.length === 0) item.tempViews[k].name = "(無)"
                if (v.query.length === 0) item.tempViews[k].query = "(無)"
              }
            }

            /** 處理Transform下的Complex Convert type中的source_cols下屬性為空的欄位 **/
            if (key === "source_cols") {
              for (const [k, v] of Object.entries(val as object)) {
                if (v.source_col.length === 0) item.source_cols[k].source_col = "(無)"
                if (v.new_col.length === 0) item.source_cols[k].new_col = "(無)"
              }
            }

            /** 處理Sink的Remote Hive中的hive.jdbc下屬性為空的欄位 **/
            if (key === "hive.jdbc") {
              for (const [k, v] of Object.entries(val as object)) {
                if (v.length === 0) item["hive.jdbc"][k] = "(無)"
                if (k === "authentication") {
                  for (const [authMode, authModeVal] of Object.entries(v as object)) {
                    for (const [authKey, authVal] of Object.entries(authModeVal as object)) {
                      if (authVal.length === 0 && typeof authVal === "string") item["hive.jdbc"][k][authMode][authKey] = "(無)"
                    }
                  }
                }
              }
            }

            if (key === "errors") {
              for (const [errorKey, errorKeyVal] of Object.entries(val as object)) {
                /** 處理Transform下的Complex Convert type中的source_cols下屬性有錯誤的欄位 **/
                if (errorKey === "source_cols") {
                  for (const [k, v] of Object.entries(errorKeyVal as object)) {
                    if (v.isError) errorKeys.push(k)
                  }
                }

                /** 處理Transform下的Query Executor type中的tempViews下屬性有錯誤的欄位 **/
                if (errorKey === "tempViews") {
                  for (const [key, val] of Object.entries(errorKeyVal)) {
                    for (const [k, v] of Object.entries(val as object)) {
                      if (v.isError) {
                        const errorKey = `${key}-${k}`
                        errorKeys.push(errorKey)
                      }
                    }
                  }
                }

                /** 處理Sink下的Remote Hive type中的hive.jdbc下屬性有錯誤的欄位 **/
                if (errorKey === "hive.jdbc") {
                  for (const [k, v] of Object.entries(errorKeyVal as object)) {
                    if (v.isError) errorKeys.push(k)
                    if (k === "authentication") {
                      for (const authModeVal of Object.values(v as object)) {
                        for (const [authKey, authVal] of Object.entries(authModeVal as object)) {
                          if (authVal.isError) errorKeys.push(authKey)
                        }
                      }
                    }
                  }
                }

                if (errorKeyVal.isError) errorKeys.push(errorKey)
              }

              Object.assign(item, {["errorKeys"]: errorKeys})
            }
          }
        })
      }

      return settingsResult
    },
    hasEmpty(): Function {
      return (val: string) => val.length === 0 || val === null 
    },
    getTransformResult(): Array<TransformItems> {
      const excludeKey = [
        "id", "name", "errors", "kind",
        "stringCutTypeListActiveIndex",
        "operatorListActiveIndex",
        "aggregateListActiveIndex",
        "fieldListActiveIndex"
      ]

      const hasExcludeKey = (val: string) => excludeKey.includes(val)
      const copyResult = JSON.parse(JSON.stringify(this.transformView.itemManager.items))
      // console.debug(copyResult);
      copyResult.forEach((item: { [key in keyof TransformItems as string]: any } ) => {
        /** 集中Expression Transformer中colExprs所需要的data **/
        if (item.action === "EXPR_TRANSFORM_Plugin") {
          item.colExprs = [{ col: item.colName, expr: item.operation }]

          delete item.colName
          delete item.operation
        }
        
        /** 處理Complex下的convert資料型態 **/
        if (item.action === "Complex") {
          item.convert = [
            {
              drop_source: item.drop_source,
              field_name: item.field_name,
              field_type: item.field_type,
              source_cols: item.source_cols
            }
          ]

          delete item.drop_source
          delete item.field_name
          delete item.field_type
          delete item.source_cols
        }

        for (const [key, val] of Object.entries(item as object)) {
          /** 如果包含有不需要的key name或是keyValue的值是空值則不納入API中 **/
          if (hasExcludeKey(key) || this.hasEmpty(val)) {
            delete item[key]
          }

          /** 轉換KeyGenerating的keyFields的資料型態 **/
          if (item.action === "KeyGenerating" && key === "keyFields") {
            item.keyFields = [val]
          }
        }
      })

      return copyResult
    },
    getSinkResult(): Array<SinkItems> {
      const excludeKey = [
        "id", "name", "errors", "kind",
        "operatorListActiveIndex",
        "formatListActiveIndex"
      ]

      const hasExcludeKey = (val: string) => excludeKey.includes(val)
      const copyResult = JSON.parse(JSON.stringify(this.sinkView.itemManager.items))

      copyResult.forEach((item: { [key in keyof SinkItems as string]: any }) => {
        for (const [key, val] of Object.entries(item as object)) {
          /** 如果包含有不需要的key name或是keyValue的值是空值則不納入API中 **/
          if (hasExcludeKey(key) || this.hasEmpty(val)) {
            delete item[key]
          }

          if (this.hasEmpty(val)) {
            /** 處理Hive type底下的必為數字的欄位(partitionSize)如果為空值 **/
            if (item.type === "HIVE" && key === "partitionSize") {
              const resultVal = Number.parseInt(val)
              if (isNaN(resultVal)) {
                delete item[key]
              }
            }
          }

          /** 將Remote Hive type中authentication欄位內容轉為後端要的格式 **/
          if (item.type === "REMOTEHIVE_SINK_Plugin" && key === "hive.jdbc") {
            item[key].authentication = {
              mode: item.authenticationMode,
              ...item[key].authentication[item.authenticationMode]
            }
          }
        }

        delete item.authenticationMode
      })

      return copyResult
    },
    getTransformCheckerResult(): Array<CheckerItems> {
      const excludeKey = [
        "id", "name", "errors", "kind",
        "compareListActiveIndex"
      ]

      const hasExcludeKey = (val: string) => excludeKey.includes(val)
      const copyResult = JSON.parse(JSON.stringify(this.transformCheckerView.itemManager.items))

      copyResult.forEach((item: { [key in keyof CheckerItems as string]: any }) => {
        for (const [key, val] of Object.entries(item as object)) {
          /** 如果包含有不需要的key name或是keyValue的值是空值則不納入API中 **/
          if (hasExcludeKey(key) || this.hasEmpty(val)) {
            delete item[key]
          }

          if (key === "type") {
            /** 處理checker type Allow Values的下屬性的API格式 **/
            if (val === "AllowValues" || val === "DisallowValues") {
              item.columns = item.columns.split(",")
              item.values = item.values.split(",")
            }

            /** 處理checker type Unique的下屬性的API格式 **/
            if (val === "Unique") {
              item.fields = item.fields.split(",")
            }
          }
        }
      })

      return copyResult
    },
    getSinkCheckerResult(): Array<CheckerItems> {
      const excludeKey = [
        "id", "name", "errors", "kind",
        "compareListActiveIndex"
      ]

      const hasExcludeKey = (val: string) => excludeKey.includes(val)
      const copyResult = JSON.parse(JSON.stringify(this.sinkCheckerView.itemManager.items))

      copyResult.forEach((item: { [key in keyof CheckerItems as string]: any }) => {
        for (const [key, val] of Object.entries(item as object)) {
          /** 如果包含有不需要的key name或是keyValue的值是空值則不納入API中 **/
          if (hasExcludeKey(key) || this.hasEmpty(val)) {
            delete item[key]
          }

          if (key === "type") {
            /** 處理checker type Allow Values的下屬性的API格式 **/
            if (val === "AllowValues" || val === "DisallowValues") {
              item.columns = item.columns.split(",")
              item.values = item.values.split(",")
            }

            /** 處理checker type Unique的下屬性的API格式 **/
            if (val === "Unique") {
              item.fields = item.fields.split(",")
            }
          }
        }
      })

      return copyResult
    },
    getPostworkResult(): Array<{ "type": string }> {
      let copyResult = JSON.parse(JSON.stringify(this.postworkView.itemManager.items))

      copyResult = copyResult.map((item: any) => {
        const target = this.postworkView.postworkProgramTypes.find(type => type.name === item.kind)
        return { "type": target?.actionId }
      })

      return copyResult
    },
    // pass checking
    canGenerate(): boolean {
      let settingsIsPass = false
      const settingsErrorKeys: Array<Array<TransformItems | SinkItems | CheckerItems> & { "errorKeys": Array<string> }> = []

      for (const value of Object.values(this.getExportViewSettingsResult as object)) {
        value.forEach((item: any) => settingsErrorKeys.push(item.errorKeys))
      }

      settingsIsPass = settingsErrorKeys.every(item => item.length === 0)

      return (
        !this.startView.errors?.projectName?.isError &&
        this.getExportViewSourceResult.errorKeys.length === 0 &&
        this.getSinkCurProgramList.length > 0 &&
        settingsIsPass
      )
    },
    // get tab has error
    hasErrorsInSourceTab(): boolean {
      const errorKeys: Array<string> = []

      for (const [key, val] of Object.entries(this.getCurSourceItem.errors as object)) {
        if (val.isError) errorKeys.push(key)
        /** 處理Source Hive JDBC底下isPartitionEnabled切換且有錯誤時tab的錯誤顯示 **/
        if (
          (this.sourceView.hiveJdbc.isPartitionEnabled && this.getCurSourceItem.type === "HIVEJDBC_SOURCE_Plugin" ||
            (this.sourceView.jdbc.isPartitionEnabled && (
              this.getSourceJdbcDatabaseTypes.includes(this.getCurSourceItem.type as string)||
              this.getCurSourceItem.type === "JDBC_SOURCE_Plugin")
            ) && key === "partitionBy"
          )
        ) {
          for (const v of Object.values(val as object)) {
            if (v.isError) errorKeys.push("partitionBy")
          }
        }

        /** 處理Source Hive JDBC底下authenticationMode切換且有錯誤時tab的錯誤顯示 **/
        if (key === "authentication") {
          for (const value of Object.values(val)) {
            for (const v of Object.values(value as object)) {
              if (v.isError) errorKeys.push("authentication")
            }
          }
        }
      }

      return errorKeys.length > 0
    },
    hasErrorsInTransformCheckerTab(): boolean {
      const errorKeys: Array<string> = []

      this.transformCheckerView.itemManager.items?.forEach(item => {
        for (const [key, val] of Object.entries(item.errors as object)) {
          if (val.isError) errorKeys.push(key)
        }
      })

      return errorKeys.length > 0
    },
    hasErrorsInTransformTab(): boolean {
      const errorKeys: Array<string> = []

      this.transformView.itemManager.items?.forEach(item => {
        for (const [key, val] of Object.entries(item.errors as object)) {
          /** 處理Transform Complex Convert下欄位source_cols有錯誤時tab的錯誤顯示 **/
          if (item.action === "Complex" && key === "source_cols") {
            for (const [k, v] of Object.entries(val as object)) {
              if (v.isError) errorKeys.push(k)
            }
          }

          /** 處理Transform Query Executor下欄位tempViews有錯誤時tab的錯誤顯示 **/
          if (item.action === "Query" && key === "tempViews") {
            for (const [k, v] of Object.entries(val as object)) {
              for (const [errorKey, errorValue] of Object.entries(v as object)) {
                if (errorValue.isError) {
                  errorKeys.push(`${k}-${errorKey}`)
                }
              }
            }
          }

          if (val.isError) errorKeys.push(key)
        }
      })

      return errorKeys.length > 0
    },
    hasErrorsInSinkCheckerTab(): boolean {
      const errorKeys: Array<string> = []

      this.sinkCheckerView.itemManager.items?.forEach(item => {
        for (const [key, val] of Object.entries(item.errors as object)) {
          if (val.isError) errorKeys.push(key)
        }
      })

      return errorKeys.length > 0
    },
    hasErrorsInSinkTab(): boolean {
      const errorKeys: Array<string> = []

      this.sinkView.itemManager.items?.forEach(item => {
        for (const [key, val] of Object.entries(item.errors as object)) {
          if (val.isError) errorKeys.push(key)

          /** 處理Sink RemoteHive底下hive.jdbc物件中key有錯誤時tab的錯誤顯示 **/
          if (item.type === "REMOTEHIVE_SINK_Plugin" && key === "hive.jdbc") {
            for (const [k, v] of Object.entries(val as object)) {
              if (v.isError) errorKeys.push(k)
              if (k === "authentication") {
                for (const authModeVal of Object.values(v as object)) {
                  for (const [authKey, authVal] of Object.entries(authModeVal as object)) {
                    if (authVal.isError) errorKeys.push(authKey)
                  }
                }
              }
            }
          }
        }
      })

      return errorKeys.length > 0 || this.getSinkCurProgramList.length === 0
    },
    hasErrorsInExportTab(): boolean {
      const allTabsErrorState = [
        this.hasErrorsInSourceTab,
        this.hasErrorsInTransformCheckerTab,
        this.hasErrorsInTransformTab,
        this.hasErrorsInSinkCheckerTab,
        this.hasErrorsInSinkTab,
        this.getSinkCurProgramList.length === 0
      ]

      return allTabsErrorState.some(item => item)
    },
    canBackward(): boolean {
      return this.tabSelectedIndex !== 0
    },
    canForward(): boolean {
      return this.tabSelectedIndex < this.tabList.length - 1
    }
  }
})

/**
 * 代表 HDFS 或資料源的 Schema 定義錯誤. 前端只支援 JSON 格式.
 * User 應該要輸入合法的 JSON Syntax 或是物件
 */
class InvalidHdfsSchemaDefError extends Error{
  
}