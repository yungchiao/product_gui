import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'

type SourceList = {
  name: "HDFS" | "Hive" | "MongoDB" | "JDBC" | "SFTP" | "Hive JDBC Source",
  introduction: string
}

type SourceView = {
  sourceList: Array<SourceList>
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
          introduction: `
            HDFS資料庫<br />
            說明<br />
            說明
          `
        },
        {
          name: "Hive",
          introduction: `
            Hive 資料庫<br />
            說明<br />
            說明
          `
        },
        {
          name: "MongoDB",
          introduction: `
            MongoDB 資料庫<br />
            說明<br />
            說明
          `
        },
        {
          name: "JDBC",
          introduction: `
            JDBC 之支援資料庫<br />
            說明<br />
            說明
          `
        },
        {
          name: "SFTP",
          introduction: `
            SFTP<br />
            說明<br />
            說明
          `
        },
        {
          name: "Hive JDBC Source",
          introduction: `
            JDBC 之支援資料庫<br />
            說明<br />
            說明
          `
        }
      ]
    }
  }),
  actions: {

  }
})