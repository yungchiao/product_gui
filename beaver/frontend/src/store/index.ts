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
import confParser from 'conf-cfg-ini'
import { parse, serialize } from 'dotenv-parser-serializer';
import {
  HadoopSpark,
  HadoopHive,
  HadoopYarn,
  HadoopHdfs,
  Prometheus,
  Grafana,
  Kafka
} from '../components/serviceSettingModals'
import getValidator, { type ErrorDetail } from '../../../../common/frontend/src/validator'
import DateUtil from '../../../../common/frontend/src/utils/index'

// 全域tabID
const START_VIEW_ID = "startView"

// alertPopup component專用 //
// 警告的類型
type AlertTypes = "resetConfiguration" | ""

// 警告類型對應的tabIndex(選用)
type TabIndexOfAlertTypeMap = {
  resetConfiguration: 0
}

// 觸發警告的行為: 警告類型
type AlertModalTypeMap = {
  reopenStartView: "resetConfiguration"
}

type ServiceSettingModalComponentMap = {
  "HadoopSpark": typeof HadoopSpark,
  "HadoopHive": typeof HadoopHive,
  "HadoopYarn": typeof HadoopYarn,
  "HadoopHdfs": typeof HadoopHdfs,
  "Prometheus": typeof Prometheus,
  "Grafana": typeof Grafana,
  "Kafka": typeof Kafka
}

let _notificationCloseTimeoutId: number = NaN

type TabItemIds = "startView" | "serviceSetting" | "editorView"

type TabItem = {
  id: TabItemIds,
  name: "開始" | "服務設定" | "Beaver 進階設定",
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
  imagePullSecrets?: string,
  errors: {
    domain: ErrorDetail,
    namespace: ErrorDetail
    referenceImageStream: ErrorDetail,
    imagePullSecrets?: ErrorDetail
  }
}

type YamlFileSource = {
  doc: any,
  ob: any,
  full_path: string
}

type EnvFileSource = {
  ob: any,
  full_path: string
}

type ServicesPrometheus = YamlFileSource & ServicesPrometheusErrors
type ServicesPrometheusErrors = {
  errors: {
    scrapeInterval: ErrorDetail,
    evaluationInterval: ErrorDetail
  }
}

type ServicesGrafana = YamlFileSource & ServicesGrafanaErrors
type ServicesGrafanaErrors = {
  errors: {
    type: ErrorDetail,
    access: ErrorDetail
  }
}

type ServicesKafkaBroker = EnvFileSource & ServicesKafkaBrokerErrors
type ServicesKafkaBrokerErrors = {
  errors: {}
}

type ServicesKafkaZookeeper = EnvFileSource & ServicesKafkaZookeeperErrors
type ServicesKafkaZookeeperErrors = {
  errors: {}
}

