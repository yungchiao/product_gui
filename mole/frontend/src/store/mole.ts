import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'
import { type ErrorDetail } from '../../../../common/frontend/src/validator'

type SourceList = {
  name: "HDFS" | "Hive" | "MongoDB" | "JDBC" | "SFTP" | "Hive JDBC Source",
  introduction: {
    name: string,
    des1: string,
    des2: string
  }
}

type SourceView = {
  sourceList: Array<SourceList>,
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
      ],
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
    setHiveQuery(val: string) {
      this.sourceView.Hive.query = val
    },
    setHiveMongoDB(val: string) {
      this.sourceView.MongoDB.path = val
    }
  }
})