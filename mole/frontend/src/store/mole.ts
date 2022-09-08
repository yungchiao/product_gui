import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'
import getValidator from '../../../../common/frontend/src/validator'
import { type ErrorDetail } from '../../../../common/frontend/src/validator'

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

type SourceHDFSFormat = {
  name: "CSV" | "JSON" | "PARQUET" | "ORC" | "TEXT"
}

type SourceHDFSMode = {
  name: "PERMISSIVE" | "DROPMALFORMED" | "FAILFAST"
}

type SourceHDFSErrors = {
  format: ErrorDetail,
  path: ErrorDetail,
  sep: ErrorDetail,
  schema: ErrorDetail,
  header: ErrorDetail,
  inferSchema: ErrorDetail,
  mode: ErrorDetail
}

type SourceView = {
  sourceList: Array<SourceType>,
  curSourceListType: string,
  hdfs: {
    formatList: Array<SourceHDFSFormat>,
    format: string,
    path: string,
    sep: string,
    schema: string,
    header: boolean,
    inferSchema: boolean,
    modeList: Array<SourceHDFSMode>,
    mode: string,
    errors: SourceHDFSErrors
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
  }
}

type Mole = {
  tabList: Array<string>,
  startView: StartView,
  sourceView: SourceView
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
      }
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
  }
})