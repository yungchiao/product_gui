import { markRaw } from 'vue'
import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'
import JSZip from 'jszip'
import { useRouter, Router } from 'vue-router'
import { viewStacks } from '../router'
import { copyFileSync } from 'fs'
import YAMLParser from 'yaml'
import fastXMLParser from 'fast-xml-parser'
import xmlFormat from 'xml-formatter'
import {
  HadoopSpark,
  HadoopHive,
  HadoopYarn,
  HadoopHdfs,
  Prometheus,
  Grafana
} from '../components/serviceSettingModals'
import getValidator, { type ErrorDetail } from '../../../../common/frontend/src/validator'

type ServiceSettingModalComponentMap = {
  "HadoopSpark": typeof HadoopSpark,
  "HadoopHive": typeof HadoopHive,
  "HadoopYarn": typeof HadoopYarn,
  "HadoopHdfs": typeof HadoopHdfs,
  "Prometheus": typeof Prometheus,
  "Grafana": typeof Grafana
}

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

type YamlFileSource = {
  doc: any,
  ob: any,
  full_path: string
}

type ClusterConfig = YamlFileSource & ClusterConfigErrors
type ClusterConfigErrors = {
  errors: {
    datanode: ErrorDetail
  }
}

type XmlFileSource = {
  array: Array<any>,
  full_path: string
}

type XmlFilesKeys =
  ServicesHadoopYarnSiteKeys["keys"] &
  ServicesHadoopHdfsSiteKeys["keys"] &
  ServicesHadoopMapredSiteKeys["keys"] &
  ServicesHiveHiveSiteKeys["keys"]

type ServicesHadoopYarnSite =
  XmlFileSource &
  ServicesHadoopYarnSiteKeys &
  ServicesHadoopYarnSiteErrors

type ServicesHadoopHdfsSite = XmlFileSource & ServicesHadoopHdfsSiteKeys
type ServicesHadoopMapredSite = XmlFileSource & ServicesHadoopMapredSiteKeys
type ServicesHiveHiveSite = XmlFileSource & ServicesHiveHiveSiteKeys

type ServicesHadoopYarnSiteKeys = {
  keys: {
    "yarn.nodemanager.resource.cpu-vcores": string,
    "yarn.nodemanager.resource.memory-mb": string,
    "yarn.scheduler.maximum-allocation-mb": string,
    "yarn.scheduler.minimum-allocation-mb": string
  }
}

type ServicesHadoopHdfsSiteKeys = {
  keys: {
    "dfs.replication": string,
  }
}

type ServicesHadoopMapredSiteKeys = {
  keys: {
    "yarn.app.mapreduce.am.resource.mb": string,
    "mapreduce.map.memory.mb": string
  }
}

type ServicesHiveHiveSiteKeys = {
  keys: {
    "javax.jdo.option.ConnectionUserName": string,
    "javax.jdo.option.ConnectionPassword": string,
    "hive.execution.engine": string
  }
}

type ServicesHadoopYarnSiteErrors = {
  errors: {
    cpuVcores: ErrorDetail
  }
}

type ExecutionEngineList = {
  name: "mr" | "tez" | "spark"
}

type SparkMasterList = {
  name: "yarn"
}

type SettingsReviewList = {
  // yaml
  "scrape_interval": "",
  "evaluation_interval": "",
  "datasourcesType": "",
  "datasourcesAccess": "",
  "datasourcesEditable": "",
  // xml
  "dfs.replication": "",
  "yarn.app.mapreduce.am.resource.mb": "",
  "mapreduce.map.memory.mb": "",
  "yarn.nodemanager.resource.cpu-vcores": "",
  "yarn.nodemanager.resource.memory-mb": "",
  "yarn.scheduler.maximum-allocation-mb": "",
  "yarn.scheduler.minimum-allocation-mb": "",
  "javax.jdo.option.ConnectionUserName": "",
  "javax.jdo.option.ConnectionPassword": "",
  "hive.execution.engine": "",
}

