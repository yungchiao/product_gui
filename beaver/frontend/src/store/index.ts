import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'
import JSZip from 'jszip'
import { useRouter, Router } from 'vue-router'
import { viewStacks } from '../router'
import { copyFileSync } from 'fs'
import YAMLParser from 'yaml'
import fastXMLParser from 'fast-xml-parser'
import xmlFormat from 'xml-formatter'


let _notificationCloseTimeoutId: number = NaN

type TabItem = {
  id: "startView" | "serviceSetting" | "editorView",
  name: "叢集首頁" | "服務設定" | "K8S 設定",
  isEnabled: boolean
}

type EditorLangs = {
  name: "yaml" | "json" | "xml" | "conf" | "properties",
  id: string,
  unavailable: boolean
}

type EditorThemes = {
  name: "github" | "chrome" | "monokai",
  id: string,
  unavailable: boolean
}

type OriginalData = {
  name: string,
  full_path: string,
  content?: string,
  children?: Array<OriginalData>
}

type EditorMenuTreeData = {
  title: string,
  key: string,
  content?: string,
  children?: Array<EditorMenuTreeData>
}

// type OverviewData = {
//   name: string,
//   full_path: string,
//   content?: Array<string>,
//   children?: Array<OverviewData>
// }

type ConfigurationRes = {
  domain: string,
  namespace: string,
  referenceImageStream: string,
  errors: {
    domain: {
      isError: boolean,
      errorRes: string
    },
    namespace: {
      isError: boolean,
      errorRes: string
    },
    referenceImageStream: {
      isError: boolean,
      errorRes: string
    }
  }
}

type Configuration = {
  is_hadoop_enabled: boolean,
  is_prometheus_enabled: boolean,
  is_grafana_enabled: boolean
}

type Beaver = {
  router: Router,
  isLoadingIndicator: boolean,
  tabSelectedIndex: number,
  isNotificationVisible: boolean,
  notificationMessage: string,
  notificationType: "normal" | "alert",
  isK8sConnected: boolean,
  isOpenConfigSet: boolean,
  configuration: Configuration,
  configurationRes: ConfigurationRes,
  // overviewData: Array<OverviewData>,
  menuTreeSearchVal: string,
  expandedId: string,
  expandedKeys: Array<string | number | null | undefined>,
  originalData: Array<OriginalData>,
  editorMenuTreeData: Array<EditorMenuTreeData>,
  customAutoCompleteList: Array<string>,
  curEditorSelectedKeys: string,
  editorLangs: Array<EditorLangs>,
  editorThemes: Array<EditorThemes>,
  editorStates: {
    file: string,
    lang: string | undefined,
    theme: string
  },
  editorLangIndex: number,
  editorThemeIndex: number,
  tabList: Readonly<Array<TabItem>>,
  generatedUrl: string,
  generatedSnippet: string,
  xmlParser: fastXMLParser.XMLParser,
  xmlBuilder: fastXMLParser.XMLBuilder,
  clusterConfigDoc: any,
  clusterConfigOb: any,
  servicesPrometheusDoc: any,
  servicesPrometheusOb: any,
  servicesGrafanaDoc: any,
  servicesGrafanaOb: any,
  servicesHadoopYarnSiteOb: any,
  servicesHadoopYarnSiteKeys: any,
}

