import { defineStore } from 'pinia'
import { markRaw } from 'vue'
import axios from '../api/axiosConfig'
import getValidator from '../../../../common/frontend/src/validator'
import { type ErrorDetail } from '../../../../common/frontend/src/validator'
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

type StartView = {
  projectName: string,
  errors: {
    projectName: ErrorDetail
  }
}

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

type SourceHdfsErrors = {
  format: ErrorDetail,
  path: ErrorDetail,
  sep: ErrorDetail,
  schema: ErrorDetail,
  header: ErrorDetail,
  inferSchema: ErrorDetail,
  mode: ErrorDetail
}

type JdbcDatabase = {
  name: "MySQL" | "Oracle" | "Teradata" | "SQL Server"
}

type SourceJdbcErrors = {
  database: ErrorDetail,
  uri: ErrorDetail,
  user: ErrorDetail,
  password: ErrorDetail,
  query: ErrorDetail,
}

type SourceSftpErrors = {
  host: ErrorDetail,
  port: ErrorDetail,
  user: ErrorDetail,
  password: ErrorDetail,
  format: ErrorDetail,
  inferSchema: ErrorDetail,
  header: ErrorDetail,
  sep: ErrorDetail,
  sourcePath: ErrorDetail,
  localTempPath: ErrorDetail,
  hdfsTempPath: ErrorDetail
}

type SourceHiveJdbcErrors = {
  uri: ErrorDetail,
  user: ErrorDetail,
  password: ErrorDetail,
  kerboeros: ErrorDetail,
  query: ErrorDetail,
  columnName: ErrorDetail,
  partitionNumber: ErrorDetail,
  whereClause: ErrorDetail,
  allowColumnNull: ErrorDetail
}

type SourceView = {
  sourceList: Array<SourceType>,
  curSourceListType: string,
  hdfs: {
    formatList: Array<HdfsFormat>,
    format: string,
    path: string,
    sep: string,
    schema: string,
    header: boolean,
    inferSchema: boolean,
    modeList: Array<HdfsMode>,
    mode: string,
    errors: SourceHdfsErrors
  },
  hive: {
    query: string,
    errors: {
      query: ErrorDetail
    }
  },
  mongoDb: {
    path: string,
    errors: {
      path: ErrorDetail
    }
  },
  jdbc: {
    databaseList: Array<JdbcDatabase>,
    database: string,
    uri: string,
    user: string,
    password: string,
    query: string,
    errors: SourceJdbcErrors
  },
  sftp: {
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
    errors: SourceSftpErrors
  },
  hiveJdbc: {
    uri: string,
    user: string,
    password: string,
    kerboeros: string,
    query: string,
    columnName: string,
    partitionNumber: string,
    whereClause: string,
    allowColumnNull: boolean,
    errors: SourceHiveJdbcErrors
  }
}

type TransformProgramType = {
  name: 
    "Complex Convert" | "Drop" |
    "Field Converter" | "Filter" |
    "Group" | "Key Generator" |
    "Query Executor" | "Time Formatter" |
    "Trimmer" | "CathayZoo Expression"
}

type ProgramList = {
  itemName: string,
  comName: string
}

type ComplexConvertErrors = {
  fieldName: ErrorDetail,
  fieldType: ErrorDetail,
  sourceCols: ErrorDetail,
  dropSource: ErrorDetail
}

type FilterErrors = {
  fieldName: ErrorDetail,
  operator: ErrorDetail,
  value: ErrorDetail,
}

type GroupErrors = {
  key: ErrorDetail,
  aggregate: ErrorDetail,
  aggregateFields: ErrorDetail,
}

type QueryExecutorErrors = {
  sourceViewName: ErrorDetail,
  tempViews: ErrorDetail,
  query: ErrorDetail,
}

