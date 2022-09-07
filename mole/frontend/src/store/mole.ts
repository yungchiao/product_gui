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

type SourceList = {
  name: "HDFS" | "Hive" | "MongoDB" | "JDBC" | "SFTP" | "Hive JDBC Source",
  introduction: {
    name: string,
    des1: string,
    des2: string
  }
}

type SourceHDFSFormatList = {
  name: "CSV" | "JSON" | "PARQUET" | "ORC" | "TEXT"
}

type SourceHDFSModeList = {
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
  sourceList: Array<SourceList>,
  curSourceListType: string,
  HDFS: {
    formatList: Array<SourceHDFSFormatList>,
    format: string,
    path: string,
    sep: string,
    schema: string,
    header: boolean,
    inferSchema: boolean,
    modeList: Array<SourceHDFSModeList>,
    mode: string,
    errors: SourceHDFSErrors
  },
  Hive: {
    query: string,
    errors: {
      query: ErrorDetail
    }
  },
  MongoDB: {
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
      HDFS: {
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
      Hive: {
        query: "",
        errors: {
          query: {
            isError: false,
            errorRes: ""
          }
        }
      },
      MongoDB: {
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
    setHDFSFormat(val: string) {
      this.sourceView.HDFS.format = val
    },
    setHDFSPath(val: string) {
      this.sourceView.HDFS.path = val
    },
    setHDFSSep(val: string) {
      this.sourceView.HDFS.sep = val
    },
    setHDFSSchema(val: string) {
      this.sourceView.HDFS.schema = val
    },
    setHDFSHeader(val: boolean) {
      this.sourceView.HDFS.header = val
    },
    setHDFSInferSchema(val: boolean) {
      this.sourceView.HDFS.inferSchema = val
    },
    setHDFSMode(val: string) {
      this.sourceView.HDFS.mode = val
    },
    setHiveQuery(val: string) {
      this.sourceView.Hive.query = val
    },
    setMongoDBPath(val: string) {
      this.sourceView.MongoDB.path = val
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