export const useBeaverStore = defineStore('beaver', {
  state: (): Beaver => ({
    router: useRouter(),
    isLoadingIndicator: false,
    tabSelectedIndex: 0,
    isNotificationVisible: false,
    notificationMessage: "",
    notificationType: "normal",
    isK8sConnected: false,
    isOpenConfigSet: false,
    configuration: {
      is_hadoop_enabled: false,
      is_prometheus_enabled: false,
      is_grafana_enabled: false
    },
    configurationRes: {
      domain: "csc.ivan-beaver-test.cfhlab.studio",
      namespace: "beaver-ui",
      referenceImageStream: "image-registry.openshift-image-registry.svc:5000/beaver/",
      errors: {
        domain: {
          isError: false,
          errorRes: ""
        },
        namespace: {
          isError: false,
          errorRes: ""
        },
        referenceImageStream: {
          isError: false,
          errorRes: ""
        }
      }
    },
    // overviewData: [],
    menuTreeSearchVal: "",
    expandedId: "",
    expandedKeys: [],
    originalData: [],
    editorMenuTreeData: [],
    customAutoCompleteList: [],
    curEditorSelectedKeys: "",
    editorStates: {
      file: "",
      lang: "yaml",
      theme: "monokai"
    },
    editorLangIndex: 0,
    editorThemeIndex: 0,
    tabList: [
      {
        id: "startView",
        name: "叢集首頁",
        isEnabled: true
      },
      {
        id: "serviceSetting",
        name: "服務設定",
        isEnabled: false
      },
      {
        id: "editorView",
        name: "K8S 設定",
        isEnabled: false
      }
    ],
    editorLangs: [
      { name: "yaml", id: "", unavailable: false },
      { name: "xml", id: "", unavailable: false },
      { name: "conf", id: "", unavailable: false },
      { name: "properties", id: "", unavailable: false }
    ],
    editorThemes: [
      { name: "github", id: "", unavailable: false },
      { name: "chrome", id: "", unavailable: false },
      { name: "monokai", id: "", unavailable: false }
    ],
    generatedUrl: "",
    generatedSnippet: "",
    xmlParser: new fastXMLParser.XMLParser({
      ignoreAttributes: false,
      ignorePiTags: false,
      preserveOrder: true,
      allowBooleanAttributes: true,
      commentPropName: "#comment"
    }),
    xmlBuilder: new fastXMLParser.XMLBuilder({
      ignoreAttributes: false,
      format: true,
      preserveOrder: true,
      suppressBooleanAttributes: true,
      suppressEmptyNode: true,
      commentPropName: "#comment"
    }),
    // yaml
    clusterConfigDoc: {},
    clusterConfigOb: {},
    servicesPrometheusDoc: {},
    servicesPrometheusOb: {},
    servicesGrafanaDoc: {},
    servicesGrafanaOb: {},
    // xml
    servicesHadoopYarnSiteOb: {},
    servicesHadoopYarnSiteKeys: {
      "yarn.nodemanager.resource.cpu-vcores": "",
      "yarn.nodemanager.resource.memory-mb": ""
    }
  }),
  actions: {
    // handleOverviewData(data: Array<OriginalData>) {
    //   data.forEach((item: any) => {
    //     if (item.name === "apps") this.overviewData[0] = item
    //     if (item.name === "cluster-config.yaml") this.overviewData[1] = item
    //     if (item.name === "services") this.overviewData[2] = item
    //   })
    // },
    getPathFile(data: Array<any>, path: Array<string>) {
      let fileStr = ""

      const searchPathFile = (data: Array<any>, path: Array<string>) => {
        if (path.length >= 1) {
          data.forEach((item: any) => {
            path.forEach((name: any) => {
              if (item.name === name && path.length === 1) {
                fileStr = item.content
              } else if (item.name === name && path.length > 1) {
                path.shift()
                searchPathFile(item.children, path)
              }
            })
          })
        }
      }
      searchPathFile(data, path)

      return fileStr
    },
    handleYamlStr(val: string) {
      return {
        doc: YAMLParser.parseDocument(val),
        ob: YAMLParser.parse(val)
      }
    },
    updateXmlFileValue(target: any, key: string, val?: string | number | boolean) {
      target.forEach((item: any) => {
        if (item.configuration) {
          item.configuration.forEach((group: any) => {
            if (
              group.property[0].name[0]["#text"] === key &&
              group.property[1].value
            ) {
              if (val) {
                group.property[1].value[0]["#text"] = val
                this.servicesHadoopYarnSiteKeys[key] = val
              } else {
                this.servicesHadoopYarnSiteKeys[key] = group.property[1].value[0]["#text"]
              }
            }
          })
        }
      })
    },
    buildXmlFile(target: any) {
      return xmlFormat(
        this.xmlBuilder.build(target),
        { indentation: '  ', collapseContent: true }
      )
    },
    updateChangedFile(file: { name: string, content: string }) {
      const updateFile = (data: any, file: { name: string, content: string }) => {
        data.forEach((item: any) => {
          if (item.name === file.name) {
            item.content = file.content
            const needToUpdateCurEditFile = item.full_path === this.curEditorSelectedKeys
  
            if (needToUpdateCurEditFile) {
              this.editorStates.file = item.content
            }
          } else {
            if (item.children) {
              updateFile(item.children, file)
            }
          }
        })
      }

      updateFile(this.originalData, file)
    },
    // conf file parser not done
    setServicesSparkDriverMemory(val: string) {

    },
    // conf file parser not done
    setServicesSparkExecutorMemory(val: string) {

    },
    setServicesHadoopNodemanagerResourceCpuVcores(val: string) {
      this.updateXmlFileValue(this.servicesHadoopYarnSiteOb, "yarn.nodemanager.resource.cpu-vcores", val)
      const file = {
        name: "yarn-site.xml",
        content: this.buildXmlFile(this.servicesHadoopYarnSiteOb)
      }
      this.updateChangedFile(file)
    },
    setServicesHadoopNodemanagerResourceMemoryMb(val: string) {
      this.updateXmlFileValue(this.servicesHadoopYarnSiteOb, "yarn.nodemanager.resource.memory-mb", val)
      const file = {
        name: "yarn-site.xml",
        content: this.buildXmlFile(this.servicesHadoopYarnSiteOb)
      }
      this.updateChangedFile(file)
    },
    setServicesPrometheusGlobalScrapeInterval(val: string) {
      this.servicesPrometheusOb.global.scrape_interval = val
      this.servicesPrometheusDoc.setIn(["global", "scrape_interval"], val)
      const file = {
        name: "prometheus.yaml",
        content: this.servicesPrometheusDoc.toString()
      }
      this.updateChangedFile(file)
    },
    setServicesGrafanaDatasourdcesType(val: string) {
      this.servicesGrafanaOb.datasources[0].type = val
      this.servicesGrafanaDoc.setIn(["datasources", 0, "type"], val)
      const file = {
        name: "datasource.yaml",
        content: this.servicesGrafanaDoc.toString()
      }
      this.updateChangedFile(file)
    },
    setClusterPrometheusEnable(val: boolean) {
      this.clusterConfigOb.PROMETHEUS.enable = val
      this.clusterConfigDoc.setIn(["PROMETHEUS", "enable"], val)
      const file = {
        name: "cluster-config.yaml",
        content: this.clusterConfigDoc.toString()
      }
      this.updateChangedFile(file)
    },
    setClusterGrafanaEnable(val: boolean) {
      this.clusterConfigOb.GRAFANA.enable = val
      this.clusterConfigDoc.setIn(["GRAFANA", "enable"], val)
      const file = {
        name: "cluster-config.yaml",
        content: this.clusterConfigDoc.toString()
      }
      this.updateChangedFile(file)
    },
    setClusterConfigHadoopHdfsDataNode(val: number) {
      this.clusterConfigOb.HADOOP.hdfs.datanode.replicas = val
      this.clusterConfigDoc.setIn(["HADOOP", "hdfs", "datanode", "replicas"], Number(val))
      const file = {
        name: "cluster-config.yaml",
        content: this.clusterConfigDoc.toString()
      }
      this.updateChangedFile(file)
    },
    getClusterConfigYamlSource(fileStr: string) {
      const clusterConfingYaml = this.handleYamlStr(fileStr)
      this.clusterConfigDoc = clusterConfingYaml.doc
      this.clusterConfigOb = clusterConfingYaml.ob
    },
    getSservicesPrometheusYamlSource(fileStr: string) {
      const servicesPrometheusYaml = this.handleYamlStr(fileStr)
      this.servicesPrometheusDoc = servicesPrometheusYaml.doc
      this.servicesPrometheusOb = servicesPrometheusYaml.ob
    },
    getServicesGrafanaYamlSource(fileStr: string) {
      const servicesGrafanaYaml = this.handleYamlStr(fileStr)
      this.servicesGrafanaDoc = servicesGrafanaYaml.doc
      this.servicesGrafanaOb = servicesGrafanaYaml.ob
    },
    updateExpandedKeys(val: Array<string | number | null | undefined>) {
      this.expandedKeys = val
    },
    updateCurTabIndex(val: number) {
      this.tabSelectedIndex = val
      this.router.push({ path: `/main/${this.getCurRoute}` })
    },
    updateMenuTreeSearchVal(val: string) {
      this.menuTreeSearchVal = val
    },
    updateConfigurationHadoop(val: boolean) {
      this.configuration.is_hadoop_enabled = val
    },
    updateConfigurationPrometheus(val: boolean) {
      this.configuration.is_prometheus_enabled = val
    },
    updateConfigurationGrafana(val: boolean) {
      this.configuration.is_grafana_enabled = val
    },
    updateConfigurationResDomain(val: string) {
      this.configurationRes.domain = val
      this.configurationRes.errors!.domain.isError = val.length === 0
      this.configurationRes.errors!.domain.errorRes = "欄位不得為空值"
    },
    updateConfigurationResNamespace(val: string) {
      this.configurationRes.namespace = val
      this.configurationRes.errors!.namespace.isError = val.length === 0
      this.configurationRes.errors!.namespace.errorRes = "欄位不得為空值"
    },
    updateConfigurationResReferenceImageStream(val: string) {
      this.configurationRes.referenceImageStream = val
      this.configurationRes.errors!.referenceImageStream.isError = val.length === 0
      this.configurationRes.errors!.referenceImageStream.errorRes = "欄位不得為空值"
    },
    jumpToTargetPos(val: { name: string, id: string }) {
      const editorTabIdx = this.tabList.findIndex((item: any) => item.id === "editorView")
      this.updateCurTabIndex(editorTabIdx)
      this.router.push({ path: `/main/${this.getCurRoute}` })

      const isFolder = val.name.split(".").length === 1
      this.expandedId = val.id

      if (!isFolder) {
        this.setEditFile([val.id])
      } else {
        this.curEditorSelectedKeys = val.id
      }
    },
    handleEditorViewData(data: Array<OriginalData>) {
      return data.map((item: any) => {
        delete item.content

        item.title = item.name
        item.key = item.full_path
        delete item.name
        delete item.full_path

        if (item.children && item.children.length !== 0) {
          this.handleEditorViewData(item.children)
        }
    
        return item
      })
    },
    setEditFile(val: Array<string>) {
      const isFolder = val[0].split("/").pop()?.split(".").length === 1
      this.curEditorSelectedKeys = val[0]

      if (!isFolder) {
        this.expandedId = this.curEditorSelectedKeys

        const getCurFileSuffix = (val: Array<string>) => {
          const targetFileName = val[0].split("/").pop()
  
          return targetFileName?.split(".").pop()
        }
  
        const searchMappingFile = (data: any) => {
          data.forEach((item: any) => {
            if (item && item.full_path !== val[0] && item.children) {
              searchMappingFile(item.children)
            }
  
            if (item && item.full_path === val[0]) {
              this.editorStates.file = item.content
              this.editorStates.lang = getCurFileSuffix(val)
            }
          })
        }
  
        searchMappingFile(this.originalData)
      } else {
        this.editorStates.file = ""
        this.editorStates.lang = ""
      }
    },
    fileChange() {
      this.updateCurEditFile(this.originalData)
    },
    updateCurEditFile(data: any) {
      data.forEach((item: any) => {
        if (
          this.curEditorSelectedKeys !== item.full_path &&
          item.children &&
          item.children.length > 0
        ) {
          this.updateCurEditFile(item.children)
        }

        if (this.curEditorSelectedKeys === item.full_path) {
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
    getCurDate() {
      const fullDate = new Date()
      const handleDateData = (val: number): string => val <= 9 ? `0${val}` : `${val}`

      const month = handleDateData(fullDate.getMonth() + 1)
      const date = handleDateData(fullDate.getDate())
      const hours = handleDateData(fullDate.getHours())
      const minutes = handleDateData(fullDate.getMinutes())
      const seconds = handleDateData(fullDate.getSeconds())

      return `${fullDate.getFullYear()}-${month}-${date}_${hours}-${minutes}-${seconds}`
    },
    async getCustomAutoCompleteList() {
      this.isLoadingIndicator = true

      try {
        const res = await axios.get("v1/beaver/keywords")

        if (res.data.result !== "failed") {
          this.customAutoCompleteList = res.data.keywords
          this.isLoadingIndicator = false
        } else throw new Error(res.data.reason)
      } catch(e) {
        console.log("error", e)
      }
    },
    async getConfigurationRes() {
      this.isLoadingIndicator = true

      try {
        const res = await axios.post("v1/beaver/init_cluster_config")

        if (res.data.result !== "failed") {
          const { domain, namespace, referenceImageStream } = res.data
          this.configurationRes.domain = domain
          this.configurationRes.namespace = namespace
          this.configurationRes.referenceImageStream = referenceImageStream

          this.isLoadingIndicator = false
          this.isOpenConfigSet = true
        } else throw new Error(res.data.reason)
      } catch(e) {
        console.log("error", e)
      }
    },
    async getK8sConnectedStatus() {
      this.isLoadingIndicator = true

      try {
        const res = await axios.get("v1/beaver/k8s_status")

        if (res.data.result !== "failed") {
          this.isK8sConnected = res.data.connected
          this.isLoadingIndicator = false
        } else {
          this.displayNotification(true, "alert", "K8S 連線失敗，請聯繫系統管理員", true,  5000)
          throw new Error(res.data.reason)
        }
      } catch(e) {
        console.log("error", e)
      }
    },
    async getEditorViewData() {
      this.isLoadingIndicator = true

      const cloneConfigurationRes = this.deepCloneData(this.configurationRes)
      delete cloneConfigurationRes.errors

      try {
        const res = await axios.post(
          "v1/beaver/init_service_configs",
          { ...this.configuration, ...cloneConfigurationRes }
        )

        if (res.data.result !== "failed") {
          this.originalData = res.data.children
          console.log("originData", this.originalData)
          this.getRenderViewData(this.originalData)

          const copyOriginData = this.deepCloneData(this.originalData)

          const clusterConfigYamlStr = copyOriginData.filter((item: any) => item.name === "cluster-config.yaml")[0].content
          this.getClusterConfigYamlSource(clusterConfigYamlStr)
          // console.log("clusterOb", this.clusterConfigOb)

          const servicesPrometheusYamlStr = this.getPathFile(copyOriginData, ["services", "prometheus", "prometheus", "prometheus.yaml"])
          this.getSservicesPrometheusYamlSource(servicesPrometheusYamlStr)
          // console.log("servicesPrometheusOb", this.servicesPrometheusOb)

          const servicesGrafanaYamlStr = this.getPathFile(copyOriginData, ["services", "grafana", "datasource.yaml"])
          this.getServicesGrafanaYamlSource(servicesGrafanaYamlStr)
          // console.log("servicesGrafanaOb", this.servicesGrafanaOb)

          const servicesHadoopYarnSiteXmlString = this.getPathFile(copyOriginData, ["services", "hadoop", "yarn-site.xml"])
          this.servicesHadoopYarnSiteOb = this.xmlParser.parse(servicesHadoopYarnSiteXmlString)
          // console.log("servicesHadoopYarnSiteOb", this.servicesHadoopYarnSiteOb)

          const editorTabIdx = this.tabList.findIndex((item: any) => item.id === "serviceSetting")
          this.updateCurTabIndex(editorTabIdx)
          this.router.push({ path: `/main/${this.getCurRoute}` })

          this.tabList.forEach(item => {
            if (item.id !== "startView") {
              item.isEnabled = true
            }
          })

          this.isLoadingIndicator = false
          this.isOpenConfigSet = false
        } else {
          this.isLoadingIndicator = false
          this.displayNotification(true, "alert", "叢集設定有誤，請確認您具有權限，或是設定值有無錯誤", true, 5000)
        }
      } catch(e) {
        console.log("error", e)
      }
    },
    async getDownloadFile() {
      const zip = new JSZip()
      const beaverResultFolder = zip.folder(`BeaverConfigs_${this.getCurDate()}`)

      const createResultStructure = (data: Array<any>, rootFolder: any) => {
        let folderStructure

        data.forEach((item: any) => {
          const isFolder = item.name.split('.').length === 1

          if (isFolder) {
            folderStructure = rootFolder?.folder(item.name)

            if (!item.content) {
              createResultStructure(item.children, folderStructure)
            } else {
              item.children.forEach((file: any) => {
                rootFolder?.file(file.name, file.content)
              })
            }
          } else {
            folderStructure = rootFolder?.file(item.name, item.content)
          }
        })
      }

      createResultStructure(this.originalData, beaverResultFolder)

      zip.generateAsync({ type: "blob" }).then((content) => {
        let link = document.createElement("a")
        link.style.display = "none"
        link.href = window.URL.createObjectURL(content)
        link.setAttribute("download", `BeaverConfigs_${this.getCurDate()}.zip`)
        document.body.appendChild(link)
        link.click()
      })
    },
    async uploadUserFile(files: any): Promise<boolean> {
      try {
        const fd = new FormData()
        fd.append("file", files.file)
        console.log(`try to upload ${files}`)
        const res = await axios.post("v1/beaver/upload", fd, {
          timeout: 120 * 1000,
          headers: { "Content-Type": "multipart/form-data" }
        })

        if (res.status === 200) {
          console.log("OK, upload completed")
          this.originalData = res.data.children[0].children
          this.getRenderViewData(this.originalData)

          this.tabList.forEach(item => {
            if (item.id !== "startView") {
              item.isEnabled = true
            }
          })

          const editorTabIdx = this.tabList.findIndex((item: any) => item.id === "serviceSetting")
          this.updateCurTabIndex(editorTabIdx)
          this.router.push({ path: `/main/${this.getCurRoute}` })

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
    deepCloneData(data: any) {
      return JSON.parse(JSON.stringify(data))
    },
    getRenderViewData(data: Array<OriginalData>) {
      const editorData = this.deepCloneData(data)
      // const overviewData = this.deepCloneData(data)
      this.editorMenuTreeData = this.handleEditorViewData(editorData)
      // this.handleOverviewData(overviewData)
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
    // upload zip and gets the shared link
    async getSharedLink(): Promise<boolean> {
      this.isLoadingIndicator = true
      const zip = new JSZip()
      const beaverResultFolder = zip.folder(`BeaverConfigs_${this.getCurDate()}`)

      const createResultStructure = (data: Array<any>, rootFolder: any) => {
        let folderStructure

        data.forEach((item: any) => {
          const isFolder = item.name.split('.').length === 1

          if (isFolder) {
            folderStructure = rootFolder?.folder(item.name)

            if (!item.content) {
              createResultStructure(item.children, folderStructure)
            } else {
              item.children.forEach((file: any) => {
                rootFolder?.file(file.name, file.content)
              })
            }
          } else {
            folderStructure = rootFolder?.file(item.name, item.content)
          }
        })
      }

      createResultStructure(this.originalData, beaverResultFolder)
      const zipArchive = await zip.generateAsync({ type: "blob", compression: "STORE", platform: "UNIX" });
      if(zipArchive){
        const fd = new FormData()
        const filename = `BeaverConfigs_${this.getCurDate()}.zip`
        fd.append("file", zipArchive, filename)
        console.log(`try to upload ${filename}`)
        const res = await axios.post<{result:string, url:string}>("v1/beaver/generate_download_url", fd, {
          timeout: 120 * 1000,
          headers: { "Content-Type": "multipart/form-data" }
        })
        
        if (res.status == 200) {
          this.generatedUrl = res.data.url
          this.generatedSnippet = `curl -L '${res.data.url}' | tar -xz`
          this.isLoadingIndicator = false
          return true
        }else{
          console.error("error", res)
        }
      }
      this.isLoadingIndicator = false
      return false
    }
  },
  getters: {
    getCurTabName(): string {
      return this.tabList[this.tabSelectedIndex].id
    },
    getCurRoute(): string {
      const target = viewStacks.find(item => item.displayName === this.getCurTabName)

      if (target) {
        return target.path
      } else {
        return ""
      }
    },
    configurationIsPass(): boolean {
      let isPass = false
      const ary = []
      const configurationHasEmpty =
        this.configurationRes.errors.domain.isError ||
        this.configurationRes.errors.namespace.isError ||
        this.configurationRes.errors.referenceImageStream.isError

      if (this.isK8sConnected) {
        for (const value of Object.values(this.configuration)) {
          ary.push(value)
        }

        const hasSelectService = ary.some(item => item)

        isPass = hasSelectService && !configurationHasEmpty
      } else {
        isPass = !configurationHasEmpty
      }

      return isPass
    }
  }
})