type Beaver = {
  router: Router,
  isLoadingIndicator: boolean,
  tabSelectedIndex: number,
  isNotificationVisible: boolean,
  notificationMessage: string,
  notificationType: "normal" | "alert",
  isOpenConfigSet: boolean,
  isOpenServiceSettingReview: boolean,
  configurationRes: ConfigurationRes,
  menuTreeSearchVal: string,
  expandedId: string,
  expandedKeys: Array<string | number | null | undefined>,
  originalData: Array<OriginalData>,
  editorMenuTreeData: Array<EditorMenuTreeData>,
  customAutoCompleteList: Readonly<Array<string>>,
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
  isOpenServiceSettingModal: boolean,
  serviceSettingModalName: string,
  serviceSettingModalDes: string,
  serviceSettingModalComponent: any
  serviceSettingModalComponentMap: ServiceSettingModalComponentMap,
  xmlParser: fastXMLParser.XMLParser,
  xmlBuilder: fastXMLParser.XMLBuilder,
  clusterConfig: ClusterConfig,
  servicesPrometheus: YamlFileSource
  servicesGrafana: YamlFileSource,
  servicesHadoopYarnSite: ServicesHadoopYarnSite,
  servicesHadoopHdfsSite: ServicesHadoopHdfsSite,
  servicesHadoopMapredSite: ServicesHadoopMapredSite,
  servicesHiveHiveSite: ServicesHiveHiveSite,
  executionEngineList: Readonly<Array<ExecutionEngineList>>,
  executionEngineListActiveIndex: number,
  sparkMasterList: Readonly<Array<SparkMasterList>>,
  sparkMasterListActiveIndex: number,
  settingsReviewList: SettingsReviewList
}