type ServicesKafkaConnect = EnvFileSource & ServicesKafkaConnectErrors
type ServicesKafkaConnectErrors = {
  errors: {}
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

type ServicesHadoopHdfsSiteErrors = {
  errors: {
    dfsReplication: ErrorDetail
  }
}

type ServicesHadoopMapredSiteErrors = {
  errors: {
    mapreduceAmResourceMb: ErrorDetail,
    mapreduceMapMemoryMb: ErrorDetail
  }
}

type ServicesHadoopHdfsSite =
  XmlFileSource & ServicesHadoopHdfsSiteKeys & ServicesHadoopHdfsSiteErrors

type ServicesHadoopMapredSite =
  XmlFileSource & ServicesHadoopMapredSiteKeys & ServicesHadoopMapredSiteErrors

type ServicesHiveHiveSite =
  XmlFileSource & ServicesHiveHiveSiteKeys & ServicesHiveHiveSiteKeysErrors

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

type ServicesHiveHiveSiteKeysErrors = {
  errors: {
    userName: ErrorDetail,
    password: ErrorDetail,
    executionEngine: ErrorDetail
  }
}

type ServicesHadoopYarnSiteErrors = {
  errors: {
    cpuVcores: ErrorDetail,
    memoryMb: ErrorDetail
  }
}

type ExecutionEngineList = {
  name: "mr" | "tez" | "spark"
}

type ConfFileSource = {
  ob: any,
  full_path: string
}

type ServicesHadoopSparkSparkDefaultsErrors = {
  errors: {
    executorCores: ErrorDetail,
    driverMemory: ErrorDetail,
    executorMemory: ErrorDetail,
    sparkMaster: ErrorDetail
  }
}

type ServicesHadoopSparkSparkDefaults = ConfFileSource & ServicesHadoopSparkSparkDefaultsErrors

type SettingsReviewList = {
  // conf
  "spark.driver.memory": "",
  "spark.executor.cores": "",
  "spark.executor.memory": "",
  "spark.master": "",
  "spark.eventLog.enabled": ""
  // yaml
  "scrape_interval": "",
  "evaluation_interval": "",
  "datasourcesType": "",
  "datasourcesAccess": "",
  "datasourcesEditable": "",
  "kafkaBrokerNodes": "",
  "kafkaConnect": "",
  "kafkaRest": "",
  "kafkaSchemaRegistry": "",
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
  // env
  "kafkaZookeeperConnectString": "",
  "kafkaListenerSecurityProtocolMap": "",
  "kafkaTicktime": "",
  "kafkaSyncLimit": "",
  "kafkaInitLimit": "",
  "kafkaMaxClientCnxns": "",
  "kafkaAutoPurgeSnapRetainCount": "",
  "kafkaAutoPurgeInterval": ""
}

type EditorStates = {
  fileFullPath: string,
  fileContent: string,
  fileLang: string | undefined,
  themeStyle: "github" | "chrome" | "monokai"
}

type Beaver = {
  router: Router,
  alertModalTypeMap: AlertModalTypeMap,
  tabIndexOfAlertTypeMap: TabIndexOfAlertTypeMap,
  isOpenAlertModal: boolean,
  alertType: AlertTypes,
  curAlertTitle: string,
  curAlertDescription: string,
  isSetConfiguration: boolean,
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
  editorStates: EditorStates,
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
  confParser: any,
  envParser: any,
  envSerializer: any,
  clusterConfig: ClusterConfig,
  servicesPrometheus: ServicesPrometheus
  servicesGrafana: ServicesGrafana,
  servicesKafkaBroker: ServicesKafkaBroker,
  servicesKafkaZookeeper: ServicesKafkaZookeeper,
  servicesKafkaConnect: ServicesKafkaConnect,
  servicesHadoopYarnSite: ServicesHadoopYarnSite,
  servicesHadoopHdfsSite: ServicesHadoopHdfsSite,
  servicesHadoopMapredSite: ServicesHadoopMapredSite,
  servicesHiveHiveSite: ServicesHiveHiveSite,
  executionEngineList: Readonly<Array<ExecutionEngineList>>,
  executionEngineListActiveIndex: number,
  settingsReviewList: SettingsReviewList,
  servicesHadoopSparkSparkDefaults: ServicesHadoopSparkSparkDefaults
}

export const useBeaverStore = defineStore('beaver', {
  state: (): Beaver => ({
    router: useRouter(),
    alertModalTypeMap: {
      reopenStartView: "resetConfiguration"
    },
    tabIndexOfAlertTypeMap: {
      resetConfiguration: 0
    },
    alertType: "",
    isOpenAlertModal: false,
    curAlertTitle: "",
    curAlertDescription: "",
    isSetConfiguration: false,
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
      imagePullSecrets: "",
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
        },
        imagePullSecrets: {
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
      fileFullPath: "",
      fileContent: "",
      fileLang: "",
      themeStyle: "monokai"
    },
    editorLangIndex: 0,
    editorThemeIndex: 0,
    tabList: [
      {
        id: "startView",
        name: "開始",
        isEnabled: true
      },
      {
        id: "serviceSetting",
        name: "服務設定",
        isEnabled: false
      },
      {
        id: "editorView",
        name: "Beaver 進階設定",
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
      "Grafana": markRaw(Grafana),
      "Kafka": markRaw(Kafka)
    },
    confParser: new confParser({ defaultValue: "" }),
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
    envParser: parse,
    envSerializer: serialize,
    executionEngineList: [
      { name: "mr" },
      { name: "tez" },
      { name: "spark" }
    ],
    executionEngineListActiveIndex: 0,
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
      full_path: "",
      errors: {
        scrapeInterval: {
          isError: false,
          errorRes: ""
        },
        evaluationInterval: {
          isError: false,
          errorRes: ""
        }
      }
    },
    servicesGrafana: {
      doc: {},
      ob: {},
      full_path: "",
      errors: {
        type: {
          isError: false,
          errorRes: ""
        },
        access: {
          isError: false,
          errorRes: ""
        }
      }
    },
    // env
    servicesKafkaBroker: {
      ob: {},
      full_path: "",
      errors: {}
    },
    servicesKafkaZookeeper: {
      ob: {},
      full_path: "",
      errors: {}
    },
    servicesKafkaConnect: {
      ob: {},
      full_path: "",
      errors: {}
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
        },
        memoryMb: {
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
      full_path: "",
      errors: {
        dfsReplication: {
          isError: false,
          errorRes: ""
        }
      }
    },
    servicesHadoopMapredSite: {
      array: [],
      keys: {
        "yarn.app.mapreduce.am.resource.mb": "",
        "mapreduce.map.memory.mb": ""
      },
      full_path: "",
      errors: {
        mapreduceAmResourceMb: {
          isError: false,
          errorRes: ""
        },
        mapreduceMapMemoryMb: {
          isError: false,
          errorRes: ""
        },
      }
    },
    servicesHiveHiveSite: {
      array: [],
      keys: {
        "javax.jdo.option.ConnectionUserName": "",
        "javax.jdo.option.ConnectionPassword": "",
        "hive.execution.engine": ""
      },
      full_path: "",
      errors: {
        userName: {
          isError: false,
          errorRes: ""
        },
        password: {
          isError: false,
          errorRes: ""
        },
        executionEngine: {
          isError: false,
          errorRes: ""
        },
      }
    },
    // conf
    servicesHadoopSparkSparkDefaults: {
      ob: {},
      full_path: "",
      errors: {
        executorCores: {
          isError: false,
          errorRes: ""
        },
        driverMemory: {
          isError: false,
          errorRes: ""
        },
        executorMemory: {
          isError: false,
          errorRes: ""
        },
        sparkMaster: {
          isError: false,
          errorRes: ""
        }
      }
    },
    settingsReviewList: {
      // conf
      "spark.driver.memory": "",
      "spark.executor.cores": "",
      "spark.executor.memory": "",
      "spark.master": "",
      "spark.eventLog.enabled": "",
      // yaml
      "scrape_interval": "",
      "evaluation_interval": "",
      "datasourcesType": "",
      "datasourcesAccess": "",
      "datasourcesEditable": "",
      "kafkaBrokerNodes": "",
      "kafkaConnect": "",
      "kafkaRest": "",
      "kafkaSchemaRegistry": "",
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
      // env
      "kafkaZookeeperConnectString": "",
      "kafkaListenerSecurityProtocolMap": "",
      "kafkaTicktime": "",
      "kafkaSyncLimit": "",
      "kafkaInitLimit": "",
      "kafkaMaxClientCnxns": "",
      "kafkaAutoPurgeSnapRetainCount": "",
      "kafkaAutoPurgeInterval": ""
    }
  }),
  actions: {
    updateKafkaModalReview() {
      const servicesKafkaBrokerResult = this.getPathFile(this.originalData, ["services", "kafka", "broker.env"])
      const servicesKafkaZookeeperResult = this.getPathFile(this.originalData, ["services", "kafka", "zookeeper.env"])
      const clusterConfigYamlResult = this.getPathFile(this.originalData, ["cluster-config.yaml"])
      const brokerOb = this.envParser(servicesKafkaBrokerResult.str)
      const zookeeperOb = this.envParser(servicesKafkaZookeeperResult.str)
      const clusterConfigOb = YAMLParser.parse(clusterConfigYamlResult.str)

      const {
        KAFKA_ZOOKEEPER_CONNECT,
        KAFKA_LISTENER_SECURITY_PROTOCOL_MAP
      } = brokerOb

      const {
        ZOOKEEPER_TICK_TIME,
        ZOOKEEPER_SYNC_LIMIT,
        ZOOKEEPER_INIT_LIMIT,
        ZOOKEEPER_MAX_CLIENT_CNXNS,
        ZOOKEEPER_AUTOPURGE_SNAP_RETAIN_COUNT,
        ZOOKEEPER_AUTOPURGE_PURGE_INTERVAL
      } = zookeeperOb

      const { brokers, connect, rest, schema_registry } = clusterConfigOb.KAFKA

      this.settingsReviewList.kafkaZookeeperConnectString = KAFKA_ZOOKEEPER_CONNECT
      this.settingsReviewList.kafkaListenerSecurityProtocolMap = KAFKA_LISTENER_SECURITY_PROTOCOL_MAP
      this.settingsReviewList.kafkaTicktime = ZOOKEEPER_TICK_TIME
      this.settingsReviewList.kafkaSyncLimit = ZOOKEEPER_SYNC_LIMIT
      this.settingsReviewList.kafkaInitLimit = ZOOKEEPER_INIT_LIMIT
      this.settingsReviewList.kafkaMaxClientCnxns = ZOOKEEPER_MAX_CLIENT_CNXNS
      this.settingsReviewList.kafkaAutoPurgeSnapRetainCount = ZOOKEEPER_AUTOPURGE_SNAP_RETAIN_COUNT
      this.settingsReviewList.kafkaAutoPurgeInterval = ZOOKEEPER_AUTOPURGE_PURGE_INTERVAL
      this.settingsReviewList.kafkaConnect = connect.enable
      this.settingsReviewList.kafkaRest = rest.enable
      this.settingsReviewList.kafkaSchemaRegistry = schema_registry.enable
      this.settingsReviewList.kafkaBrokerNodes = brokers.brokers.replicas
    },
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
    updateHadoopSparkModalReview() {
      const servicesSparkSparkDefaultConfResult = this.getPathFile(this.originalData, ["services", "spark", "spark-defaults.conf"])
      const ob = this.confParser.decode(servicesSparkSparkDefaultConfResult.str)

      for (const [key, value] of Object.entries(ob) as any) {
        this.settingsReviewList[key as keyof SettingsReviewList] = value
      }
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
    assignConfFileSource(target: any, targetFile: { str: string, full_path: string }) {
      const { str, full_path } = targetFile
      this.confParser.options.lineEnding = this.confParser.detectLineEnding(str)
      target.ob = this.confParser.decode(str)
      target.full_path = full_path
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
    assignEnvFileSource(target: any, targetFile: { str: string, full_path: string }) {
      const { str, full_path } = targetFile
      target.ob = this.envParser(str, { extractDescriptions: true })
      target.full_path = full_path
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
    updateChangedFileInServiceSetting(file: { name: string, content: string }) {
      const updateFile = (data: any, file: { name: string, content: string }) => {
        data.forEach((item: any) => {
          if (item.name === file.name) {
            item.content = file.content
            const needToUpdateCurEditFile = this.editorStates.fileFullPath === item.full_path

            if (needToUpdateCurEditFile) {
              this.editorStates.fileContent = item.content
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
    saveServicesSparkSparkDefaultsModal() {
      const file = {
        name: "spark-defaults.conf",
        content: this.confParser.encode(this.servicesHadoopSparkSparkDefaults.ob)
      }

      this.updateChangedFileInServiceSetting(file)
      this.updateHadoopSparkModalReview()
    },
    setServicesSparkSparkDefaultsDriverMemory(val: string) {
      this.servicesHadoopSparkSparkDefaults.ob['spark.driver.memory'] = val
      const errors = getValidator("RequiredField").validate(val)
      this.servicesHadoopSparkSparkDefaults.errors.driverMemory.isError = errors.length > 0
      this.servicesHadoopSparkSparkDefaults.errors.driverMemory.errorRes = errors.map((e) => e.errorRes).join(",")
      this.saveServicesSparkSparkDefaultsModal()
    },
    setServicesSparkSparkDefaultExecutorMemory(val: string) {
      this.servicesHadoopSparkSparkDefaults.ob['spark.executor.memory'] = val
      const errors = getValidator("RequiredField").validate(val)
      this.servicesHadoopSparkSparkDefaults.errors.executorMemory.isError = errors.length > 0
      this.servicesHadoopSparkSparkDefaults.errors.executorMemory.errorRes = errors.map((e) => e.errorRes).join(",")
      this.saveServicesSparkSparkDefaultsModal()
    },
    updateServicesSparkSparkDefaultDriverMemory(val: string) {
      this.servicesHadoopSparkSparkDefaults.ob["spark.driver.memory"] = val
      const errors = getValidator("RequiredField").validate(val)
      this.servicesHadoopSparkSparkDefaults.errors.driverMemory.isError = errors.length > 0
      this.servicesHadoopSparkSparkDefaults.errors.driverMemory.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    updateServicesSparkSparkDefaultsExecutorCores(val: string) {
      this.servicesHadoopSparkSparkDefaults.ob["spark.executor.cores"] = val
      const errors = getValidator("RequiredField").validate(val).concat(getValidator("NumberRange", { min: 1, max: 99 }).validate(val))
      this.servicesHadoopSparkSparkDefaults.errors.executorCores.isError = errors.length > 0
      this.servicesHadoopSparkSparkDefaults.errors.executorCores.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    updateServicesSparkSparkDefaultsExecutorMemory(val: string) {
      this.servicesHadoopSparkSparkDefaults.ob["spark.executor.memory"] = val
      const errors = getValidator("RequiredField").validate(val)
      this.servicesHadoopSparkSparkDefaults.errors.executorMemory.isError = errors.length > 0
      this.servicesHadoopSparkSparkDefaults.errors.executorMemory.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    updateServicesSparkSparkDefaultsSparkMaster(val: string) {
      this.servicesHadoopSparkSparkDefaults.ob["spark.master"] = val
      const errors = getValidator("RequiredField").validate(val)
      this.servicesHadoopSparkSparkDefaults.errors.sparkMaster.isError = errors.length > 0
      this.servicesHadoopSparkSparkDefaults.errors.sparkMaster.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    updateServicesSparkSparkDefaultsEventLog(val: boolean) {
      this.servicesHadoopSparkSparkDefaults.ob["spark.eventLog.enabled"] = val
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
      this.updateChangedFileInServiceSetting(hdfsFile)
      this.updateChangedFileInServiceSetting(mapredFile)
      this.updateHadoopHdfsModalReview()
    },
    updateServicesHadoopHdfsSiteDfsReplication(val: string) {
      const errors = getValidator("RequiredField").validate(val)
      this.servicesHadoopHdfsSite.errors.dfsReplication.isError = errors.length > 0
      this.servicesHadoopHdfsSite.errors.dfsReplication.errorRes = errors.map((e) => e.errorRes).join(",")
      this.updateXmlFileValue(this.servicesHadoopHdfsSite, "dfs.replication", val)
    },
    updateServicesHadoopMapredSiteYarnAppMapreduceAmResourceMb(val: string) {
      const errors = getValidator("RequiredField").validate(val)
      this.servicesHadoopMapredSite.errors.mapreduceAmResourceMb.isError = errors.length > 0
      this.servicesHadoopMapredSite.errors.mapreduceAmResourceMb.errorRes = errors.map((e) => e.errorRes).join(",")
      this.updateXmlFileValue(this.servicesHadoopMapredSite, "yarn.app.mapreduce.am.resource.mb", val)
    },
    updateServicesHadoopMapredSiteMapreduceMapMemoryMb(val: string) {
      const errors = getValidator("RequiredField").validate(val)
      this.servicesHadoopMapredSite.errors.mapreduceMapMemoryMb.isError = errors.length > 0
      this.servicesHadoopMapredSite.errors.mapreduceMapMemoryMb.errorRes = errors.map((e) => e.errorRes).join(",")
      this.updateXmlFileValue(this.servicesHadoopMapredSite, "mapreduce.map.memory.mb", val)
    },
    // Hadoop/Yarn modal methods(xml)
    saveServicesYarnModalSetting() {
      const file = {
        name: "yarn-site.xml",
        content: this.buildXmlFile(this.servicesHadoopYarnSite.array)
      }
      this.updateChangedFileInServiceSetting(file)
      this.updateHadoopYarnModalReview()
    },
    setServicesHadoopYarnSiteNodemanagerResourceCpuVcores(val: string) {
      const errors = getValidator("RequiredField").validate(val).concat(getValidator("NumberRange", { min: 1, max: 99 }).validate(val))
      this.servicesHadoopYarnSite.errors.cpuVcores.isError = errors.length > 0
      this.servicesHadoopYarnSite.errors.cpuVcores.errorRes = errors.map((e) => e.errorRes).join(",")

      this.updateXmlFileValue(this.servicesHadoopYarnSite, "yarn.nodemanager.resource.cpu-vcores", val)
      this.saveServicesYarnModalSetting()
    },
    setServicesHadoopYarnSiteNodemanagerResourceMemoryMb(val: string) {
      this.updateXmlFileValue(this.servicesHadoopYarnSite, "yarn.nodemanager.resource.memory-mb", val)
      const errors = getValidator("RequiredField").validate(val)
      this.servicesHadoopYarnSite.errors.memoryMb.isError = errors.length > 0
      this.servicesHadoopYarnSite.errors.memoryMb.errorRes = errors.map((e) => e.errorRes).join(",")
      this.saveServicesYarnModalSetting()
    },
    updateServicesHadoopYarnSiteNodemanagerResourceCpuVcores(val: string) {
      const errors = getValidator("RequiredField").validate(val).concat(getValidator("NumberRange", { min: 1, max: 99 }).validate(val))
      this.servicesHadoopYarnSite.errors.cpuVcores.isError = errors.length > 0
      this.servicesHadoopYarnSite.errors.cpuVcores.errorRes = errors.map((e) => e.errorRes).join(",")

      this.updateXmlFileValue(this.servicesHadoopYarnSite, "yarn.nodemanager.resource.cpu-vcores", val)
    },
    updateServicesHadoopYarnSiteNodemanagerResourceMemoryMb(val: string) {
      this.updateXmlFileValue(this.servicesHadoopYarnSite, "yarn.nodemanager.resource.memory-mb", val)
      const errors = getValidator("RequiredField").validate(val)
      this.servicesHadoopYarnSite.errors.memoryMb.isError = errors.length > 0
      this.servicesHadoopYarnSite.errors.memoryMb.errorRes = errors.map((e) => e.errorRes).join(",")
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
      this.updateChangedFileInServiceSetting(file)
      this.updateHadoopHiveModalReview()
    },
    updateServicesHiveHiveSiteJavaxJdoOptoinConnectionUserName(val: string) {
      this.updateXmlFileValue(this.servicesHiveHiveSite, "javax.jdo.option.ConnectionUserName", val)
      const errors = getValidator("RequiredField").validate(val)
      this.servicesHiveHiveSite.errors.userName.isError = errors.length > 0
      this.servicesHiveHiveSite.errors.userName.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    updateServicesHiveHiveSiteJavaxJdoOptoinConnectionPassword(val: string) {
      this.updateXmlFileValue(this.servicesHiveHiveSite, "javax.jdo.option.ConnectionPassword", val)
      const errors = getValidator("RequiredField").validate(val)
      this.servicesHiveHiveSite.errors.password.isError = errors.length > 0
      this.servicesHiveHiveSite.errors.password.errorRes = errors.map((e) => e.errorRes).join(",")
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
      this.updateChangedFileInServiceSetting(file)
      this.updatePrometheusModalReview()
    },
    updateServicesPrometheusGlobalScrapeInterval(val: string) {
      this.servicesPrometheus.ob.global.scrape_interval = val
      const errors = getValidator("RequiredField").validate(val)
      this.servicesPrometheus.errors.scrapeInterval.isError = errors.length > 0
      this.servicesPrometheus.errors.scrapeInterval.errorRes = errors.map((e) => e.errorRes).join(",")
      this.servicesPrometheus.doc.setIn(["global", "scrape_interval"], val)
    },
    setServicesPrometheusGlobalScrapeInterval(val: string) {
      this.servicesPrometheus.ob.global.scrape_interval = val
      const errors = getValidator("RequiredField").validate(val)
      this.servicesPrometheus.errors.scrapeInterval.isError = errors.length > 0
      this.servicesPrometheus.errors.scrapeInterval.errorRes = errors.map((e) => e.errorRes).join(",")
      this.servicesPrometheus.doc.setIn(["global", "scrape_interval"], val)
      this.saveServicesPrometheusModalSetting()
    },
    updateServicesPrometheusGlobalEvaluationInterval(val: string) {
      this.servicesPrometheus.ob.global.evaluation_interval = val
      const errors = getValidator("RequiredField").validate(val)
      this.servicesPrometheus.errors.evaluationInterval.isError = errors.length > 0
      this.servicesPrometheus.errors.evaluationInterval.errorRes = errors.map((e) => e.errorRes).join(",")
      this.servicesPrometheus.doc.setIn(["global", "evaluation_interval"], val)
    },
    // Grafana modal methods(yaml)
    saveServicesGrafanaModalSetting() {
      const file = {
        name: "datasource.yaml",
        content: this.servicesGrafana.doc.toString()
      }
      this.updateChangedFileInServiceSetting(file)
      this.updateGrafanaModalReview()
    },
    updateServicesGrafanaDatasourcesType(val: string) {
      this.servicesGrafana.ob.datasources[0].type = val
      const errors = getValidator("RequiredField").validate(val)
      this.servicesGrafana.errors.type.isError = errors.length > 0
      this.servicesGrafana.errors.type.errorRes = errors.map((e) => e.errorRes).join(",")
      this.servicesGrafana.doc.setIn(["datasources", 0, "type"], val)
    },
    setServicesGrafanaDatasourcesType(val: string) {
      this.servicesGrafana.ob.datasources[0].type = val
      const errors = getValidator("RequiredField").validate(val)
      this.servicesGrafana.errors.type.isError = errors.length > 0
      this.servicesGrafana.errors.type.errorRes = errors.map((e) => e.errorRes).join(",")
      this.servicesGrafana.doc.setIn(["datasources", 0, "type"], val)
      this.saveServicesGrafanaModalSetting()
    },
    updateServicesGrafanaDatasourcesAccess(val: string) {
      this.servicesGrafana.ob.datasources[0].access = val
      const errors = getValidator("RequiredField").validate(val)
      this.servicesGrafana.errors.access.isError = errors.length > 0
      this.servicesGrafana.errors.access.errorRes = errors.map((e) => e.errorRes).join(",")
      this.servicesGrafana.doc.setIn(["datasources", 0, "access"], val)
    },
    updateServicesGrafanaDatasourcesEditable(val: boolean) {
      this.servicesGrafana.ob.datasources[0].editable = val
      this.servicesGrafana.doc.setIn(["datasources", 0, "editable"], val)
    },
    // Kafka modal methods(yaml)
    saveServicesKafkaModalSetting() {
      const brokerFile = {
        name: "broker.env",
        content: this.envSerializer(this.servicesKafkaBroker.ob)
      }

      const zookeeperFile = {
        name: "zookeeper.env",
        content: this.envSerializer(this.servicesKafkaZookeeper.ob)
      }

      const clusterFile = {
        name: "cluster-config.yaml",
        content: this.clusterConfig.doc.toString()
      }

      this.updateChangedFileInServiceSetting(clusterFile)
      this.updateChangedFileInServiceSetting(brokerFile)
      this.updateChangedFileInServiceSetting(zookeeperFile)
      this.updateKafkaModalReview()
    },
    setServicesKafkaBrokerNodes(val: number) {
      this.clusterConfig.ob.KAFKA.brokers.brokers.replicas = val
      this.clusterConfig.doc.setIn(["KAFKA", "brokers", "brokers", "replicas"], Number(val))
      const file = {
        name: "cluster-config.yaml",
        content: this.clusterConfig.doc.toString()
      }
      this.updateChangedFileInServiceSetting(file)
      this.updateKafkaModalReview()
    },
    updateServicesKafkaZookeeperConnect(val: string) {
      this.servicesKafkaBroker.ob.KAFKA_ZOOKEEPER_CONNECT.value = val
    },
    updateServicesKafkaListenerSecurityProtocolMap(val: string) {
      this.servicesKafkaBroker.ob.KAFKA_LISTENER_SECURITY_PROTOCOL_MAP.value = val
    },
    updateServicesKafkaTicktime(val: number) {
      this.servicesKafkaZookeeper.ob.ZOOKEEPER_TICK_TIME.value = val
    },
    updateServicesKafkaSyncLimit(val: number) {
      this.servicesKafkaZookeeper.ob.ZOOKEEPER_SYNC_LIMIT.value = val
    },
    updateServicesKafkaInitLimit(val: number) {
      this.servicesKafkaZookeeper.ob.ZOOKEEPER_INIT_LIMIT.value = val
    },
    updateServicesKafkaMaxClientCnxns(val: number) {
      this.servicesKafkaZookeeper.ob.ZOOKEEPER_MAX_CLIENT_CNXNS.value = val
    },
    updateServicesKafkaAutoPurgeSnapRetainCount(val: number) {
      this.servicesKafkaZookeeper.ob.ZOOKEEPER_AUTOPURGE_SNAP_RETAIN_COUNT.value = val
    },
    updateServicesKafkaAutoPurgeInterval(val: number) {
      this.servicesKafkaZookeeper.ob.ZOOKEEPER_AUTOPURGE_PURGE_INTERVAL.value = val
    },
    updateServicesKafkaConnect(val: boolean) {
      this.clusterConfig.ob.KAFKA.connect.enable = val
      this.clusterConfig.doc.setIn(["KAFKA", "connect", "enable"], val)
    },
    updateServicesKafkaRest(val: boolean) {
      this.clusterConfig.ob.KAFKA.rest.enable = val
      this.clusterConfig.doc.setIn(["KAFKA", "rest", "enable"], val)
    },
    updateServicesKafkaSchemaRegistry(val: boolean) {
      this.clusterConfig.ob.KAFKA.schema_registry.enable = val
      this.clusterConfig.doc.setIn(["KAFKA", "schema_registry", "enable"], val)
    },
    // cluster-config(yaml)
    setClusterPrometheusEnable(val: boolean) {
      this.clusterConfig.ob.PROMETHEUS.enable = val
      this.clusterConfig.doc.setIn(["PROMETHEUS", "enable"], val)
      const file = {
        name: "cluster-config.yaml",
        content: this.clusterConfig.doc.toString()
      }
      this.updateChangedFileInServiceSetting(file)
    },
    setClusterGrafanaEnable(val: boolean) {
      this.clusterConfig.ob.GRAFANA.enable = val
      this.clusterConfig.doc.setIn(["GRAFANA", "enable"], val)
      const file = {
        name: "cluster-config.yaml",
        content: this.clusterConfig.doc.toString()
      }
      this.updateChangedFileInServiceSetting(file)
    },
    setClusterKafkaEnable(val: boolean) {
      this.clusterConfig.ob.KAFKA.enable = val
      this.clusterConfig.doc.setIn(["KAFKA", "enable"], val)
    },
    setClusterYarnEnable(val: boolean) {
      this.clusterConfig.ob.HADOOP.yarn.enable = val
      this.clusterConfig.doc.setIn(["HADOOP", "yarn", "enable"], val)
      const file = {
        name: "cluster-config.yaml",
        content: this.clusterConfig.doc.toString()
      }
      this.updateChangedFileInServiceSetting(file)
    },
    setClusterConfigHadoopYarnNodeManager(val: number) {
      this.clusterConfig.ob.HADOOP.yarn.node_manager.replicas = val
      this.clusterConfig.doc.setIn(["HADOOP", "yarn", "node_manager", "replicas"], Number(val))
    },
    setClusterConfigHadoopHdfsDataNode(val: number) {
      this.clusterConfig.ob.HADOOP.hdfs.datanode.replicas = val

      const errors = getValidator("NumberRange", { min: 1, max: 999 }).validate(val)
      this.clusterConfig.errors.datanode.isError = errors.length > 0
      this.clusterConfig.errors.datanode.errorRes = errors.map((e) => e.errorRes).join(",")

      this.clusterConfig.doc.setIn(["HADOOP", "hdfs", "datanode", "replicas"], Number(val))
      this.setClusterConfigHadoopYarnNodeManager(val)
      const file = {
        name: "cluster-config.yaml",
        content: this.clusterConfig.doc.toString()
      }
      this.updateChangedFileInServiceSetting(file)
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
        "Hadoop/HDFS": this.saveServicesHdfsModalSetting,
        "Hadoop/Spark": this.saveServicesSparkSparkDefaultsModal,
        "Kafka": this.saveServicesKafkaModalSetting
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
    confirmResetConfiguration() {
      this.updateCurView(this.currTabIndexOfAlertType)
      this.isSetConfiguration = false
      this.tabList.forEach(
        item => item.id !== START_VIEW_ID ?
          item.isEnabled = false :
          item.isEnabled = true
        )
    },
    alertConfirm() {
      switch (this.alertType) {
        case "resetConfiguration":
          this.confirmResetConfiguration()
      }
    },
    updateExpandedKeys(val: Array<string | number | null | undefined>) {
      this.expandedKeys = val
    },
    getCurAlertType(val: TabItemIds): AlertTypes {
      switch (val) {
        case START_VIEW_ID:
          if (this.isSetConfiguration) {
            return this.alertModalTypeMap.reopenStartView
          }
        default:
          return ""
      }
    },
    checkBeforeChangeView(val: number) {
      const tabId = this.tabList[val].id
      this.alertType = this.getCurAlertType(tabId)
      this.getAlertModalTypeContents(this.alertType)
      this.isOpenAlertModal = this.currAlertModalOpenState

      if (!this.isOpenAlertModal) {
        this.updateCurView(val)
      }
    },
    updateCurView(val: number) {
      this.isOpenAlertModal = false
      this.tabSelectedIndex = val
      this.router.push({ path: `/main/${this.currRoute}` })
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
    updateConfigurationResImagePullSecrets(val: string) {
      this.configurationRes.imagePullSecrets = val
    },
    setCurTabPos(name: string) {
      const targetIdx = this.tabList.findIndex((item: any) => item.id === name)
      this.updateCurView(targetIdx)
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

      this.saveServiceSettingModalChange(name)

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
        case "Hadoop/Spark":
          setExpandedIdAndKeys(this.servicesHadoopSparkSparkDefaults.full_path)
          break
        case "Kafka":
          setExpandedIdAndKeys(this.servicesKafkaBroker.full_path)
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
              this.editorStates.fileFullPath = item.full_path
              this.editorStates.fileContent = item.content
              this.editorStates.fileLang = getCurFileSuffix(val)
            }
          })
        }
  
        searchMappingFile(this.originalData)
      } else {
        this.editorStates.fileFullPath = ""
        this.editorStates.fileLang = ""
      }
    },
    updateChangedFileInEditor(data: Array<OriginalData>) {
      data.forEach((item: any) => {
        if (
          this.editorStates.fileFullPath !== item.full_path &&
          item.children &&
          item.children.length > 0
        ) {
          this.updateChangedFileInEditor(item.children)
        }

        if (this.editorStates.fileFullPath === item.full_path) {
          item.content = this.editorStates.fileContent
        }
      })
    },
    setEditTheme(val: { name: EditorStates['themeStyle'], index: number }) {
      this.editorStates.themeStyle = val.name
      this.setEditThemeIndex(val.index)
    },
    setEditThemeIndex(val: number) {
      this.editorLangIndex = val
    },
    setEditFileLang(val: { name: string, index: number }) {
      this.editorStates.fileLang = val.name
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
          const { domain, namespace, referenceImageStream, imagePullSecrets } = res.data
          this.configurationRes.domain = domain
          this.configurationRes.namespace = namespace
          this.configurationRes.referenceImageStream = referenceImageStream
          this.configurationRes.imagePullSecrets = imagePullSecrets

          this.isLoadingIndicator = false
          this.isOpenConfigSet = true
        } else throw new Error(res.data.reason)
      } catch(e) {
        console.log("error", e)
      }
    },
    initSparkSparkDefaults(data: Array<OriginalData>) {
      const servicesSparkSparkDefaultConfResult = this.getPathFile(data, ["services", "spark", "spark-defaults.conf"])
      this.assignConfFileSource(this.servicesHadoopSparkSparkDefaults, servicesSparkSparkDefaultConfResult)
      // console.log("sparkDefault", this.servicesSparkSparkDefault)
    },
    initClusterConfig(data: Array<OriginalData>) {
      const clusterConfigYamlResult = this.getPathFile(data, ["cluster-config.yaml"])
      this.assignYamlFileSource(this.clusterConfig, clusterConfigYamlResult)
      // console.log("clusterConfig", this.clusterConfig)
    },
    initPrometheus(data: Array<OriginalData>) {
      const servicesPrometheusYamlResult = this.getPathFile(data, ["services", "prometheus", "prometheus", "prometheus.yaml"])
      this.assignYamlFileSource(this.servicesPrometheus, servicesPrometheusYamlResult)
      // console.log("servicesPrometheus", this.servicesPrometheus)
    },
    initGrafana(data: Array<OriginalData>) {
      const servicesGrafanaYamlResult = this.getPathFile(data, ["services", "grafana", "datasource.yaml"])
      this.assignYamlFileSource(this.servicesGrafana, servicesGrafanaYamlResult)
      // console.log("servicesGrafana", this.servicesGrafana)
    },
    initHadoopYarnSite(data: Array<OriginalData>) {
      const servicesHadoopYarnSiteXmlResult = this.getPathFile(data, ["services", "hadoop", "yarn-site.xml"])
      this.assignXmlFileSource(this.servicesHadoopYarnSite, servicesHadoopYarnSiteXmlResult)
      // console.log("servicesHadoopYarnSite", this.servicesHadoopYarnSite)
    },
    initHiveHiveSite(data: Array<OriginalData>) {
      const servicesHiveHiveSiteXmlResult = this.getPathFile(data, ["services", "hive", "hive-site.xml"])
      this.assignXmlFileSource(this.servicesHiveHiveSite, servicesHiveHiveSiteXmlResult)
      // console.log("servicesHiveHiveSite", this.servicesHiveHiveSite)
    },
    initHadoopHdfsSite(data: Array<OriginalData>) {
      const servicesHadoopHdfsSiteXmlResult = this.getPathFile(data, ["services", "hadoop", "hdfs-site.xml"])
      this.assignXmlFileSource(this.servicesHadoopHdfsSite, servicesHadoopHdfsSiteXmlResult)
      // console.log("servicesHadoopHdfsSite", this.servicesHadoopHdfsSite)
    },
    initHadoopMapredSite(data: Array<OriginalData>) {
      const servicesHadoopMapredSiteXmlResult = this.getPathFile(data, ["services", "hadoop", "mapred-site.xml"])
      this.assignXmlFileSource(this.servicesHadoopMapredSite, servicesHadoopMapredSiteXmlResult)
      // console.log("servicesHadoopMapredSite", this.servicesHadoopMapredSite)
    },
    initKafkaBrokerEnv(data: Array<OriginalData>) {
      const serviceKafkaBrokerEnvResult = this.getPathFile(data, ["services", "kafka", "broker.env"])
      this.assignEnvFileSource(this.servicesKafkaBroker, serviceKafkaBrokerEnvResult)
      // console.log("servicesKafkaBroker", this.servicesKafkaBroker)
    },
    initKafkaZookeeperEnv(data: Array<OriginalData>) {
      const serviceKafkaZookeeperEnvResult = this.getPathFile(data, ["services", "kafka", "zookeeper.env"])
      this.assignEnvFileSource(this.servicesKafkaZookeeper, serviceKafkaZookeeperEnvResult)
      // console.log("servicesKafkaZookeeper", this.servicesKafkaZookeeper)
    },
    validateServiceSettingViewData() {
      // Grafana
      this.updateServicesGrafanaDatasourcesType(this.servicesGrafana.ob.datasources[0].type)
      this.updateServicesGrafanaDatasourcesAccess(this.servicesGrafana.ob.datasources[0].access)

      // HDFS
      this.updateServicesHadoopHdfsSiteDfsReplication(this.servicesHadoopHdfsSite.keys['dfs.replication'])
      this.updateServicesHadoopMapredSiteYarnAppMapreduceAmResourceMb(this.servicesHadoopMapredSite.keys['yarn.app.mapreduce.am.resource.mb'])
      this.updateServicesHadoopMapredSiteMapreduceMapMemoryMb(this.servicesHadoopMapredSite.keys['mapreduce.map.memory.mb'])

      // Hive
      this.updateServicesHiveHiveSiteJavaxJdoOptoinConnectionUserName(this.servicesHiveHiveSite.keys['javax.jdo.option.ConnectionUserName'])
      this.updateServicesHiveHiveSiteJavaxJdoOptoinConnectionPassword(this.servicesHiveHiveSite.keys['javax.jdo.option.ConnectionPassword'])

      // Spark
      this.updateServicesSparkSparkDefaultDriverMemory(this.servicesHadoopSparkSparkDefaults.ob['spark.driver.memory'])
      this.updateServicesSparkSparkDefaultsExecutorCores(this.servicesHadoopSparkSparkDefaults.ob['spark.executor.cores'])
      this.updateServicesSparkSparkDefaultsExecutorMemory(this.servicesHadoopSparkSparkDefaults.ob['spark.executor.memory'])
      this.updateServicesSparkSparkDefaultsSparkMaster(this.servicesHadoopSparkSparkDefaults.ob['spark.master'])

      // Yarn
      this.updateServicesHadoopYarnSiteNodemanagerResourceCpuVcores(this.servicesHadoopYarnSite.keys['yarn.nodemanager.resource.cpu-vcores'])
      this.updateServicesHadoopYarnSiteNodemanagerResourceMemoryMb(this.servicesHadoopYarnSite.keys['yarn.nodemanager.resource.memory-mb'])

      // Prometheus
      this.updateServicesPrometheusGlobalScrapeInterval(this.servicesPrometheus.ob.global.scrape_interval)
      this.updateServicesPrometheusGlobalEvaluationInterval(this.servicesPrometheus.ob.global.evaluation_interval)
    },
    getInitSettingViewResult(data: Array<OriginalData>) {
      const copyOriginData = this.deepCloneData(data)

      this.initSparkSparkDefaults(copyOriginData)
      this.initClusterConfig(copyOriginData)
      this.initPrometheus(copyOriginData)
      this.initGrafana(copyOriginData)
      this.initHadoopYarnSite(copyOriginData)
      this.initHiveHiveSite(copyOriginData)
      this.initHadoopHdfsSite(copyOriginData)
      this.initHadoopMapredSite(copyOriginData)
      this.initKafkaBrokerEnv(copyOriginData)
      this.initKafkaZookeeperEnv(copyOriginData)
    },
    resetEditorStates() {
      this.editorStates.fileFullPath = ""
      this.editorStates.fileContent = ""
      this.editorStates.fileLang = ""
    },
    async getEditorViewData() {
      this.isLoadingIndicator = true

      const cloneConfigurationRes = this.deepCloneData(this.configurationRes)
      delete cloneConfigurationRes.errors

      try {
        const res = await axios.post(
          "v1/beaver/init_service_configs",
          cloneConfigurationRes
        )

        if (res.data.result !== "failed") {
          this.originalData = res.data.children
          console.log("originData", this.originalData)
          this.getEditorViewTreeMenuData(this.originalData)
          this.getInitSettingViewResult(this.originalData)
          this.resetEditorStates()
          this.setCurTabPos("serviceSetting")

          this.tabList.forEach(item => {
            if (item.id !== START_VIEW_ID) {
              item.isEnabled = true
            }
          })

          this.isLoadingIndicator = false
          this.isOpenConfigSet = false
          this.isSetConfiguration = true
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
        if(!item)
          throw new Error("item can not be null")
        
        const isFolder = item.hasOwnProperty("children")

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
      const name = `BEAVER-configs-${DateUtil.getISOTimeForNow()}`
      const beaverResultFolder = zip.folder(`${name}`)
      this.createResultStructure(this.originalData, beaverResultFolder)

      zip.generateAsync({ type: "blob" }).then((content) => {
        let link = document.createElement("a")
        link.style.display = "none"
        link.href = window.URL.createObjectURL(content)
        link.setAttribute("download", `${name}.zip`)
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
          this.resetEditorStates()
          this.isSetConfiguration = true

          this.tabList.forEach(item => {
            if (item.id !== START_VIEW_ID) {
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
    },
    getAlertModalTypeContents(type: AlertTypes) {
      switch (type) {
        case "resetConfiguration":
          this.curAlertTitle = "提醒訊息"
          this.curAlertDescription = "回去會重設整個設定包; 可以考慮到進階設定修改"
      }
    }
  },
  getters: {
    currTabIndexOfAlertType(): number {
      return this.alertType === "" ?
        this.tabSelectedIndex :
        this.tabIndexOfAlertTypeMap[this.alertType]
    },
    currAlertModalOpenState(): boolean {
      switch (this.alertType) {
        case "resetConfiguration":
          return this.isResetConfiguration
        default:
          return this.isOpenAlertModal
      }
    },
    isResetConfiguration(): boolean {
      return this.alertType === "resetConfiguration" && this.isSetConfiguration
    },
    currTabName(): string {
      return this.tabList[this.tabSelectedIndex].id
    },
    currRoute(): string {
      const target = viewStacks.find(item => item.displayName === this.currTabName)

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
    servicesHadoopSparkDefaultsHasError(): boolean {
      let errorKeys: Array<string> = []

      for (const [key, value] of Object.entries(this.servicesHadoopSparkSparkDefaults.errors)) {
        if (value.isError) {
          errorKeys.push(key)
        }
      }

      return errorKeys.length > 0
    },
    servicesPrometheusHasError(): boolean {
      let errorKeys: Array<string> = []

      for (const [key, value] of Object.entries(this.servicesPrometheus.errors)) {
        if (value.isError) {
          errorKeys.push(key)
        }
      }

      return errorKeys.length > 0
    },
    servicesGrafanaHasError(): boolean {
      let errorKeys: Array<string> = []

      for (const [key, value] of Object.entries(this.servicesGrafana.errors)) {
        if (value.isError) {
          errorKeys.push(key)
        }
      }

      return errorKeys.length > 0
    },
    servicesKafkaHasError(): boolean {
      let errorKeys: Array<string> = []

      const errors = [
        this.servicesKafkaBroker.errors,
        this.servicesKafkaZookeeper.errors,
        this.servicesKafkaConnect.errors
      ]

      errors.forEach((item: any) => {
        for (const [key, value] of Object.entries(item) as any) {
          if (value.isError) {
            errorKeys.push(key)
          }
        }
      })

      return errorKeys.length > 0
    },
    servicesHadoopHiveHiveSiteHasError(): boolean {
      let errorKeys: Array<string> = []

      for (const [key, value] of Object.entries(this.servicesHiveHiveSite.errors)) {
        if (value.isError) {
          errorKeys.push(key)
        }
      }

      return errorKeys.length > 0
    },
    servicesHadoopHdfsSiteHasError(): boolean {
      let errorKeys: Array<string> = []

      for (const [key, value] of Object.entries(this.servicesHadoopHdfsSite.errors)) {
        if (value.isError) {
          errorKeys.push(key)
        }
      }

      return errorKeys.length > 0
    },
    servicesHadoopMapredSiteHasError(): boolean {
      let errorKeys: Array<string> = []

      for (const [key, value] of Object.entries(this.servicesHadoopMapredSite.errors)) {
        if (value.isError) {
          errorKeys.push(key)
        }
      }

      return errorKeys.length > 0
    },
    servicesSettingHasError(): boolean {
      const allErrors = [
        this.servicesHadoopYarnSiteHasError,
        this.clusterConfigHasError,
        this.servicesHadoopSparkDefaultsHasError,
        this.servicesPrometheusHasError,
        this.servicesGrafanaHasError,
        this.servicesHadoopHiveHiveSiteHasError,
        this.servicesHadoopHdfsSiteHasError,
        this.servicesHadoopMapredSiteHasError
      ]

      return allErrors.some((item: boolean) => item)
    },
    getCurModalHasError(): boolean {
      switch (this.serviceSettingModalName) {
        case "Hadoop/Yarn":
          return this.servicesHadoopYarnSiteHasError
        case "Hadoop/Spark":
          return this.servicesHadoopSparkDefaultsHasError
        case "Hadoop/Hive":
          return this.servicesHadoopHiveHiveSiteHasError
        case "Hadoop/HDFS":
          return this.servicesHadoopHdfsSiteHasError || this.servicesHadoopMapredSiteHasError
        case "Prometheus":
          return this.servicesPrometheusHasError
        case "Grafana":
          return this.servicesGrafanaHasError
        case "Kafka":
          return this.servicesKafkaHasError
        default:
          return false
      }
    }
  }
})