import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'
import JSZip from 'jszip'

let _notificationCloseTimeoutId: number = NaN

type TabItem = {
  id: "start" | "overview" | "editor",
  name: "Start" | "Overview" | "Editor"
}

type EditorLangs = {
  name: "yaml" | "xml",
  id: string,
  unavailable: boolean
}

type EditorThemes = {
  name: "github" | "chrome" | "monokai",
  id: string,
  unavailable: boolean
}

type EditorData = {
  title: string,
  key: string,
  selectable?: boolean,
  content?: string,
  children?: Array<EditorData>
}

type OverviewData = {
  tag?: string,
  title?: string,
  contents?: Array<string>,
  children?: Array<OverviewData>
}

type Beaver = {
  isNotificationVisible: boolean,
  notificationMessage: string,
  notificationType: "normal" | "alert",
  isK8sConnected: boolean,
  overviewData: {
    "main": OverviewData
  },
  editorData: Array<EditorData>,
  editorMenuTreeData: Array<EditorData>,
  customAutoCompleteList: Array<string>,
  curEditFileKey: string,
  editorLangs: Array<EditorLangs>,
  editorThemes: Array<EditorThemes>,
  editorStates: {
    file: string,
    lang: string,
    theme: string
  },
  editorLangIndex: number,
  editorThemeIndex: number,
  tabList: Readonly<Array<TabItem>>
}

export const useBeaverStore = defineStore('beaver', {
  state: (): Beaver => ({
    isNotificationVisible: false,
    notificationMessage: "",
    notificationType: "normal",
    isK8sConnected: false,
    overviewData: {
      "main": {}
    },
    editorData: [],
    editorMenuTreeData: [],
    customAutoCompleteList: [],
    curEditFileKey: "",
    editorStates: {
      file: "",
      lang: "yaml",
      theme: "monokai"
    },
    editorLangIndex: 0,
    editorThemeIndex: 0,
    tabList: [
      {
        id: "start",
        name: "Start"
      },
      {
        id: "overview",
        name: "Overview"
      },
      {
        id: "editor",
        name: "Editor"
      }
    ],
    editorLangs: [
      { name: "yaml", id: "", unavailable: false },
      { name: "xml", id: "", unavailable: false }
    ],
    editorThemes: [
      { name: "github", id: "", unavailable: false },
      { name: "chrome", id: "", unavailable: false },
      { name: "monokai", id: "", unavailable: false }
    ]
  }),
  actions: {
    getConfiguration() {},
    getCustomAutoCompleteList() {},
    getOverviewData() {},
    getEditorViewData() {
      const copyEditorViewData = JSON.parse(JSON.stringify(this.editorData))
      this.editorMenuTreeData = this.handleEditorViewData(copyEditorViewData)
    },
    handleEditorViewData(data: any) {
      return data.map((item: any) => {
        if (!item.content) {
          item.selectable = false
        }
    
        if (item.content) {
          delete item.content
        }
    
        if (item.children && item.children.length !== 0) {
          this.handleEditorViewData(item.children)
        }
    
        return item
      })
    },
    setEditFile(val: string) {
      this.curEditFileKey = val[0]

      const getCurFileSuffix = (val: string) => val.split('.')
      const searchMappingFile = (data: any) => {
        data.forEach((item: any) => {
          if (item && item.key !== val[0] && item.children) {
            searchMappingFile(item.children)
          }

          if (item && item.key === val[0]) {
            this.editorStates.file = item.content
            this.editorStates.lang = getCurFileSuffix(val[0])[1]
          }
        })
      }

      searchMappingFile(this.editorData)
    },
    fileChange() {
      this.updateCurEditFile(this.editorData)
    },
    updateCurEditFile(data: any) {
      data.forEach((item: any) => {
        if (
          this.curEditFileKey !== item.key &&
          item.children &&
          item.children.length > 0
        ) {
          this.updateCurEditFile(item.children)
        }

        if (this.curEditFileKey === item.key) {
          item.content = this.editorStates.file
        }
      })
    },
    setEditTheme(val: { name: string, index: number }) {
      this.editorStates.theme = val.name
      this.setEditThemeIndex(val.index)
    },
    setEditThemeIndex(val: number) {
      this.editorLangIndex = val
    },
    setEditFileLang(val: { name: string, index: number }) {
      this.editorStates.lang = val.name
      this.setEditLangIndex(val.index)
    },
    setEditLangIndex(val: number) {
      this.editorLangIndex = val
    },
    setUploadOverview(kv: any) {},
    async getDownloadFile() {
      // try {
      //   const res = await axios.get(``, { responseType: "blob" })

      //   if (res.data.result !== "failed") {
      //     let url = window.URL.createObjectURL(new Blob([res.data]))
      //     let link = document.createElement("a")
      //     link.style.display = "none"
      //     link.href = url
      //     link.setAttribute("download", `beaver_file.yaml`)

      //     document.body.appendChild(link)
      //     link.click()
      //   } else throw new Error(res.data.reason)
      // } catch(e) {
      //   console.log("error", e)
      // }

      const zip = new JSZip()
      const beaverResultFolder = zip.folder("BeaverResultFolder")

      const createResultStructure = (data: Array<any>, rootFolder: any) => {
        let folderStructure

        data.forEach((item: any) => {
          const isFolder = item.key.split('.').length === 1

          if (isFolder) {
            folderStructure = rootFolder?.folder(item.title)

            if (!item.content) {
              createResultStructure(item.children, folderStructure)
            } else {
              item.children.forEach((file: any) => {
                rootFolder?.file(file.title, file.content)
              })
            }
          } else {
            folderStructure = rootFolder?.file(item.title, item.content)
          }
        })
      }

      createResultStructure(this.editorData, beaverResultFolder)

      zip.generateAsync({ type: "blob" }).then((content) => {
        const date = new Date()
        const time = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`

        let link = document.createElement("a")
        link.style.display = "none"
        link.href = window.URL.createObjectURL(content)
        link.setAttribute("download", `BeaverConfigs_${time}.zip`)
        document.body.appendChild(link)
        link.click()
      })
    },
    async uploadUserFile(files: any): Promise<boolean> {
      try {
        console.log(`try to upload ${files}`)
        const res = await axios.post("", files, {
          timeout: 120 * 1000,
          headers: { "Content-Type": "multipart/form-data" }
        })

        if (res.data.result === "ok") {
          console.log("OK, upload completed")
          const params = JSON.parse(res.data.params).beaver
          this.setUploadOverview(params)
          return true
        } else {
          console.log("upload failed...", res.data.reason)
          return false
        }
      } catch(e) {
        console.log("error", e)
        // rethrows, let the UI handle.
        throw e
      }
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
    }
  },
  getters: {}
})