export const useBeaverStore = defineStore('beaver', {
  state: (): Beaver => ({
    router: useRouter(),
    isLoadingIndicator: false,
    tabSelectedIndex: 0,
    isNotificationVisible: false,
    notificationMessage: "",
    notificationType: "normal",
    isOpenConfigSet: false,
    isOpenServiceSettingReview: false,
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
    isOpenServiceSettingModal: false,
    serviceSettingModalName: "",
    serviceSettingModalDes: "",
    serviceSettingModalComponent: null,
    serviceSettingModalComponentMap: {
      "HadoopSpark": markRaw(HadoopSpark),
      "HadoopHive": markRaw(HadoopHive),
      "HadoopYarn": markRaw(HadoopYarn),
      "HadoopHdfs": markRaw(HadoopHdfs),
      "Prometheus": markRaw(Prometheus),
      "Grafana": markRaw(Grafana)
    },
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
    executionEngineList: [
      { name: "mr" },
      { name: "tez" },
      { name: "spark" }
    ],
    executionEngineListActiveIndex: 0,
    sparkMasterList: [
      { name: "yarn" }
    ],
    sparkMasterListActiveIndex: 0,
    // yaml
    clusterConfig: {
      doc: {},
      ob: {},
      full_path: "",
      errors: {
        datanode: {
          isError: false,
          errorRes: ""
        }
      }
    },
    servicesPrometheus: {
      doc: {},
      ob: {},
      full_path: ""
    },
    servicesGrafana: {
      doc: {},
      ob: {},
      full_path: ""
    },
    // xml
    servicesHadoopYarnSite: {
      array: [],
      keys: {
        "yarn.nodemanager.resource.cpu-vcores": "",
        "yarn.nodemanager.resource.memory-mb": "",
        "yarn.scheduler.maximum-allocation-mb": "",
        "yarn.scheduler.minimum-allocation-mb": ""
      },
      full_path: "",
      errors: {
        cpuVcores: {
          isError: false,
          errorRes: ""
        }
      }
    },
    servicesHadoopHdfsSite: {
      array: [],
      keys: {
        "dfs.replication": "",
      },
      full_path: ""
    },
    servicesHadoopMapredSite: {
      array: [],
      keys: {
        "yarn.app.mapreduce.am.resource.mb": "",
        "mapreduce.map.memory.mb": ""
      },
      full_path: ""
    },
    servicesHiveHiveSite: {
      array: [],
      keys: {
        "javax.jdo.option.ConnectionUserName": "",
        "javax.jdo.option.ConnectionPassword": "",
        "hive.execution.engine": ""
      },
      full_path: ""
    },
    settingsReviewList: {
      // yaml
      "scrape_interval": "",
      "evaluation_interval": "",
      "datasourcesType": "",
      "datasourcesAccess": "",
      "datasourcesEditable": "",
      // xml
      "dfs.replication": "",
      "yarn.app.mapreduce.am.resource.mb": "",
      "mapreduce.map.memory.mb": "",
      "yarn.nodemanager.resource.cpu-vcores": "",
      "yarn.nodemanager.resource.memory-mb": "",
      "yarn.scheduler.maximum-allocation-mb": "",
      "yarn.scheduler.minimum-allocation-mb": "",
      "javax.jdo.option.ConnectionUserName": "",
      "javax.jdo.option.ConnectionPassword": "",
      "hive.execution.engine": "",
    }
  }),
  actions: {
    updateGrafanaModalReview() {
      const servicesGrafanaYamlResult = this.getPathFile(this.originalData, ["services", "grafana", "datasource.yaml"])
      const ob = YAMLParser.parse(servicesGrafanaYamlResult.str)
      const { type, access, editable } = ob.datasources[0]
      this.settingsReviewList.datasourcesType = type
      this.settingsReviewList.datasourcesAccess = access
      this.settingsReviewList.datasourcesEditable = editable
    },
    updatePrometheusModalReview() {
      const servicesPrometheusYamlResult = this.getPathFile(this.originalData, ["services", "prometheus", "prometheus", "prometheus.yaml"])
      const ob = YAMLParser.parse(servicesPrometheusYamlResult.str)
      this.settingsReviewList.scrape_interval = ob.global.scrape_interval
      this.settingsReviewList.evaluation_interval = ob.global.evaluation_interval
    },
    updateHadoopHdfsModalReview() {
      const servicesHadoopHdfsSiteXmlResult = this.getPathFile(this.originalData, ["services", "hadoop", "hdfs-site.xml"])
      const servicesHadoopMapredSiteXmlResult = this.getPathFile(this.originalData, ["services", "hadoop", "mapred-site.xml"])
      const hdfsAry = this.xmlParser.parse(servicesHadoopHdfsSiteXmlResult.str)
      const mapredAry = this.xmlParser.parse(servicesHadoopMapredSiteXmlResult.str)

      this.updateXmlFileReview(hdfsAry, ["dfs.replication"])
      this.updateXmlFileReview(mapredAry,[
        "yarn.app.mapreduce.am.resource.mb",
        "mapreduce.map.memory.mb"
        ]
      )
    },
    updateHadoopYarnModalReview() {
      const servicesHadoopYarnSiteXmlResult = this.getPathFile(this.originalData, ["services", "hadoop", "yarn-site.xml"])
      const ary = this.xmlParser.parse(servicesHadoopYarnSiteXmlResult.str)

      this.updateXmlFileReview(ary,
        [
          "yarn.nodemanager.resource.cpu-vcores",
          "yarn.nodemanager.resource.memory-mb",
          "yarn.scheduler.maximum-allocation-mb",
          "yarn.scheduler.minimum-allocation-mb"
        ]
      )
    },
    updateHadoopHiveModalReview() {
      const servicesHiveHiveSiteXmlResult = this.getPathFile(this.originalData, ["services", "hive", "hive-site.xml"])
      const ary = this.xmlParser.parse(servicesHiveHiveSiteXmlResult.str)

      this.updateXmlFileReview(ary,
        [
          "javax.jdo.option.ConnectionUserName",
          "javax.jdo.option.ConnectionPassword",
          "hive.execution.engine"
        ]
      )
    },
    getPathFile(data: Array<any>, path: Array<string>) {
      const fileResult = {
        str: "",
        full_path: ""
      }

      const searchPathFile = (data: Array<any>, path: Array<string>) => {
        if (path.length >= 1) {
          data.forEach((item: any) => {
            path.forEach((name: any) => {
              if (item.name === name && path.length === 1) {
                fileResult.str = item.content
                fileResult.full_path = item.full_path
              } else if (item.name === name && path.length > 1) {
                path.shift()
                searchPathFile(item.children, path)
              }
            })
          })
        }
      }
      searchPathFile(data, path)

      return fileResult
    },
    handleYamlStr(val: string) {
      return {
        doc: YAMLParser.parseDocument(val),
        ob: YAMLParser.parse(val)
      }
    },
    assignYamlFileSource(target: any, targetFile: { str: string, full_path: string }) {
      const { doc, ob } = this.handleYamlStr(targetFile.str)
      target.doc = doc
      target.ob = ob
      target.full_path = targetFile.full_path
    },
    assignXmlFileSource(target: any, targetFile: { str: string, full_path: string }) {
      target.array = this.xmlParser.parse(targetFile.str)
      target.full_path = targetFile.full_path
    },
    // ServiceSetting頁面初始化時綁定各個可以編輯的xml file裡的key value
    initXmlFileValue(target: any, keys: Array<keyof XmlFilesKeys>) {
      target.array.forEach((item: any) => {
        if (item.configuration) {
          item.configuration.forEach((group: any) => {
            keys.forEach((key: keyof XmlFilesKeys) => {
              if (
                group.property[0].name[0]["#text"] === key &&
                group.property[1].value[0]
              ) {
                target.keys[key] = group.property[1].value[0]["#text"]
              }
            })
          })
        }
      })
    },
    // 更新單一xml file的key value
    updateXmlFileValue(target: any, key: keyof XmlFilesKeys, val: string | number | boolean) {
      target.array.forEach((item: any) => {
        if (item.configuration) {
          item.configuration.forEach((group: any) => {
            if (
              group.property[0].name[0]["#text"] === key &&
              group.property[1].value[0]
            ) {
              target.keys[key] = val
              group.property[1].value[0]["#text"] = val
            }
          })
        }
      })
    },
    // 更新review page的key value
    updateXmlFileReview(fileAry: any, keys: Array<keyof SettingsReviewList>) {
      fileAry.forEach((item: any) => {
        keys.forEach((key: keyof SettingsReviewList) => {
          if (item.configuration) {
            item.configuration.forEach((group: any) => {
              if (
                group.property[0].name[0]["#text"] === key &&
                group.property[1].value[0]
              ) {
                this.settingsReviewList[key] = group.property[1].value[0]["#text"]
              }
            })
          }
        })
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
    // Hadoop/Spark modal methods(conf)
    setServicesSparkDriverMemory(val: string) {

    },
    setServicesSparkExecutorMemory(val: string) {

    },
    setSparkMasterListActiveIndex(val: number) {
      this.sparkMasterListActiveIndex = val
    },
    updateSparkMasterType(val: { name: string, index: number }) {
      this.setSparkMasterListActiveIndex(val.index)
    },
    // Hadoop/HDFS modal methods(xml)
    saveServicesHdfsModalSetting() {
      const hdfsFile = {
        name: "hdfs-site.xml",
        content: this.buildXmlFile(this.servicesHadoopHdfsSite.array)
      }
      const mapredFile = {
        name: "mapred-site.xml",
        content: this.buildXmlFile(this.servicesHadoopMapredSite.array)
      }
      this.updateChangedFile(hdfsFile)
      this.updateChangedFile(mapredFile)
      this.updateHadoopHdfsModalReview()
    },
    updateServicesHadoopHdfsSiteDfsReplication(val: string) {
      this.updateXmlFileValue(this.servicesHadoopHdfsSite, "dfs.replication", val)
    },
    updateServicesHadoopMapredSiteYarnAppMapreduceAmResourceMb(val: string) {
      this.updateXmlFileValue(this.servicesHadoopMapredSite, "yarn.app.mapreduce.am.resource.mb", val)
    },
    updateServicesHadoopMapredSiteMapreduceMapMemoryMb(val: string) {
      this.updateXmlFileValue(this.servicesHadoopMapredSite, "mapreduce.map.memory.mb", val)
    },
    // Hadoop/Yarn modal methods(xml)
    saveServicesYarnModalSetting() {
      const file = {
        name: "yarn-site.xml",
        content: this.buildXmlFile(this.servicesHadoopYarnSite.array)
      }
      this.updateChangedFile(file)
      this.updateHadoopYarnModalReview()
    },
    setServicesHadoopYarnSiteNodemanagerResourceCpuVcores(val: string) {
      const errors = getValidator("NumberRange", { min: 1, max: 99 }).validate(val)
      this.servicesHadoopYarnSite.errors.cpuVcores.isError = errors.length > 0
      this.servicesHadoopYarnSite.errors.cpuVcores.errorRes = errors.map((e) => e.errorRes).join(",")

      this.updateXmlFileValue(this.servicesHadoopYarnSite, "yarn.nodemanager.resource.cpu-vcores", val)
      this.saveServicesYarnModalSetting()
    },
    setServicesHadoopYarnSiteNodemanagerResourceMemoryMb(val: string) {
      this.updateXmlFileValue(this.servicesHadoopYarnSite, "yarn.nodemanager.resource.memory-mb", val)
      this.saveServicesYarnModalSetting()
    },
    updateServicesHadoopYarnSiteNodemanagerResourceCpuVcores(val: string) {
      const errors = getValidator("NumberRange", { min: 1, max: 99 }).validate(val)
      this.servicesHadoopYarnSite.errors.cpuVcores.isError = errors.length > 0
      this.servicesHadoopYarnSite.errors.cpuVcores.errorRes = errors.map((e) => e.errorRes).join(",")

      this.updateXmlFileValue(this.servicesHadoopYarnSite, "yarn.nodemanager.resource.cpu-vcores", val)
    },
    updateServicesHadoopYarnSiteNodemanagerResourceMemoryMb(val: string) {
      this.updateXmlFileValue(this.servicesHadoopYarnSite, "yarn.nodemanager.resource.memory-mb", val)
    },
    updateServicesHadoopYarnSiteShedulerMaximumAllocationMb(val: string) {
      this.updateXmlFileValue(this.servicesHadoopYarnSite, "yarn.scheduler.maximum-allocation-mb", val)
    },
    updateServicesHadoopYarnSiteShedulerMinimumAllocationMb(val: string) {
      this.updateXmlFileValue(this.servicesHadoopYarnSite, "yarn.scheduler.minimum-allocation-mb", val)
    },
    // Hadoop/Hive modal methods(xml)
    saveServicesHiveModalSetting() {
      const file = {
        name: "hive-site.xml",
        content: this.buildXmlFile(this.servicesHiveHiveSite.array)
      }
      this.updateChangedFile(file)
      this.updateHadoopHiveModalReview()
    },
    updateServicesHiveHiveSiteJavaxJdoOptoinConnectionUserName(val: string) {
      this.updateXmlFileValue(this.servicesHiveHiveSite, "javax.jdo.option.ConnectionUserName", val)
    },
    updateServicesHiveHiveSiteJavaxJdoOptoinConnectionPassword(val: string) {
      this.updateXmlFileValue(this.servicesHiveHiveSite, "javax.jdo.option.ConnectionPassword", val)
    },
    setExecutionEngineListActiveIndex(val: number) {
      this.executionEngineListActiveIndex = val
    },
    setUploadExecutionEngineListActiveIndex() {
      const idx = this.executionEngineList
        .findIndex((item: { name: string }) =>
          item.name === this.servicesHiveHiveSite.keys['hive.execution.engine'])
      
      this.setExecutionEngineListActiveIndex(idx)
    },
    updateServicesHiveHiveSiteExecutionEngine(val: { name: string, index: number }) {
      this.setExecutionEngineListActiveIndex(val.index)
      this.updateXmlFileValue(this.servicesHiveHiveSite, "hive.execution.engine", val.name)
    },
    // Prometheus modal methods(yaml)
    saveServicesPrometheusModalSetting() {
      const file = {
        name: "prometheus.yaml",
        content: this.servicesPrometheus.doc.toString()
      }
      this.updateChangedFile(file)
      this.updatePrometheusModalReview()
    },
    updateServicesPrometheusGlobalScrapeInterval(val: string) {
      this.servicesPrometheus.ob.global.scrape_interval = val
      this.servicesPrometheus.doc.setIn(["global", "scrape_interval"], val)
    },
    setServicesPrometheusGlobalScrapeInterval(val: string) {
      this.servicesPrometheus.ob.global.scrape_interval = val
      this.servicesPrometheus.doc.setIn(["global", "scrape_interval"], val)
      this.saveServicesPrometheusModalSetting()
    },
    updateServicesPrometheusGlobalEvaluationInterval(val: string) {
      this.servicesPrometheus.ob.global.evaluation_interval = val
      this.servicesPrometheus.doc.setIn(["global", "evaluation_interval"], val)
    },
    // Grafana modal methods(yaml)
    saveServicesGrafanaModalSetting() {
      const file = {
        name: "datasource.yaml",
        content: this.servicesGrafana.doc.toString()
      }
      this.updateChangedFile(file)
      this.updateGrafanaModalReview()
    },
    updateServicesGrafanaDatasourcesType(val: string) {
      this.servicesGrafana.ob.datasources[0].type = val
      this.servicesGrafana.doc.setIn(["datasources", 0, "type"], val)
    },
    setServicesGrafanaDatasourcesType(val: string) {
      this.servicesGrafana.ob.datasources[0].type = val
      this.servicesGrafana.doc.setIn(["datasources", 0, "type"], val)
      this.saveServicesGrafanaModalSetting()
    },
    updateServicesGrafanaDatasourcesAccess(val: string) {
      this.servicesGrafana.ob.datasources[0].access = val
      this.servicesGrafana.doc.setIn(["datasources", 0, "access"], val)
    },
    updateServicesGrafanaDatasourcesEditable(val: boolean) {
      this.servicesGrafana.ob.datasources[0].editable = val
      this.servicesGrafana.doc.setIn(["datasources", 0, "editable"], val)
    },
    // cluster-config(yaml)
    setClusterPrometheusEnable(val: boolean) {
      this.clusterConfig.ob.PROMETHEUS.enable = val
      this.clusterConfig.doc.setIn(["PROMETHEUS", "enable"], val)
      const file = {
        name: "cluster-config.yaml",
        content: this.clusterConfig.doc.toString()
      }
      this.updateChangedFile(file)
    },
    setClusterGrafanaEnable(val: boolean) {
      this.clusterConfig.ob.GRAFANA.enable = val
      this.clusterConfig.doc.setIn(["GRAFANA", "enable"], val)
      const file = {
        name: "cluster-config.yaml",
        content: this.clusterConfig.doc.toString()
      }
      this.updateChangedFile(file)
    },
    setClusterConfigHadoopHdfsDataNode(val: number) {
      this.clusterConfig.ob.HADOOP.hdfs.datanode.replicas = val
      const errors = getValidator("NumberRange", { min: 1, max: 999 }).validate(val)
      this.clusterConfig.errors.datanode.isError = errors.length > 0
      this.clusterConfig.errors.datanode.errorRes = errors.map((e) => e.errorRes).join(",")
      this.clusterConfig.doc.setIn(["HADOOP", "hdfs", "datanode", "replicas"], Number(val))
      const file = {
        name: "cluster-config.yaml",
        content: this.clusterConfig.doc.toString()
      }
      this.updateChangedFile(file)
    },
    openServiceSettingModal(name: string, des: string, component: any) {
      this.isOpenServiceSettingModal = true
      this.serviceSettingModalName = name
      this.serviceSettingModalDes = des
      this.serviceSettingModalComponent = component
    },
    saveServiceSettingModalChange(type: string) {
      const settingSaveMap = {
        "Prometheus": this.saveServicesPrometheusModalSetting,
        "Grafana": this.saveServicesGrafanaModalSetting,
        "Hadoop/Hive": this.saveServicesHiveModalSetting,
        "Hadoop/Yarn": this.saveServicesYarnModalSetting,
        "Hadoop/HDFS": this.saveServicesHdfsModalSetting
      }

      for (const [modalType, save] of Object.entries(settingSaveMap)) {
        if (modalType === type) {
          save()
        }
      }

      this.isOpenServiceSettingModal = false
    },
    getSettingModalComponent(name: string) {
      for (const [key, com] of Object.entries(this.serviceSettingModalComponentMap)) {
        if (key === name) {
          return com
        }
      }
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
    setCurTabPos(name: string) {
      const targetIdx = this.tabList.findIndex((item: any) => item.id === name)
      this.updateCurTabIndex(targetIdx)
    },
    jumpToTargetPos(name: string) {
      this.setCurTabPos("editorView")

      const handlePath = (path: string) => {
        let pathAry = path.split("/")
        pathAry.pop()

        return pathAry.join("/")
      }

      const setExpandedIdAndKeys = (path: string) => {
        const newPath = handlePath(path)

        this.expandedId = newPath
        this.curEditorSelectedKeys = newPath
      }

      switch (name) {
        case "Prometheus":
          setExpandedIdAndKeys(this.servicesPrometheus.full_path)
          break
        case "Grafana":
          setExpandedIdAndKeys(this.servicesGrafana.full_path)
          break
        case "Hadoop/Hive":
          setExpandedIdAndKeys(this.servicesHiveHiveSite.full_path)
          break
        case "Hadoop/Yarn":
          setExpandedIdAndKeys(this.servicesHadoopYarnSite.full_path)
          break
        case "Hadoop/HDFS":
          setExpandedIdAndKeys(this.servicesHadoopHdfsSite.full_path)
          break
      }

      this.isOpenServiceSettingModal = false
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
    getInitSettingViewResult(data: Array<OriginalData>) {
      const copyOriginData = this.deepCloneData(data)

      const clusterConfigYamlResult = this.getPathFile(copyOriginData, ["cluster-config.yaml"])
      this.assignYamlFileSource(this.clusterConfig, clusterConfigYamlResult)
      // console.log("clusterConfig", this.clusterConfig)

      const servicesPrometheusYamlResult = this.getPathFile(copyOriginData, ["services", "prometheus", "prometheus", "prometheus.yaml"])
      this.assignYamlFileSource(this.servicesPrometheus, servicesPrometheusYamlResult)
      // console.log("servicesPrometheus", this.servicesPrometheus)

      const servicesGrafanaYamlResult = this.getPathFile(copyOriginData, ["services", "grafana", "datasource.yaml"])
      this.assignYamlFileSource(this.servicesGrafana, servicesGrafanaYamlResult)
      // console.log("servicesGrafana", this.servicesGrafana)

      const servicesHadoopYarnSiteXmlResult = this.getPathFile(copyOriginData, ["services", "hadoop", "yarn-site.xml"])
      this.assignXmlFileSource(this.servicesHadoopYarnSite, servicesHadoopYarnSiteXmlResult)
      // console.log("servicesHadoopYarnSite", this.servicesHadoopYarnSite)

      const servicesHiveHiveSiteXmlResult = this.getPathFile(copyOriginData, ["services", "hive", "hive-site.xml"])
      this.assignXmlFileSource(this.servicesHiveHiveSite, servicesHiveHiveSiteXmlResult)
      // console.log("servicesHiveHiveSite", this.servicesHiveHiveSite)

      const servicesHadoopHdfsSiteXmlResult = this.getPathFile(copyOriginData, ["services", "hadoop", "hdfs-site.xml"])
      this.assignXmlFileSource(this.servicesHadoopHdfsSite, servicesHadoopHdfsSiteXmlResult)
      // console.log("servicesHadoopHdfsSite", this.servicesHadoopHdfsSite)

      const servicesHadoopMapredSiteXmlResult = this.getPathFile(copyOriginData, ["services", "hadoop", "mapred-site.xml"])
      this.assignXmlFileSource(this.servicesHadoopMapredSite, servicesHadoopMapredSiteXmlResult)
      // console.log("servicesHadoopMapredSite", this.servicesHadoopMapredSite)
    },
    async getEditorViewData() {
      this.isLoadingIndicator = true

      const cloneConfigurationRes = this.deepCloneData(this.configurationRes)
      delete cloneConfigurationRes.errors

      try {
        const res = await axios.post(
          "v1/beaver/init_service_configs",
          { ...cloneConfigurationRes }
        )

        if (res.data.result !== "failed") {
          this.originalData = res.data.children
          console.log("originData", this.originalData)
          this.getEditorViewTreeMenuData(this.originalData)
          this.getInitSettingViewResult(this.originalData)
          this.setCurTabPos("serviceSetting")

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
    createResultStructure(data: Array<any>, rootFolder: any) {
      let folderStructure

      data.forEach((item: any) => {
        const isFolder = item.name.split('.').length === 1

        if (isFolder) {
          folderStructure = rootFolder?.folder(item.name)

          if (!item.content) {
            this.createResultStructure(item.children, folderStructure)
          } else {
            item.children.forEach((file: any) => {
              rootFolder?.file(file.name, file.content)
            })
          }
        } else {
          folderStructure = rootFolder?.file(item.name, item.content)
        }
      })
    },
    async getDownloadFile() {
      const zip = new JSZip()
      const beaverResultFolder = zip.folder(`BeaverConfigs_${this.getCurDate()}`)
      this.createResultStructure(this.originalData, beaverResultFolder)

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
          this.getEditorViewTreeMenuData(this.originalData)
          this.getInitSettingViewResult(this.originalData)

          this.tabList.forEach(item => {
            if (item.id !== "startView") {
              item.isEnabled = true
            }
          })
          this.setCurTabPos("serviceSetting")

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
    getEditorViewTreeMenuData(data: Array<OriginalData>) {
      this.editorMenuTreeData = this.handleEditorViewData(this.deepCloneData(data))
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
      this.createResultStructure(this.originalData, beaverResultFolder)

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
      const configurationHasEmpty =
        this.configurationRes.errors.domain.isError ||
        this.configurationRes.errors.namespace.isError ||
        this.configurationRes.errors.referenceImageStream.isError

      return !configurationHasEmpty
    },
    servicesHadoopYarnSiteHasError(): boolean {
      let errorKeys: Array<string> = []

      for (const [key, value] of Object.entries(this.servicesHadoopYarnSite.errors)) {
        if (value.isError) {
          errorKeys.push(key)
        }
      }

      return errorKeys.length > 0
    },
    clusterConfigHasError(): boolean {
      let errorKeys: Array<string> = []

      for (const [key, value] of Object.entries(this.clusterConfig.errors)) {
        if (value.isError) {
          errorKeys.push(key)
        }
      }

      return errorKeys.length > 0
    },
    servicesSettingHasError(): boolean {
      const allErrors = [
        this.servicesHadoopYarnSiteHasError,
        this.clusterConfigHasError
      ]

      return allErrors.some((item: boolean) => item)
    },
    getCurModalHasError(): boolean {
      switch (this.serviceSettingModalName) {
        case "Hadoop/Yarn":
          return this.servicesHadoopYarnSiteHasError
        default:
          return false
      }
    },
  }
})