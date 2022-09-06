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

type SourceView = {
  sourceList: Array<SourceList>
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
      ]
    }
  }),
  actions: {
    setProjectName(name: string) {
      this.startView.projectName = name;
      const errors = getValidator("ProjectName").validate(this.startView.projectName);
      this.startView.errors.projectName.isError = errors.length > 0;
      this.startView.errors.projectName.errorRes = errors.map((v, i, _) => v.errorRes).join(",");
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