type TimeFormatterErrors = {
  field: ErrorDetail,
  format: ErrorDetail,
  outputName: ErrorDetail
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

type TransformView = {
  transformProgramTypes: Array<TransformProgramType>,
  transformProgramList: Array<ProgramList>,
  transformProgramTypeCom: TransformProgramTypeCom,
  curActiveProgramItemIdx: number,
  transformName: string,
  transformType: string,
  complexConvert: {
    fieldName: string,
    fieldType: string
    sourceCols: string,
    dropSource: boolean,
    errors: ComplexConvertErrors
  },
  drop: {
    name: string,
    errors: {
      name: ErrorDetail
    }
  },
  fieldConverter: {
    from: string,
    to: string,
    errors: {
      from: ErrorDetail,
      to: ErrorDetail
    }
  },
  filter: {
    fieldName: string,
    operator: string,
    value: string,
    operatorList: Array<FilterOperator>
    errors: FilterErrors
  },
  group: {
    key: string,
    aggregate: string,
    aggregateFields: string,
    aggregateList: Array<FilterAggregate>,
    errors: GroupErrors
  },
  keyGenerator: {
    keyField: string,
    keyName: string,
    errors: {
      keyField: ErrorDetail,
      keyName: ErrorDetail
    }
  },
  queryExecutor: {
    sourceViewName: string,
    tempViews: string,
    query: string,
    errors: QueryExecutorErrors
  },
  timeFormatter: {
    field: string,
    format: string,
    outputName: string,
    errors: TimeFormatterErrors
  },
  trimer: {
    stringCol: string,
    stringCutType: string,
    stringCutTypeList: Array<TrimerCutType>,
    errors: {
      stringCol: ErrorDetail,
      stringCutType: ErrorDetail
    }
  },
  expressionTransformer: {
    colName: string,
    operation: string,
    errors: {
      colName: ErrorDetail,
      operation: ErrorDetail
    }
  }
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

type Mole = {
  tabList: Array<string>,
  isItemCreatorOpen: boolean,
  isAlertPopupOpen: boolean,
  startView: StartView,
  sourceView: SourceView,
  transformView: TransformView
}

export const useMoleStore = defineStore('mole', {
  state: (): Mole => ({
    tabList: [
      "Start",
      "Source",
      "Source Checker<br /><選填>",
      "Transform",
      "Transform Checker<br /><選填>",
      "Sink",
      "Postwork<br /><選填>",
      "Export"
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
      transformProgramList: [],
      transformName: "",
      transformType: "",
      curActiveProgramItemIdx: -1,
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
      complexConvert: {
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
      drop: {
        name: "",
        errors: {
          name: {
            isError: false,
            errorRes: ""
          }
        }
      },
      fieldConverter: {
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
      filter: {
        fieldName: "",
        operator: "",
        value: "",
        operatorList: [
          { name: "大於" },
          { name: "小於" },
          { name: "大於等於" },
          { name: "小於等於" },
          { name: "等於" },
          { name: "不等於" }
        ],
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
      group: {
        key: "",
        aggregate: "",
        aggregateFields: "",
        aggregateList: [
          { name: "sum" },
          { name: "count" },
          { name: "max" },
          { name: "min" },
          { name: "avg" }
        ],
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
      keyGenerator: {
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
      queryExecutor: {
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
      timeFormatter: {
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
      trimer: {
        stringCol: "",
        stringCutType: "",
        stringCutTypeList: [
          { name: "All" },
          { name: "Right" },
          { name: "Left" }
        ],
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
      expressionTransformer: {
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
    }
  }),
  actions: {
    setProjectName(name: string) {
      this.startView.projectName = name;
      const errors = getValidator("ProjectName").validate(this.startView.projectName);
      this.startView.errors.projectName.isError = errors.length > 0;
      this.startView.errors.projectName.errorRes = errors.map((v, i, _) => v.errorRes).join(",");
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
    setIsOpenItemCreator(val: boolean) {
      this.isItemCreatorOpen = val
    },
    handleItemComName(str: string) {
      return str.split(" ").join("")
    },
    setTransformCurActiveProgramItemIdx(val: number) {
      this.transformView.curActiveProgramItemIdx = val
    },
    setTransformName(val: string) {
      this.transformView.transformName = val
    },
    setTransformType(val: string) {
      this.transformView.transformType = val
    },
    addTransformProgramItem() {
      this.transformView.transformProgramList.push(
        {
          itemName: `<${this.transformView.transformType}> ${this.transformView.transformName}`,
          comName: this.handleItemComName(this.transformView.transformType)
        }
      )

      this.setTransformCurActiveProgramItemIdx(this.transformView.transformProgramList.length - 1)
      this.setTransformName("")
    },
    deleteTransformProgramItemAt(target: number) {
      this.transformView.transformProgramList =
        this.transformView.transformProgramList.filter((_, idx) => {
          return idx !== target
        })
      
      this.setIsOpenAlertPopup(false)
      this.setTransformCurActiveProgramItemIdx(-1)
    },
    setIsOpenAlertPopup(val: boolean) {
      this.isAlertPopupOpen = val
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
    setComplexConvertFieldName(val: string) {
      this.transformView.complexConvert.fieldName = val
    },
    setComplexConvertFieldType(val: string) {
      this.transformView.complexConvert.fieldType = val
    },
    setComplexConvertSourceCols(val: string) {
      this.transformView.complexConvert.sourceCols = val
    },
    setComplexConvertDropSource(val: boolean) {
      this.transformView.complexConvert.dropSource = val
    },
    setDropName(val: string) {
      this.transformView.drop.name = val
    },
    setFieldConverterFrom(val: string) {
      this.transformView.fieldConverter.from = val
    },
    setFieldConverterTo(val: string) {
      this.transformView.fieldConverter.to = val
    },
    setFilterFieldName(val: string) {
      this.transformView.filter.fieldName = val
    },
    setFilterOperator(val: string) {
      this.transformView.filter.operator = val
    },
    setFilterValue(val: string) {
      this.transformView.filter.value = val
    },
    setGroupKey(val: string) {
      this.transformView.group.key = val
    },
    setGroupAggregate(val: string) {
      this.transformView.group.aggregate = val
    },
    setGroupAggregateFields(val: string) {
      this.transformView.group.aggregateFields = val
    },
    setKeyGeneratorKeyField(val: string) {
      this.transformView.keyGenerator.keyField = val
    },
    setKeyGeneratorKeyName(val: string) {
      this.transformView.keyGenerator.keyName = val
    },
    setQueryExecutorSourceViewName(val: string) {
      this.transformView.queryExecutor.sourceViewName = val
    },
    setQueryExecutorTempViews(val: string) {
      this.transformView.queryExecutor.tempViews = val
    },
    setQueryExecutorQuery(val: string) {
      this.transformView.queryExecutor.query = val
    },
    setTimeFormatterField(val: string) {
      this.transformView.timeFormatter.field = val
    },
    setTimeFormatterFormat(val: string) {
      this.transformView.timeFormatter.format = val
    },
    setTimeFormatterOutputName(val: string) {
      this.transformView.timeFormatter.outputName = val
    },
    setTrimerStringCol(val: string) {
      this.transformView.trimer.stringCol = val
    },
    setTrimerStringCutType(val: string) {
      this.transformView.trimer.stringCutType = val
    },
    setExpressionTransformerColName(val: string) {
      this.transformView.expressionTransformer.colName = val
    },
    setExpressionTransformerOperation(val: string) {
      this.transformView.expressionTransformer.operation = val
    },
    async uploadUserFile(files: any): Promise<boolean> {
      return false
      // try {
      //   console.log(`try to upload ${files}`)
      //   const res = await axios.post(``, files, {
      //     headers: { 'Content-Type': 'multipart/form-data' },
      //     timeout: 120 * 1000
      //   })

      //   if (res.data.result === 'ok') {
      //     console.log("OK, upload completed")
      //     const params = res.data.params
      //     this.setAllViewData(params)
      //     return true
      //   } else {
      //     console.log("upload failed...", res.data.reason)
      //   }
      // } catch (e) {
      //   console.log("error", e)
      //   // rethrows, let the UI handle.
      //   throw e;
      // }
    },
    setAllViewData(): void {}
  },
  getters: {
    hasSelectedTransformProgramItem(): boolean {
      return this.transformView.transformProgramList.length > 0 && this.transformView.curActiveProgramItemIdx !== -1
    },
    getTransformCurTypeComName(): string {
      if (this.transformView.transformProgramList.length < 1) return ""
      return this.transformView.transformProgramList[this.transformView.curActiveProgramItemIdx]?.comName
    },
    getTransformTypeCom(): any {
      for (const [key, value] of Object.entries(this.transformView.transformProgramTypeCom)) {
        if (key === this.getTransformCurTypeComName) return value
      }
    }
  }
})
