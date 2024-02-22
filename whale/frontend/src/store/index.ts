import { markRaw } from 'vue'
import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'
import { useRouter, Router } from 'vue-router'
import { viewStacks } from '../router'
import getValidator, { type ErrorDetail } from '../../../../common/frontend/src/validator'
import DateUtil from '../../../../common/frontend/src/utils/index'
import ItemManager from '../components/common/ItemManager'
import { useAuthStore } from './auth'
import { saveAs } from 'file-saver'

import {
  SinkElasticSearch,
  SinkMongo,
  SinkKafkaCSV,
  SinkKafkaJSON
} from '../components/sinkType'

import {
  SourceHive,
  SourceKafkaCDC,
  SourceKafkaCSV,
  SourceKafkaJSON
} from '../components/sourceType'

import { ListManager } from '../../../../common/frontend/src/components/userDataList'
import { type HeaderCol, type ListerItem } from '../../../../common/frontend/src/components/userDataList/type'
import JSZip from 'jszip';

type TableItem = ListerItem<ListerHeaderColKeys>
type ListerHeaderColKeys = "id" | "name" | "description" | "date"

type Lister = {
  headerCols: Array<HeaderCol<ListerHeaderColKeys>>,
  sortedType: string,
  isAsc: boolean | undefined,
  searchVal: string,
  listManager: ListManager<TableItem>
}

let _notificationCloseTimeoutId: number = NaN

type TabItem = {
  id: "startView" | "dataStreamView",
  name: "開始" | "串流事件設定",
  isEnabled: boolean
}

export type DataStreamSourceType = {
  name: "Kafka JSON" | "Kafka CSV" | "Hive" | "Kafka CDC",
  actionId: "kafka_json" | "kafka_csv" | "hive" | "kafka_cdc_json"
}

export type SourceModalTabItem = {
  name: "主要設定" | "資料檢查(選用)" | "額外功能(選用)",
  id: "main" | "checker" | "extras"
}

type ErrorConditionsItem = {
  name: "exact" | "less"
}

type OutputModeItem = {
  name: "append" | "update" | "complete"
}

export type DataStreamType = "Source" | "Sink"

export type Item = {
  id: string,
  fullKind: SourceFullKinds | SinkFullKinds,
  kind: DataStreamSourceType["name"] | DataStreamSinkType["name"],
  name: string,
  template: any,
  clientTemplate: SourceTypes | SinkTypes,
  reviewTemplate: {
    main:
      SourceKafkaJsonMain |
      SourceKafkaCsvMain |
      SourceKafkaCdcMain |
      SourceHiveMain
    checker: SourceKafkaJsonChecker | SourceKafkaCsvMainChecker,
    extras: SourceKafkaJsonExtras
  },
  action: DataStreamSourceType["actionId"] | DataStreamSinkType["actionId"],
  errors: SourceErrors | SinkErrors,
  hasError: boolean,
  hasErrorKeys: Array<ErrorKeys>
}

type SourceFullKinds =
  "source - Kafka CDC" |
  "source - Kafka JSON" |
  "source - Kafka CSV" |
  "source - Hive"

type SinkFullKinds =
  "sink - Kafka JSON" |
  "sink - Kafka CSV" |
  "sink - Mongo" |
  "sink - Elastic Search"

type ErrorKeys =
  keyof SourceKafkaJsonMainErrors |
  keyof SourceKafkaCsvMainErrors |
  keyof SourceKafkaCdcMainErrors |
  keyof SourceHiveMainErrors |
  keyof SinkKafkaJsonMainErrors |
  keyof SinkKafkaCsvMainErrors |
  keyof SinkMongoMainErrors |
  keyof SinkElasticSearchMainErrors

export type SourceTypes =
  SourceKafkaJson |
  SourceKafkaCsv |
  SourceKafkaCdc |
  SourceHive

type SourceMainItems =
  SourceKafkaJsonMain |
  SourceKafkaCsvMain |
  SourceKafkaCdcMain |
  SourceHiveMain

type SourceErrors =
  SourceKafkaJsonMainErrors |
  SourceKafkaCsvMainErrors |
  SourceKafkaCdcMainErrors |
  SourceHiveMainErrors

export type SourceKafkaJson = {
  main: SourceKafkaJsonMain,
  checker: SourceKafkaJsonChecker,
  extras: SourceKafkaJsonExtras
}

export type SourceKafkaJsonMain = {
  name: string,
  kafkaBootstrapServers: string,
  topic: string,
  startingOffsets: string,
  dataFormat: string,
  openReplacementRules: boolean,
  replacementRules: string
}

export type SourceKafkaJsonMainErrors = {
  name: ErrorDetail,
  kafkaBootstrapServers: ErrorDetail,
  topic: ErrorDetail,
  startingOffsets: ErrorDetail
}

export type SourceKafkaJsonChecker = {
  openTimeDelay: boolean,
  openAutoDelete: boolean,
  colname: string,
  type: string,
  format: string,
  threshold: number,
  openJsonParse: boolean,
  kafkaBootstrapServers: string,
  checkpointLocation: string,
  topic: string,
  stopProcess: boolean
}

export type SourceKafkaJsonExtras = {
  openStartTime: boolean,
  format: string,
  startTimeColname: string,
  openHashTag: boolean,
  useColumns: string,
  hashTagColname: string
}

export type SourceKafkaCsv = {
  main: SourceKafkaCsvMain,
  checker: SourceKafkaCsvMainChecker
}

export type SourceKafkaCsvMain = {
  name: string,
  kafkaBootstrapServers: string,
  topic: string,
  startingOffsets: string,
  delimiter: string,
  assignColname: string,
  openReplacementRules: boolean,
  replacementRules: string
}

export type SourceKafkaCsvMainErrors = {
  name: ErrorDetail,
  kafkaBootstrapServers: ErrorDetail,
  topic: ErrorDetail,
  startingOffsets: ErrorDetail,
  delimiter: ErrorDetail,
}

export type SourceKafkaCsvMainChecker = {
  openTimeDelay: boolean,
  openAutoDelete: boolean,
  colname: string,
  type: string,
  format: string,
  threshold: number,
  openCsvFieldCountMismatch: boolean,
  kafkaBootstrapServers: string,
  checkpointLocation: string,
  topic: string,
  errorConditions: string,
  stopProcess: boolean
}

export type SourceHive = {
  main: SourceHiveMain
}

export type SourceHiveMain = {
  name: string,
  query: string,
  registerTempViewName: string,
  openUpdateHiveTable: boolean,
  refreshSourceName: string,
  refreshPattern: string
}

export type SourceHiveMainErrors = {
  name: ErrorDetail,
  query: ErrorDetail,
  registerTempViewName: ErrorDetail,
  refreshSourceName: ErrorDetail,
  refreshPattern: ErrorDetail
}

export type SourceKafkaCdc = {
  main: SourceKafkaCdcMain
}

export type SourceKafkaCdcMain = {
  name: string,
  kafkaBootstrapServers: string,
  topic: string,
  startingOffsets: string,
  dataFormat: string,
  openReplacementRules: boolean,
  replacementRules: string
}

export type SourceKafkaCdcMainErrors = {
  name: ErrorDetail,
  kafkaBootstrapServers: ErrorDetail,
  topic: ErrorDetail,
  startingOffsets: ErrorDetail,
}

export type DataStreamSinkType = {
  name: "Kafka JSON" | "Kafka CSV" | "Mongo" | "Elastic Search",
  actionId: "kafka_json" | "kafka_csv" | "mongo" | "es"
}

type SinkTypes =
  SinkKafkaJson |
  SinkKafkaCsv |
  SinkMongo |
  SinkEs

type SinkMainItems =
  SinkKafkaJsonMain |
  SinkKafkaCsvMain |
  SinkMongoMain |
  SinkElasticSearchMain

type SinkErrors =
  SinkKafkaJsonMainErrors |
  SinkKafkaCsvMainErrors |
  SinkMongoMainErrors |
  SinkElasticSearchMainErrors

export type SinkKafkaJson = {
  main: SinkKafkaJsonMain
}

export type SinkKafkaJsonMain = {
  name: string,
  kafkaBootstrapServers: string,
  topic: string,
  checkpointLocation: string,
  outputMode: string,
  batchPeriod: number
}

export type SinkKafkaJsonMainErrors = {
  name: ErrorDetail,
  kafkaBootstrapServers: ErrorDetail,
  topic: ErrorDetail, 
  checkpointLocation: ErrorDetail
}

export type SinkKafkaCsv = {
  main: SinkKafkaCsvMain
}

export type SinkKafkaCsvMain = {
  name: string,
  kafkaBootstrapServers: string,
  topic: string,
  checkpointLocation: string,
  delimiter: string,
  outputMode: string,
  batchPeriod: number
}

export type SinkKafkaCsvMainErrors = {
  name: ErrorDetail,
  kafkaBootstrapServers: ErrorDetail,
  topic: ErrorDetail, 
  checkpointLocation: ErrorDetail,
  delimiter: ErrorDetail
}

export type SinkMongo = {
  main: SinkMongoMain
}

export type SinkMongoMain = {
  name: string,
  mongoDbUri: string,
  databaseName: string,
  checkpointLocation: string,
  collection: string,
  outputMode: string,
  batchPeriod: number
}

export type SinkMongoMainErrors = {
  name: ErrorDetail,
  mongoDbUri: ErrorDetail,
  databaseName: ErrorDetail,
  checkpointLocation: ErrorDetail,
  collection: ErrorDetail
}

export type SinkEs = {
  main: SinkElasticSearchMain
}

export type SinkElasticSearchMain = {
  name: string,
  esNodes: string,
  checkpointLocation: string,
  openUseDynamic: boolean,
  dynamicWriteByColumn: string,
  staticWriteToIndex: string,
  outputMode: string,
  esNodesWanOnly: boolean,
  batchPeriod: number
}

export type SinkElasticSearchMainErrors = {
  name: ErrorDetail,
  esNodes: ErrorDetail,
  checkpointLocation: ErrorDetail
}

type DataStreamModalOb = {
  title: string,
  des: string,
  name: string,
  isError: boolean,
  errorRes: string,
  list: Array<DataStreamSourceType | DataStreamSinkType>,
  listActiveIdx: number
}

type EventSourceTypeCom = {
  "source - Kafka JSON": typeof SourceKafkaJSON,
  "source - Kafka CSV": typeof SourceKafkaCSV,
  "source - Kafka CDC": typeof SourceKafkaCDC,
  "source - Hive": typeof SourceHive
}

type EventSources = {
  typeList: Array<DataStreamSourceType>
  typeListActiveIdx: number,
  curActiveItemIdx: number,
  itemManager: ItemManager<Item>
  name: string,
  kind: string,
  nameIsError: boolean,
  nameErrorRes: string,
  errorTemplate: {
    "json": {
      main: SourceKafkaJsonMainErrors
    },
    "csv": {
      main: SourceKafkaCsvMainErrors
    },
    "cdc": {
      main: SourceKafkaCdcMainErrors
    },
    "hive": {
      main: SourceHiveMainErrors
    }
  }
}

type EventSinkTypeCom = {
  "sink - Kafka JSON": typeof SinkKafkaJSON,
  "sink - Kafka CSV": typeof SinkKafkaCSV,
  "sink - Mongo": typeof SinkMongo,
  "sink - Elastic Search": typeof SinkElasticSearch
}

type EventSinks = {
  typeList: Array<DataStreamSinkType>,
  typeListActiveIdx: number,
  curActiveItemIdx: number,
  itemManager: ItemManager<Item>
  name: string,
  kind: string,
  nameIsError: boolean,
  nameErrorRes: string,
  errorTemplate: {
    "json": {
      main: SinkKafkaJsonMainErrors
    },
    "csv": {
      main: SinkKafkaCsvMainErrors
    },
    "mongo": {
      main: SinkMongoMainErrors
    },
    "elasticSearch": {
      main: SinkElasticSearchMainErrors
    }
  }
}

type Whale = {
  lister: Lister,
  router: Router,
  isOpenErrorMessageModal: boolean,
  resErrorMsg: string,
  isNotificationVisible: boolean,
  notificationMessage: string,
  notificationType: "normal" | "alert",
  exampleCode: string,
  userCode: string,
  masterUrlSpark: string,
  dataStreamEventName: string,
  dataStreamEventNameIsError: boolean,
  dataStreamEventNameErrorRes: string,
  curEditComponent: any,
  curEditComponentName: string,
  curEditItemData: any,
  curEventModalActionType: "add" | "edit",
  curUserActionType: "create" | "upload",
  isOpenCreateDataStreamModal: boolean,
  isOpenEventModal: boolean,
  isOpenAlertPopup: boolean,
  isOpenSettingsReview: boolean,
  dataStreamType: DataStreamType,
  tabList: Array<Readonly<TabItem>>,
  tabSelectedIndex: number,
  eventSources: EventSources,
  eventSinks: EventSinks,
  sourceKafkaCdcTabList: Array<Readonly<SourceModalTabItem>>,
  sourceKafkaCdcTabListActiveIdx: number,
  sourceHiveTabList: Array<Readonly<SourceModalTabItem>>,
  sourceHiveTabListActiveIdx: number,
  sourceKafkaJsonTabList: Array<Readonly<SourceModalTabItem>>
  sourceKafkaJsonTabListActiveIdx: number,
  sourceKafkaCsvTabList: Array<Readonly<SourceModalTabItem>>,
  sourceKafkaCsvTabListActiveIdx: number,
  errorConditionsList: Array<Readonly<ErrorConditionsItem>>,
  errorConditionsListActiveIdx: number,
  outputModeList: Array<Readonly<OutputModeItem>>,
  curRemoveItemName: string,
  eventTypeComMap: EventSourceTypeCom & EventSinkTypeCom,
  sourceCsvCheckerErrorConditionListActiveIdx: number,
  sinkJsonMainOutputModeListActiveIdx: number,
  sinkCsvMainOutputModeListActiveIdx: number,
  sinkMongoMainOutputModeListActiveIdx: number,
  sinkElasticSearchMainOutputModeListActiveIdx: number
}

export const useWhaleStore = defineStore('whale', {
  state: (): Whale => ({
    lister: {
      headerCols: [
        {
          key: "id",
          name: "ID",
          canSort: false,
          isAsc: false
        },
        {
          key: "name",
          name: "檔案名稱",
          canSort: true,
          isAsc: false
        },
        {
          key: "description",
          name: "註解",
          canSort: true,
          isAsc: false
        },
        {
          key: "date",
          name: "修改日期",
          canSort: false
        }
      ],
      sortedType: "",
      isAsc: undefined,
      searchVal: "",
      listManager: new ListManager<TableItem>([])
    },
    router: useRouter(),
    isOpenErrorMessageModal: false,
    resErrorMsg: "",
    curUserActionType: "create",
    isNotificationVisible: false,
    notificationMessage: "",
    notificationType: "normal",
    exampleCode: "",
    userCode: "",
    masterUrlSpark: "local",
    dataStreamEventName: "",
    dataStreamEventNameIsError: false,
    dataStreamEventNameErrorRes: "",
    curEditComponent: null,
    curEditComponentName: "",
    curEditItemData: {},
    curEventModalActionType: "add",
    isOpenCreateDataStreamModal: false,
    isOpenEventModal: false,
    isOpenAlertPopup: false,
    isOpenSettingsReview: false,
    dataStreamType: "Source",
    curRemoveItemName: "",
    tabList: [
      {
        name: "開始",
        id: "startView",
        isEnabled: true
      },
      {
        name: "串流事件設定",
        id: "dataStreamView",
        isEnabled: true
      }
    ],
    sourceKafkaCdcTabList: [
      { name: "主要設定", id: "main" }
    ],
    sourceHiveTabList: [
      { name: "主要設定", id: "main" }
    ],
    sourceKafkaJsonTabList: [
      {
        name: "主要設定",
        id: "main"
      },
      {
        name: "資料檢查(選用)",
        id: "checker"
      },
      {
        name: "額外功能(選用)",
        id: "extras"
      }
    ],
    sourceKafkaCsvTabList: [
      {
        name: "主要設定",
        id: "main"
      },
      {
        name: "資料檢查(選用)",
        id: "checker"
      }
    ],
    errorConditionsList: [
      { name: "exact" },
      { name: "less" }
    ],
    outputModeList: [
      { name: "append" },
      { name: "update" },
      { name: "complete" }
    ],
    errorConditionsListActiveIdx: 0,
    sourceKafkaCdcTabListActiveIdx: 0,
    sourceHiveTabListActiveIdx: 0,
    sourceKafkaCsvTabListActiveIdx: 0,
    sourceKafkaJsonTabListActiveIdx: 0,
    sourceCsvCheckerErrorConditionListActiveIdx: 0,
    sinkJsonMainOutputModeListActiveIdx: 0,
    sinkCsvMainOutputModeListActiveIdx: 0,
    sinkMongoMainOutputModeListActiveIdx: 0,
    sinkElasticSearchMainOutputModeListActiveIdx: 0,
    tabSelectedIndex: 0,
    eventTypeComMap: {
      "source - Kafka JSON": markRaw(SourceKafkaJSON),
      "source - Kafka CSV": markRaw(SourceKafkaCSV),
      "source - Kafka CDC": markRaw(SourceKafkaCDC),
      "source - Hive": markRaw(SourceHive),
      "sink - Kafka JSON": markRaw(SinkKafkaJSON),
      "sink - Kafka CSV": markRaw(SinkKafkaCSV),
      "sink - Mongo": markRaw(SinkMongo),
      "sink - Elastic Search": markRaw(SinkElasticSearch)
    },
    eventSources: {
      name: "",
      kind: "",
      nameIsError: false,
      nameErrorRes: "",
      typeList: [
        {
          name: "Kafka JSON",
          actionId: "kafka_json"
        },
        {
          name: "Kafka CSV",
          actionId: "kafka_csv"
        },
        {
          name: "Hive",
          actionId: "hive"
        },
        {
          name: "Kafka CDC",
          actionId: "kafka_cdc_json"
        }
      ],
      itemManager: new ItemManager([]),
      curActiveItemIdx: 0,
      typeListActiveIdx: 0,
      errorTemplate: {
        "json": {
          main: {
            name: {
              isError: false,
              errorRes: ""
            },
            kafkaBootstrapServers: {
              isError: false,
              errorRes: ""
            },
            topic: {
              isError: false,
              errorRes: ""
            },
            startingOffsets: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "csv": {
          main: {
            name: {
              isError: false,
              errorRes: ""
            },
            kafkaBootstrapServers: {
              isError: false,
              errorRes: ""
            },
            topic: {
              isError: false,
              errorRes: ""
            },
            startingOffsets: {
              isError: false,
              errorRes: ""
            },
            delimiter: {
              isError: false,
              errorRes: ""
            },
          }
        },
        "cdc": {
          main: {
            name: {
              isError: false,
              errorRes: ""
            },
            kafkaBootstrapServers: {
              isError: false,
              errorRes: ""
            },
            topic: {
              isError: false,
              errorRes: ""
            },
            startingOffsets: {
              isError: false,
              errorRes: ""
            },
          }
        },
        "hive": {
          main: {
            name: {
              isError: false,
              errorRes: ""
            },
            query: {
              isError: false,
              errorRes: ""
            },
            registerTempViewName: {
              isError: false,
              errorRes: ""
            },
            refreshSourceName: {
              isError: false,
              errorRes: ""
            },
            refreshPattern: {
              isError: false,
              errorRes: ""
            }
          }
        }
      }
    },
    eventSinks: {
      name: "",
      kind: "",
      nameIsError: false,
      nameErrorRes: "",
      typeList: [
        {
          name: "Kafka JSON",
          actionId: "kafka_json"
        },
        {
          name: "Kafka CSV",
          actionId: "kafka_csv"
        },
        {
          name: "Mongo",
          actionId: "mongo"
        },
        {
          name: "Elastic Search",
          actionId: "es"
        }
      ],
      itemManager: new ItemManager([]),
      curActiveItemIdx: 0,
      typeListActiveIdx: 0,
      errorTemplate: {
        "json": {
          main: {
            name: {
              isError: false,
              errorRes: ""
            },
            kafkaBootstrapServers: {
              isError: false,
              errorRes: ""
            },
            topic: {
              isError: false,
              errorRes: ""
            }, 
            checkpointLocation: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "csv": {
          main: {
            name: {
              isError: false,
              errorRes: ""
            },
            kafkaBootstrapServers: {
              isError: false,
              errorRes: ""
            },
            topic: {
              isError: false,
              errorRes: ""
            }, 
            checkpointLocation: {
              isError: false,
              errorRes: ""
            },
            delimiter: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "mongo": {
          main: {
            name: {
              isError: false,
              errorRes: ""
            },
            mongoDbUri: {
              isError: false,
              errorRes: ""
            },
            databaseName: {
              isError: false,
              errorRes: ""
            },
            checkpointLocation: {
              isError: false,
              errorRes: ""
            },
            collection: {
              isError: false,
              errorRes: ""
            }
          }
        },
        "elasticSearch": {
          main: {
            name: {
              isError: false,
              errorRes: ""
            },
            esNodes: {
              isError: false,
              errorRes: ""
            },
            checkpointLocation: {
              isError: false,
              errorRes: ""
            }
          }
        }
      }
    }
  }),
  actions: {
    async refreshUserDocs():Promise<boolean>{
      const authStore = useAuthStore()
      if(authStore.hasUserDocFeature){

        try{

          await authStore.loadUserDoc();
          this.setUserDocs(authStore.displayDocs)
        }catch(err){
          this.setUserDocs([])
          return Promise.reject("unable to load user docs")
        }

      }else{
        this.setUserDocs([])
      }
      return Promise.resolve(true)

    },
    setUserDocs(collection: Array<any>) {
      this.lister.listManager.filterItems = this.lister.listManager.items = collection;
    },
    getSortResult<T>(prev: T[keyof T], next: T[keyof T]): number {
      return prev < next ? -1 : prev > next ? 1 : 0
    },
    sortByName<T>(keyName: keyof T) {
      return (prev: T, next: T) => {
        const prevName = `${prev[keyName]}`.toUpperCase()
        const nextName = `${next[keyName]}`.toUpperCase()

        return this.getSortResult<TableItem>(prevName, nextName)
      }
    },
    sortByComment<T>(keyName: keyof T) {
      return (prev: T, next: T) => {
        const prevComment = `${prev[keyName]}`.toUpperCase()
        const nextComment = `${next[keyName]}`.toUpperCase()

        return this.getSortResult<TableItem>(prevComment, nextComment)
      }
    },
    sortByAbstract<T>(keyName: keyof T) {
      return (prev: T, next: T) => {
        const prevAbstract = `${prev[keyName]}`.toUpperCase()
        const nextAbstract = `${next[keyName]}`.toUpperCase()

        return this.getSortResult<TableItem>(prevAbstract, nextAbstract)
      }
    },
    initListerSorters() {
      this.lister.listManager.addSorter("name", this.sortByName<TableItem>("name"))
      this.lister.listManager.addSorter("description", this.sortByComment<TableItem>("description"))
      // this.lister.listManager.addSorter("abstract", this.sortByAbstract<TableItem>("abstract"))
    },
    listerSort(col: HeaderCol<ListerHeaderColKeys>) {
      this.lister.sortedType = col.key
      this.lister.headerCols.forEach(item => {
        if (item.key === this.lister.sortedType) {
          item.isAsc = !item.isAsc
        }
      })

      this.lister.isAsc = col.isAsc
      if (this.listerItems.length > 1 && col.canSort) {
        this.lister.listManager.sortBy(col.key, col.isAsc)
      } else return
    },
    listerSearch(val: string) {
      this.lister.searchVal = val
      this.updateListerFilterItems(val)
    },
    updateListerFilterItems(val: string) {
      this.lister.listManager.filterItems = this.listerItems.filter((item: TableItem) => {
        const regexp = new RegExp(String(val), "gi")
        return (
          regexp.test(item.name) ||
          regexp.test(item.description)
        )
      })
    },
    async removeListerItem(_item: TableItem) {
      const targetIdx = this.listerItems.findIndex(item => item.name === _item.name)

      console.log(`start to delete ${_item.id}`)
      if(!_item.id) return;

      const useStore = useAuthStore()
      const isOK = await useStore.deleteUserDoc(_item.id);
      
      if(!isOK) {
        this.displayNotification(true, "alert", "刪除失敗", true, 5000)
        return;
      }

      // 刪除指定位置
      this.lister.listManager.removeItemAt(targetIdx)
      // 承上，items改變，更新filterItems
      this.updateListerFilterItems(this.lister.searchVal)
      // sort更新的filterItems
      if (this.lister.sortedType !== "" && this.lister.isAsc !== undefined) {
        this.lister.listManager.sortBy(this.lister.sortedType, this.lister.isAsc)
      }
    },
    async duplicateItem(index: number){
      let item = this.lister.listManager.filterItems[index]
      if(!item) return;

      console.log(`download source item=${item.id}`)
      const useStore = useAuthStore()
      const data:any = await useStore.downloadUserDocContent(item.id)
      if(data.data.content.config_map.file){
        let base64FileContent = data.data.content.config_map.file
        
        const c = `data:application/zip;base64,${base64FileContent}`
        let blobData = await (await fetch(c)).blob()
        // reference : https://stackoverflow.com/questions/16245767/creating-a-blob-from-a-base64-string-in-javascript
        let zipFile = new File([blobData], `${item.name}.zip`, {type: "application/zip"})

        try{

          const res = await this.uploadUserFile(zipFile)
          if(res) 
            this.displayNotification(true, "normal", "副本建立成功", true, 3000)
          else
            this.displayNotification(true, "alert", "沒有副本", true, 5000)

        }catch(e){
          this.displayNotification(true, "alert", "部分副本內容無法顯示", true, 5000)
        }

      }else{

        this.displayNotification(true, "alert", "找不到副本", true, 5000)
      }

    },
    async downloadListerItem(index: number) {
      let item = this.lister.listManager.filterItems[index]
      if(!item) return;

      console.log(`downloading item=${item.id}`)
      const useStore = useAuthStore()
      const data:any = await useStore.downloadUserDocContent(item.id)
      console.log(`done. data=${data.data.content.config_map.file}`)
      if(data.data.content.config_map.file /* is base64 file content(zip) */){
        const zip = new JSZip();
        zip.generateAsync({type:"base64"}).then((content) => {
          let fileUrl = "data:application/zip;base64," + data.data.content.config_map.file
          saveAs(fileUrl, `${data.data.content.config_map.file_name}`)
        });

      }
      
    },
    createNewSettings() {
      this.curUserActionType = "create"
      this.dataStreamEventName = ""
      this.eventSources.itemManager.removeAllItem()
      this.eventSinks.itemManager.removeAllItem()
    },
    openSettingReview() {
      this.isOpenSettingsReview = true
      this.getGenerateCode()
    },
    setDataStreamEventName(val: string) {
      this.dataStreamEventName = val

      const errors = getValidator("RequiredField").validate(val)
      this.dataStreamEventNameIsError = errors.length > 0
      this.dataStreamEventNameErrorRes = errors.map((e) => e.errorRes).join(",")
    },
    setMasterUrlSpark(val: string){
      this.masterUrlSpark = val;
    },
    eventModalUpdateMap() {
      switch (this.curEditComponentName) {
        case "source - Kafka JSON":
          this.updateSourceKafkaJson()
          break
        case "source - Kafka CSV":
          this.updateSourceKafkaCsv()
          break
        case "source - Kafka CDC":
          this.updateSourceKafkaCdc()
          break
        case "source - Hive":
          this.updateSourceHive()
          break
        case "sink - Kafka JSON":
          this.updateSinkKafkaJson()
          break
        case "sink - Kafka CSV":
          this.updateSinkKafkaCsv()
          break
        case "sink - Mongo":
          this.updateSinkMongo()
          break
        case "sink - Elastic Search":
          this.updateSinkElasticSearch()
          break
      }

      this.isOpenEventModal = false
    },
    getClientTemplate(fullKind: SourceFullKinds | SinkFullKinds, temp: any) {
      switch (fullKind) {
        case "source - Kafka CDC":
          return this.getSourceKafkaCdcClientTemplate(temp)
        case "source - Kafka JSON":
          return this.getSourceKafkaJsonClientTemplate(temp)
        case "source - Kafka CSV":
          return this.getSourceKafkaCsvClientTemplate(temp)
        case "source - Hive":
          return this.getSourceHiveClientTemplate(temp)
        case "sink - Kafka JSON":
          return this.getSinkKafkaJsonClientTemplate(temp)
        case "sink - Kafka CSV":
          return this.getSinkKafkaCsvClientTemplate(temp)
        case "sink - Mongo":
          return this.getSinkMongoClientTemplate(temp)
        case "sink - Elastic Search":
          return this.getSinkElasticSearchClientTemplate(temp)
      }
    },
    getTemplateErrorsOb(fullKind: SourceFullKinds | SinkFullKinds) {
      switch (fullKind) {
        case "source - Kafka CDC":
          return this.deepCloneTarget(this.eventSources.errorTemplate.cdc)
        case "source - Kafka JSON":
          return this.deepCloneTarget(this.eventSources.errorTemplate.json)
        case "source - Kafka CSV":
          return this.deepCloneTarget(this.eventSources.errorTemplate.csv)
        case "source - Hive":
          return this.deepCloneTarget(this.eventSources.errorTemplate.hive)
        case "sink - Kafka JSON":
          return this.deepCloneTarget(this.eventSinks.errorTemplate.json)
        case "sink - Kafka CSV":
          return this.deepCloneTarget(this.eventSinks.errorTemplate.csv)
        case "sink - Mongo":
          return this.deepCloneTarget(this.eventSinks.errorTemplate.mongo)
        case "sink - Elastic Search":
          return this.deepCloneTarget(this.eventSinks.errorTemplate.elasticSearch)
      }
    },
    setCurEventModalItemErrors() {
      switch (this.curEditItemData.fullKind as SourceFullKinds | SinkFullKinds) {
        case "source - Kafka CDC":
          this.setSourceKafkaCdcErrors()
          break
        case "source - Kafka JSON":
          this.setSourceKafkaJsonErrors()
          break
        case "source - Kafka CSV":
          this.setSourceKafkaCsvErrors()
          break
        case "source - Hive":
          this.setSourceHiveErrors()
          break
        case "sink - Kafka JSON":
          this.setSinkKafkaJsonErrors()
          break
        case "sink - Kafka CSV":
          this.setSinkKafkaCsvErrors()
          break
        case "sink - Mongo":
          this.setSinkMongoErrors()
          break
        case "sink - Elastic Search":
          this.setSinkElasticSearch()
          break
      }
    },
    setItemErrors(
      target: SourceMainItems | SinkMainItems,
      actionMap: { [key in ErrorKeys]: Function }
    ) {
      for (const [k, v] of Object.entries(target)) {
        for (const [actionName, action] of Object.entries(actionMap)) {
          if (k === actionName) {
            action(v)
          }
        }
      }
    },
    setSourceKafkaJsonErrors() {
      const mainErrorsActionMap: { [key in keyof SourceKafkaJsonMainErrors]: Function } = {
        "name": this.setSourceKafkaJsonMainName,
        "kafkaBootstrapServers": this.setSourceKafkaJsonMainBootstrapServers,
        "topic": this.setSourceKafkaJsonMainTopic,
        "startingOffsets": this.setSourceKafkaJsonMainStartingOffsets
      }
      this.setItemErrors(this.curEditItemData.clientTemplate.main, mainErrorsActionMap as any)
    },
    setSourceKafkaCsvErrors() {
      const mainErrorsActionMap: { [key in keyof SourceKafkaCsvMainErrors]: Function } = {
        "name": this.setSourceKafkaCsvMainName,
        "kafkaBootstrapServers": this.setSourceKafkaCsvMainKafkaBootstrapServers,
        "topic": this.setSourceKafkaCsvMainTopic,
        "startingOffsets": this.setSourceKafkaCsvMainStartingOffsets,
        "delimiter": this.setSourceKafkaCsvMainDelimiter
      }
      this.setItemErrors(this.curEditItemData.clientTemplate.main, mainErrorsActionMap as any)
    },
    setSourceKafkaCdcErrors() {
      const mainErrorsActionMap: { [key in keyof SourceKafkaCdcMainErrors]: Function } = {
        "name": this.setSourceKafkaCdcMainName,
        "kafkaBootstrapServers": this.setSourceKafkaCdcMainBootstrapServers,
        "topic": this.setSourceKafkaCdcMainTopic,
        "startingOffsets": this.setSourceKafkaCdcMainStartingOffsets
      }
      this.setItemErrors(this.curEditItemData.clientTemplate.main, mainErrorsActionMap as any)
    },
    setSourceHiveErrors() {
      const mainErrorsActionMap: { [key in keyof SourceHiveMainErrors]: Function } = {
        "name": this.setSourceHiveMainName,
        "query": this.setSourceHiveMainQuery,
        "registerTempViewName": this.setSourceHiveMainRegisterTempViewName,
        "refreshSourceName": this.setSourceHiveMainRefreshSourceName,
        "refreshPattern": this.setSourceHiveMainRefreshPattern
      }
      this.setItemErrors(this.curEditItemData.clientTemplate.main, mainErrorsActionMap as any)
    },
    updateSourceKafkaCdc() {
      if (this.curEventModalActionType === "add") {
        this.sourceKafkaCdcMainAdapter(this.curEditItemData.template)
        this.saveSourceKafkaCdcMain()
        this.addNewDataStreamSourceItem()
      }

      if (this.curEventModalActionType === "edit") {
        this.saveSourceKafkaCdcMain()
      }
    },
    updateSourceKafkaJson() {
      if (this.curEventModalActionType === "add") {
        this.sourceKafkaJsonMainAdapter(this.curEditItemData.template)
        this.sourceKafkaJsonCheckerAdapter(this.curEditItemData.template)
        this.sourceKafkaJsonExtrasAdapter(this.curEditItemData.template)
        this.saveSourceKafkaJsonMain()
        this.saveSourceKafkaJsonChecker()
        this.saveSourceKafkaJsonExtras()
        this.addNewDataStreamSourceItem()
      }

      if (this.curEventModalActionType === "edit") {
        this.saveSourceKafkaJsonMain()
        this.saveSourceKafkaJsonChecker()
        this.saveSourceKafkaJsonExtras()
      }

    },
    updateSourceKafkaCsv() {
      if (this.curEventModalActionType === "add") {
        this.sourceKafkaCsvMainAdapter(this.curEditItemData.template)
        this.sourceKafkaCsvCheckerAdapter(this.curEditItemData.template)
        this.saveSourceKafkaCsvMain()
        this.saveSourceKafkaCsvChecker()
        this.addNewDataStreamSourceItem()
      }

      if (this.curEventModalActionType === "edit") {
        this.saveSourceKafkaCsvMain()
        this.saveSourceKafkaCsvChecker()
      }

    },
    updateSourceHive() {
      if (this.curEventModalActionType === "add") {
        this.sourceHiveMainAdapter(this.curEditItemData.template)
        this.saveSourceHiveMain()
        this.addNewDataStreamSourceItem()
      }

      if (this.curEventModalActionType === "edit") {
        this.saveSourceHiveMain()
      }
    },
    updateEventName(val: string) {
      this.curEditItemData.template.name = val
      this.curEditItemData.name = val
      this.curEditItemData.id = `${val} <${this.curEditItemData.kind}>`
    },
    getSourceKafkaCdcClientTemplate(item: any): SourceKafkaCdc {
      return {
        main: this.sourceKafkaCdcMainAdapter(item)
      }
    },
    sourceKafkaCdcMainAdapter(item: any): SourceKafkaCdcMain {
      const mainOptions = item.source_info.kafka_connect_info.main_options
      const formatOptions = item.source_info.kafka_source_format
      const name = this.curUserActionType === "create" ? this.eventSources.name : item.name

      return {
        name: name,
        kafkaBootstrapServers: mainOptions["kafka.bootstrap.servers"],
        topic: mainOptions.topic,
        startingOffsets: mainOptions.startingOffsets,
        dataFormat: formatOptions.data_format,
        openReplacementRules: formatOptions.replacement_rules.enable,
        replacementRules: String(formatOptions.replacement_rules.rules[0])
      }
    },
    saveSourceKafkaCdcMain() {
      const mainOptions = this.curEditItemData.template.source_info.kafka_connect_info.main_options
      const formatOptions = this.curEditItemData.template.source_info.kafka_source_format

      const {
        name, kafkaBootstrapServers,
        topic, startingOffsets, openReplacementRules,
        dataFormat, replacementRules
      } = this.curEditItemData.clientTemplate.main

      this.updateEventName(name)
      mainOptions["kafka.bootstrap.servers"] = kafkaBootstrapServers
      mainOptions.topic = topic
      mainOptions.startingOffsets = startingOffsets
      formatOptions.data_format = dataFormat
      formatOptions.replacement_rules.enable = openReplacementRules
      formatOptions.replacement_rules.rules[0] = replacementRules

      this.curEditItemData.reviewTemplate = this.getClientTemplate(this.curEditItemData.fullKind, this.curEditItemData.template)
      this.curEditItemData.reviewTemplate.main.name = name
    },
    setSourceKafkaCdcMainName(val: string) {
      this.curEditItemData.clientTemplate.main.name = val

      const errors =
        getValidator("RequiredField").validate(val).concat(
          getValidator("DataStreamName").validate(val).concat(
            getValidator("DataStreamNameHasDuplicatedValues").validate(
              {
                val: val,
                compareAry: [
                  ...this.getDataStreamSourceListNames.filter(item => item !== this.curEditItemData.name),
                  ...this.getDataStreamSinkListNames
                ]
              }
            )
          )
        )
      this.curEditItemData.errors.main.name.isError = errors.length > 0
      this.curEditItemData.errors.main.name.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceKafkaCdcMainBootstrapServers(val: string) {
      this.curEditItemData.clientTemplate.main.kafkaBootstrapServers = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.kafkaBootstrapServers.isError = errors.length > 0
      this.curEditItemData.errors.main.kafkaBootstrapServers.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceKafkaCdcMainTopic(val: string) {
      this.curEditItemData.clientTemplate.main.topic = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.topic.isError = errors.length > 0
      this.curEditItemData.errors.main.topic.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceKafkaCdcMainStartingOffsets(val: string) {
      this.curEditItemData.clientTemplate.main.startingOffsets = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.startingOffsets.isError = errors.length > 0
      this.curEditItemData.errors.main.startingOffsets.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceKafkaCdcMainDataFormat(val: string) {
      this.curEditItemData.clientTemplate.main.dataFormat = val
    },
    setSourceKafkaCdcMainIsOpenReplacementRules(val: boolean) {
      this.curEditItemData.clientTemplate.main.openReplacementRules = val
    },
    setSourceKafkaCdcMainReplacementRules(val: string) {
      this.curEditItemData.clientTemplate.main.replacementRules = val
    },
    getSourceKafkaJsonClientTemplate(item: any): SourceKafkaJson {
      return {
        main: this.sourceKafkaJsonMainAdapter(item),
        checker: this.sourceKafkaJsonCheckerAdapter(item),
        extras: this.sourceKafkaJsonExtrasAdapter(item)
      }
    },
    sourceKafkaJsonMainAdapter(item: any): SourceKafkaJsonMain {
      const mainOptions = item.source_info.kafka_connect_info.main_options
      const formatOptions = item.source_info.kafka_source_format
      const name = this.curUserActionType === "create" ? this.eventSources.name : item.name
      
      return {
        name: name,
        kafkaBootstrapServers: mainOptions["kafka.bootstrap.servers"],
        topic: mainOptions.topic,
        startingOffsets: mainOptions.startingOffsets,
        dataFormat: formatOptions.data_format,
        openReplacementRules: formatOptions.replacement_rules.enable,
        replacementRules: String(formatOptions.replacement_rules.rules[0])
      }
    },
    sourceKafkaJsonCheckerAdapter(item: any): SourceKafkaJsonChecker {
      const timeDelayOptions = item.checker.event_time_delay
      const jsonParseOptions = item.checker.json_parse_all_null

      return {
        openTimeDelay: timeDelayOptions.default_handle,
        openAutoDelete: timeDelayOptions.enable,
        colname: timeDelayOptions.colname,
        type: timeDelayOptions.type,
        format: timeDelayOptions.format,
        threshold: timeDelayOptions.threshold,
        openJsonParse: jsonParseOptions.enable,
        kafkaBootstrapServers: jsonParseOptions.main_options["kafka.bootstrap.servers"],
        checkpointLocation: jsonParseOptions.main_options.checkpointLocation,
        topic: jsonParseOptions.main_options.topic,
        stopProcess: jsonParseOptions.stop_process
      }
    },
    sourceKafkaJsonExtrasAdapter(item: any): SourceKafkaJsonExtras {
      const startTimeOptions = item.extra_features.add_start_time
      const hashTagOptions = item.extra_features.hash_tag

      return {
        openStartTime: startTimeOptions.enable,
        format: startTimeOptions.format,
        startTimeColname: startTimeOptions.colname,
        openHashTag: hashTagOptions.enable,
        useColumns: hashTagOptions.use_columns.join(", "),
        hashTagColname: hashTagOptions.colname,
      }
    },
    saveSourceKafkaJsonMain() {
      const mainOptions = this.curEditItemData.template.source_info.kafka_connect_info.main_options
      const formatOptions = this.curEditItemData.template.source_info.kafka_source_format

      const {
        name, kafkaBootstrapServers,
        topic, startingOffsets, openReplacementRules,
        dataFormat, replacementRules
      } = this.curEditItemData.clientTemplate.main

      this.updateEventName(name)
      mainOptions["kafka.bootstrap.servers"] = kafkaBootstrapServers
      mainOptions.topic = topic
      mainOptions.startingOffsets = startingOffsets
      formatOptions.data_format = dataFormat
      formatOptions.replacement_rules.enable = openReplacementRules
      formatOptions.replacement_rules.rules[0] = replacementRules

      this.curEditItemData.reviewTemplate = this.getClientTemplate(this.curEditItemData.fullKind, this.curEditItemData.template)
      this.curEditItemData.reviewTemplate.main.name = name
    },
    saveSourceKafkaJsonChecker() {
      const timeDelayOptions = this.curEditItemData.template.checker.event_time_delay
      const jsonParseOptions = this.curEditItemData.template.checker.json_parse_all_null

      const {
        openTimeDelay, openAutoDelete,
        colname, type, format,
        threshold, openJsonParse,
        kafkaBootstrapServers,
        checkpointLocation,
        topic, stopProcess
      } = this.curEditItemData.clientTemplate.checker

      timeDelayOptions.default_handle = openTimeDelay
      timeDelayOptions.enable = openAutoDelete
      timeDelayOptions.colname = colname
      timeDelayOptions.type = type
      timeDelayOptions.format = format
      timeDelayOptions.threshold = Number(threshold)
      jsonParseOptions.enable = openJsonParse
      jsonParseOptions.main_options["kafka.bootstrap.servers"] = kafkaBootstrapServers
      jsonParseOptions.main_options.checkpointLocation = checkpointLocation
      jsonParseOptions.main_options.topic = topic
      jsonParseOptions.stop_process = stopProcess

      this.curEditItemData.reviewTemplate = this.getClientTemplate(this.curEditItemData.fullKind, this.curEditItemData.template)
    },
    saveSourceKafkaJsonExtras() {
      const startTimeOptions = this.curEditItemData.template.extra_features.add_start_time
      const hashTagOptions = this.curEditItemData.template.extra_features.hash_tag

      const {
        openStartTime, format,
        startTimeColname, openHashTag,
        useColumns, hashTagColname
      } = this.curEditItemData.clientTemplate.extras

      startTimeOptions.enable = openStartTime
      startTimeOptions.format = format
      startTimeOptions.colname = startTimeColname
      hashTagOptions.enable = openHashTag
      hashTagOptions.use_columns = useColumns.split(", ")
      hashTagOptions.colname = hashTagColname

      this.curEditItemData.reviewTemplate = this.getClientTemplate(this.curEditItemData.fullKind, this.curEditItemData.template)
    },
    setSourceKafkaJsonMainName(val: string) {
      this.curEditItemData.clientTemplate.main.name = val

      const errors =
        getValidator("RequiredField").validate(val).concat(
          getValidator("DataStreamName").validate(val).concat(
            getValidator("DataStreamNameHasDuplicatedValues").validate(
              {
                val: val,
                compareAry: [
                  ...this.getDataStreamSourceListNames.filter(item => item !== this.curEditItemData.name),
                  ...this.getDataStreamSinkListNames
                ]
              }
            )
          )
        )
      this.curEditItemData.errors.main.name.isError = errors.length > 0
      this.curEditItemData.errors.main.name.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceKafkaJsonMainBootstrapServers(val: string) {
      this.curEditItemData.clientTemplate.main.kafkaBootstrapServers = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.kafkaBootstrapServers.isError = errors.length > 0
      this.curEditItemData.errors.main.kafkaBootstrapServers.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceKafkaJsonMainTopic(val: string) {
      this.curEditItemData.clientTemplate.main.topic = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.topic.isError = errors.length > 0
      this.curEditItemData.errors.main.topic.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceKafkaJsonMainStartingOffsets(val: string) {
      this.curEditItemData.clientTemplate.main.startingOffsets = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.startingOffsets.isError = errors.length > 0
      this.curEditItemData.errors.main.startingOffsets.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceKafkaJsonMainDataFormat(val: string) {
      this.curEditItemData.clientTemplate.main.dataFormat = val
    },
    setSourceKafkaJsonMainIsOpenReplacementRules(val: boolean) {
      this.curEditItemData.clientTemplate.main.openReplacementRules = val
    },
    setSourceKafkaJsonMainReplacementRules(val: string) {
      this.curEditItemData.clientTemplate.main.replacementRules = val
    },
    setSourceKafkaJsonCheckerTimeDelay(val: boolean) {
      this.curEditItemData.clientTemplate.checker.openTimeDelay = val
    },
    setSourceKafkaJsonCheckerAutoDelete(val: boolean) {
      this.curEditItemData.clientTemplate.checker.openAutoDelete = val
    },
    setSourceKafkaJsonCheckerColname(val: string) {
      this.curEditItemData.clientTemplate.checker.colname = val
    },
    setSourceKafkaJsonCheckerType(val: string) {
      this.curEditItemData.clientTemplate.checker.type = val
    },
    setSourceKafkaJsonCheckerFormat(val: string) {
      this.curEditItemData.clientTemplate.checker.format = val
    },
    setSourceKafkaJsonCheckerThreshold(val: number) {
      this.curEditItemData.clientTemplate.checker.threshold = val
    },
    setSourceKafkaJsonCheckerJsonParse(val: boolean) {
      this.curEditItemData.clientTemplate.checker.openJsonParse = val
    },
    setSourceKafkaJsonCheckerKafkaBootstrapServers(val: string) {
      this.curEditItemData.clientTemplate.checker.kafkaBootstrapServers = val
    },
    setSourceKafkaJsonCheckerCheckpointLocation(val: string) {
      this.curEditItemData.clientTemplate.checker.checkpointLocation = val
    },
    setSourceKafkaJsonCheckerTopic(val: string) {
      this.curEditItemData.clientTemplate.checker.topic = val
    },
    setSourceKafkaJsonCheckerStopProcess(val: string) {
      this.curEditItemData.clientTemplate.checker.stopProcess = val
    },
    setSourceKafkaJsonExtrasStartTime(val: boolean) {
      this.curEditItemData.clientTemplate.extras.openStartTime = val
    },
    setSourceKafkaJsonExtrasFormat(val: string) {
      this.curEditItemData.clientTemplate.extras.format = val
    },
    setSourceKafkaJsonExtrasStartTimeColname(val: string) {
      this.curEditItemData.clientTemplate.extras.startTimeColname = val
    },
    setSourceKafkaJsonExtrasHashTag(val: boolean) {
      this.curEditItemData.clientTemplate.extras.openHashTag = val
    },
    setSourceKafkaJsonExtrasUseColumns(val: string) {
      this.curEditItemData.clientTemplate.extras.useColumns = val
    },
    setSourceKafkaJsonExtrasHashTagColname(val: string) {
      this.curEditItemData.clientTemplate.extras.hashTagColname = val
    },
    getSourceKafkaCsvClientTemplate(item: any) {
      return {
        main: this.sourceKafkaCsvMainAdapter(item),
        checker: this.sourceKafkaCsvCheckerAdapter(item)
      }
    },
    sourceKafkaCsvMainAdapter(item: any): SourceKafkaCsvMain {
      const mainOptions = item.source_info.kafka_connect_info.main_options
      const formatOptions = item.source_info.kafka_source_format
      const name = this.curUserActionType === "create" ? this.eventSources.name : item.name
      
      return {
        name: name,
        kafkaBootstrapServers: mainOptions["kafka.bootstrap.servers"],
        topic: mainOptions.topic,
        startingOffsets: mainOptions.startingOffsets,
        delimiter: formatOptions.delimiter,
        assignColname: formatOptions.assign_colname.join(", "),
        openReplacementRules: formatOptions.replacement_rules.enable,
        replacementRules: String(formatOptions.replacement_rules.rules[0])
      }
    },
    sourceKafkaCsvCheckerAdapter(item: any) {
      const timeDelayOptions = item.checker.event_time_delay
      const csvFieldCountMismatchOptions = item.checker.csv_field_count_mismatch

      return {
        openTimeDelay: timeDelayOptions.default_handle,
        openAutoDelete: timeDelayOptions.enable,
        colname: timeDelayOptions.colname,
        type: timeDelayOptions.type,
        format: timeDelayOptions.format,
        threshold: timeDelayOptions.threshold,
        openCsvFieldCountMismatch: csvFieldCountMismatchOptions.enable,
        kafkaBootstrapServers: csvFieldCountMismatchOptions.main_options["kafka.bootstrap.servers"],
        checkpointLocation: csvFieldCountMismatchOptions.main_options.checkpointLocation,
        topic: csvFieldCountMismatchOptions.main_options.topic,
        errorConditions: csvFieldCountMismatchOptions.error_condition,
        stopProcess: csvFieldCountMismatchOptions.stop_process
      }
    },
    saveSourceKafkaCsvMain() {
      const mainOptions = this.curEditItemData.template.source_info.kafka_connect_info.main_options
      const formatOptions = this.curEditItemData.template.source_info.kafka_source_format

      const {
        name, kafkaBootstrapServers,
        topic, startingOffsets,
        delimiter, assignColname,
        openReplacementRules ,replacementRules
      } = this.curEditItemData.clientTemplate.main

      this.updateEventName(name)
      mainOptions["kafka.bootstrap.servers"] = kafkaBootstrapServers
      mainOptions.topic = topic
      mainOptions.startingOffsets = startingOffsets
      formatOptions.delimiter = delimiter
      formatOptions.assign_colname = assignColname.split(", ")
      formatOptions.replacement_rules.enable = openReplacementRules
      formatOptions.replacement_rules.rules[0] = replacementRules

      this.curEditItemData.reviewTemplate = this.getClientTemplate(this.curEditItemData.fullKind, this.curEditItemData.template)
      this.curEditItemData.reviewTemplate.main.name = name
    },
    saveSourceKafkaCsvChecker() {
      const timeDelayOptions = this.curEditItemData.template.checker.event_time_delay
      const csvFieldCountMismatchOptions = this.curEditItemData.template.checker.csv_field_count_mismatch

      const {
        openTimeDelay, openAutoDelete,
        colname, type, format,
        threshold, openCsvFieldCountMismatch,
        kafkaBootstrapServers, checkpointLocation,
        topic, errorConditions, stopProcess
      } = this.curEditItemData.clientTemplate.checker

      timeDelayOptions.default_handle = openTimeDelay
      timeDelayOptions.enable = openAutoDelete
      timeDelayOptions.colname = colname
      timeDelayOptions.type = type
      timeDelayOptions.format = format
      timeDelayOptions.threshold = Number(threshold)
      csvFieldCountMismatchOptions.enable = openCsvFieldCountMismatch
      csvFieldCountMismatchOptions.main_options["kafka.bootstrap.servers"] = kafkaBootstrapServers
      csvFieldCountMismatchOptions.main_options.checkpointLocation = checkpointLocation
      csvFieldCountMismatchOptions.main_options.topic = topic
      csvFieldCountMismatchOptions.error_condition = errorConditions
      csvFieldCountMismatchOptions.stop_process = stopProcess

      this.curEditItemData.reviewTemplate = this.getClientTemplate(this.curEditItemData.fullKind, this.curEditItemData.template)
    },
    setSourceKafkaCsvMainName(val: string) {
      this.curEditItemData.clientTemplate.main.name = val

      const errors =
        getValidator("RequiredField").validate(val).concat(
          getValidator("DataStreamName").validate(val).concat(
            getValidator("DataStreamNameHasDuplicatedValues").validate(
              {
                val: val,
                compareAry: [
                  ...this.getDataStreamSourceListNames.filter(item => item !== this.curEditItemData.name),
                  ...this.getDataStreamSinkListNames
                ]
              }
            )
          )
        )
      this.curEditItemData.errors.main.name.isError = errors.length > 0
      this.curEditItemData.errors.main.name.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceKafkaCsvMainKafkaBootstrapServers(val: string) {
      this.curEditItemData.clientTemplate.main.kafkaBootstrapServers = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.kafkaBootstrapServers.isError = errors.length > 0
      this.curEditItemData.errors.main.kafkaBootstrapServers.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceKafkaCsvMainTopic(val: string) {
      this.curEditItemData.clientTemplate.main.topic = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.topic.isError = errors.length > 0
      this.curEditItemData.errors.main.topic.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceKafkaCsvMainStartingOffsets(val: string) {
      this.curEditItemData.clientTemplate.main.startingOffsets = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.startingOffsets.isError = errors.length > 0
      this.curEditItemData.errors.main.startingOffsets.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceKafkaCsvMainDelimiter(val: string) {
      this.curEditItemData.clientTemplate.main.delimiter = val
      
      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.delimiter.isError = errors.length > 0
      this.curEditItemData.errors.main.delimiter.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceKafkaCsvMainAssignColname(val: string) {
      this.curEditItemData.clientTemplate.main.assignColname = val
    },
    setSourceKafkaCsvMainIsOpenReplacementRules(val: boolean) {
      this.curEditItemData.clientTemplate.main.openReplacementRules = val
    },
    setSourceKafkaCsvMainReplacementRules(val: string) {
      this.curEditItemData.clientTemplate.main.replacementRules = val
    },
    setSourceKafkaCsvCheckerTimeDelay(val: boolean) {
      this.curEditItemData.clientTemplate.checker.openTimeDelay = val
    },
    setSourceKafkaCsvCheckerAutoDelete(val: boolean) {
      this.curEditItemData.clientTemplate.checker.openAutoDelete = val
    },
    setSourceKafkaCsvCheckerColname(val: string) {
      this.curEditItemData.clientTemplate.checker.colname = val
    },
    setSourceKafkaCsvCheckerType(val: string) {
      this.curEditItemData.clientTemplate.checker.type = val
    },
    setSourceKafkaCsvCheckerFormat(val: string) {
      this.curEditItemData.clientTemplate.checker.format = val
    },
    setSourceKafkaCsvCheckerThreshold(val: number) {
      this.curEditItemData.clientTemplate.checker.threshold = val
    },
    setSourceKafkaCsvCheckerCsvFieldCountMismatch(val: boolean) {
      this.curEditItemData.clientTemplate.checker.openCsvFieldCountMismatch = val
    },
    setSourceKafkaCsvCheckerKafkaBootstrapServers(val: string) {
      this.curEditItemData.clientTemplate.checker.kafkaBootstrapServers = val
    },
    setSourceKafkaCsvCheckerCheckpointLocation(val: string) {
      this.curEditItemData.clientTemplate.checker.checkpointLocation = val
    },
    setSourceKafkaCsvCheckerTopic(val: string) {
      this.curEditItemData.clientTemplate.checker.topic = val
    },
    updateSourceKafkaCsvCheckerErrorConditions(val: string) {
      this.sourceCsvCheckerErrorConditionListActiveIdx =
        this.errorConditionsList.findIndex(item => item.name === val)
    },
    setSourceKafkaCsvCheckerErrorConditions(val: { name: string }) {
      this.updateSourceKafkaCsvCheckerErrorConditions(val.name)
      this.curEditItemData.clientTemplate.checker.errorConditions = val.name
    },
    setSourceKafkaCsvCheckerStopProcess(val: string) {
      this.curEditItemData.clientTemplate.checker.stopProcess = val
    },
    getSourceHiveClientTemplate(item: any): SourceHive {
      return {
        main: this.sourceHiveMainAdapter(item)
      }
    },
    sourceHiveMainAdapter(item: any): SourceHiveMain {
      const refreshOptions = item.refresh_info
      const mainOptions = item.source_info
      const name = this.curUserActionType === "create" ? this.eventSources.name : item.name

      return {
        name: name,
        query: mainOptions.query,
        registerTempViewName: mainOptions.register_temp_view_name,
        openUpdateHiveTable: refreshOptions.enable,
        refreshSourceName: refreshOptions.refresh_source_name,
        refreshPattern: refreshOptions.refresh_pattern
      }
    },
    saveSourceHiveMain() {
      const refreshOptions = this.curEditItemData.template.refresh_info
      const mainOptions = this.curEditItemData.template.source_info

      const {
        name, query, registerTempViewName,
        openUpdateHiveTable, refreshSourceName, refreshPattern
      } = this.curEditItemData.clientTemplate.main

      this.updateEventName(name)
      mainOptions.query = query
      mainOptions.register_temp_view_name = registerTempViewName
      refreshOptions.enable = openUpdateHiveTable
      refreshOptions.refresh_source_name = refreshSourceName
      refreshOptions.refresh_pattern = refreshPattern

      this.curEditItemData.reviewTemplate = this.getClientTemplate(this.curEditItemData.fullKind, this.curEditItemData.template)
      this.curEditItemData.reviewTemplate.main.name = name
    },
    setSourceHiveMainName(val: string) {
      this.curEditItemData.clientTemplate.main.name = val

      const errors =
        getValidator("RequiredField").validate(val).concat(
          getValidator("DataStreamName").validate(val).concat(
            getValidator("DataStreamNameHasDuplicatedValues").validate(
              {
                val: val,
                compareAry: [
                  ...this.getDataStreamSourceListNames.filter(item => item !== this.curEditItemData.name),
                  ...this.getDataStreamSinkListNames
                ]
              }
            )
          )
        )
      this.curEditItemData.errors.main.name.isError = errors.length > 0
      this.curEditItemData.errors.main.name.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceHiveMainQuery(val: string) {
      this.curEditItemData.clientTemplate.main.query = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.query.isError = errors.length > 0
      this.curEditItemData.errors.main.query.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceHiveMainRegisterTempViewName(val: string) {
      this.curEditItemData.clientTemplate.main.registerTempViewName = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.registerTempViewName.isError = errors.length > 0
      this.curEditItemData.errors.main.registerTempViewName.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceHiveMainRefreshSourceName(val: string) {
      this.curEditItemData.clientTemplate.main.refreshSourceName = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.refreshSourceName.isError = errors.length > 0
      this.curEditItemData.errors.main.refreshSourceName.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSourceHiveMainUpdateHiveTable(val: boolean) {
      this.curEditItemData.clientTemplate.main.openUpdateHiveTable = val
    },
    setSourceHiveMainRefreshPattern(val: string) {
      this.curEditItemData.clientTemplate.main.refreshPattern = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.refreshPattern.isError = errors.length > 0
      this.curEditItemData.errors.main.refreshPattern.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    updateSinkKafkaJson() {
      if (this.curEventModalActionType === "add") {
        this.sinkKafkaJsonMainAdapter(this.curEditItemData.template)
        this.saveSinkKafkaJsonMain()
        this.addNewDataStreamSinkItem()
      }

      if (this.curEventModalActionType === "edit") {
        this.saveSinkKafkaJsonMain()
      }
    },
    updateSinkKafkaCsv() {
      if (this.curEventModalActionType === "add") {
        this.sinkKafkaCsvMainAdapter(this.curEditItemData.template)
        this.saveSinkKafkaCsvMain()
        this.addNewDataStreamSinkItem()
      }

      if (this.curEventModalActionType === "edit") {
        this.saveSinkKafkaCsvMain()
      }
    },
    updateSinkMongo() {
      if (this.curEventModalActionType === "add") {
        this.sinkMongoMainAdapter(this.curEditItemData.template)
        this.saveSinkMongoMain()
        this.addNewDataStreamSinkItem()
      }

      if (this.curEventModalActionType === "edit") {
        this.saveSinkMongoMain()
      }
    },
    updateSinkElasticSearch() {
      if (this.curEventModalActionType === "add") {
        this.sinkElasticSearchMainAdapter(this.curEditItemData.template)
        this.saveSinkElasticSearchMain()
        this.addNewDataStreamSinkItem()
      }

      if (this.curEventModalActionType === "edit") {
        this.saveSinkElasticSearchMain()
      }
    },
    getSinkKafkaJsonClientTemplate(item: any) {
      return {
        main: this.sinkKafkaJsonMainAdapter(item)
      }
    },
    getSinkKafkaCsvClientTemplate(item: any) {
      return {
        main: this.sinkKafkaCsvMainAdapter(item)
      }
    },
    getSinkMongoClientTemplate(item: any) {
      return {
        main: this.sinkMongoMainAdapter(item)
      }
    },
    getSinkElasticSearchClientTemplate(item: any) {
      return {
        main: this.sinkElasticSearchMainAdapter(item)
      }
    },
    setSinkKafkaJsonErrors() {
      const mainErrorsActionMap: { [key in keyof SinkKafkaJsonMainErrors]: Function } = {
        "name": this.setSinkKafkaJsonMainName,
        "kafkaBootstrapServers": this.setSinkKafkaJsonMainKafkaBootstrapServers,
        "topic": this.setSinkKafkaJsonMainTopic,
        "checkpointLocation": this.setSinkKafkaJsonMainCheckpointLocation,
      }
      this.setItemErrors(this.curEditItemData.clientTemplate.main, mainErrorsActionMap as any)
    },
    setSinkKafkaCsvErrors() {
      const mainErrorsActionMap: { [key in keyof SinkKafkaCsvMainErrors]: Function } = {
        "name": this.setSinkKafkaCsvMainName,
        "kafkaBootstrapServers": this.setSinkKafkaCsvMainKafkaBootstrapServers,
        "topic": this.setSinkKafkaCsvMainTopic,
        "checkpointLocation": this.setSinkKafkaCsvMainCheckpointLocation,
        "delimiter": this.setSinkKafkaCsvMainDelimiter
      }
      this.setItemErrors(this.curEditItemData.clientTemplate.main, mainErrorsActionMap as any)
    },
    setSinkMongoErrors() {
      const mainErrorsActionMap: { [key in keyof SinkMongoMainErrors]: Function } = {
        "name": this.setSinkMongoName,
        "mongoDbUri": this.setSinkMongoMongoDbUri,
        "databaseName": this.setSinkMongoDatabaseName,
        "checkpointLocation": this.setSinkMongoCheckpointLocation,
        "collection": this.setSinkMongoCollection
      }
      this.setItemErrors(this.curEditItemData.clientTemplate.main, mainErrorsActionMap as any)
    },
    setSinkElasticSearch() {
      const mainErrorsActionMap: { [key in keyof SinkElasticSearchMainErrors]: Function } = {
        "name": this.setSinkElasticSearchMainName,
        "esNodes": this.setSinkElasticSearchMainEsNodes,
        "checkpointLocation": this.setSinkElasticSearchMainCheckpointLocation
      }
      this.setItemErrors(this.curEditItemData.clientTemplate.main, mainErrorsActionMap as any)
    },
    sinkKafkaJsonMainAdapter(item: any) {
      const sinkInfo = item.sink_info
      const name = this.curUserActionType === "create" ? this.eventSinks.name : item.name

      return {
        name: name,
        kafkaBootstrapServers: sinkInfo.main_options["kafka.bootstrap.servers"],
        topic: sinkInfo.main_options.topic,
        checkpointLocation: sinkInfo.main_options.checkpointLocation,
        outputMode: sinkInfo.output_mode,
        batchPeriod: sinkInfo.batch_period
      }
    },
    saveSinkKafkaJsonMain() {
      const sinkInfo = this.curEditItemData.template.sink_info

      const {
        name, kafkaBootstrapServers,
        topic, checkpointLocation,
        outputMode, batchPeriod
      } = this.curEditItemData.clientTemplate.main

      this.updateEventName(name)
      sinkInfo.main_options["kafka.bootstrap.servers"] = kafkaBootstrapServers
      sinkInfo.main_options.topic = topic
      sinkInfo.main_options.checkpointLocation = checkpointLocation
      sinkInfo.output_mode = outputMode
      sinkInfo.batch_period = Number(batchPeriod)

      this.curEditItemData.reviewTemplate = this.getClientTemplate(this.curEditItemData.fullKind, this.curEditItemData.template)
      this.curEditItemData.reviewTemplate.main.name = name
    },
    setSinkKafkaJsonMainName(val: string) {
      this.curEditItemData.clientTemplate.main.name = val

      const errors =
        getValidator("RequiredField").validate(val).concat(
          getValidator("DataStreamName").validate(val).concat(
            getValidator("DataStreamNameHasDuplicatedValues").validate(
              {
                val: val,
                compareAry: [
                  ...this.getDataStreamSourceListNames,
                  ...this.getDataStreamSinkListNames.filter(item => item !== this.curEditItemData.name)
                ]
              }
            )
          )
        )
      this.curEditItemData.errors.main.name.isError = errors.length > 0
      this.curEditItemData.errors.main.name.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSinkKafkaJsonMainKafkaBootstrapServers(val: string) {
      this.curEditItemData.clientTemplate.main.kafkaBootstrapServers = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.kafkaBootstrapServers.isError = errors.length > 0
      this.curEditItemData.errors.main.kafkaBootstrapServers.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSinkKafkaJsonMainTopic(val: string) {
      this.curEditItemData.clientTemplate.main.topic = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.topic.isError = errors.length > 0
      this.curEditItemData.errors.main.topic.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSinkKafkaJsonMainCheckpointLocation(val: string) {
      this.curEditItemData.clientTemplate.main.checkpointLocation = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.checkpointLocation.isError = errors.length > 0
      this.curEditItemData.errors.main.checkpointLocation.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    updateSinkKafkaJsonMainOutputMode(val: string) {
      this.sinkJsonMainOutputModeListActiveIdx =
        this.outputModeList.findIndex(item => item.name === val)
    },
    setSinkKafkaJsonMainOutputMode(val: { name: string }) {
      this.updateSinkKafkaJsonMainOutputMode(val.name)
      this.curEditItemData.clientTemplate.main.outputMode = val.name
    },
    setSinkKafkaJsonMainBatchPeriod(val: number) {
      this.curEditItemData.clientTemplate.main.batchPeriod = val
    },
    sinkKafkaCsvMainAdapter(item: any) {
      const sinkInfo = item.sink_info
      const name = this.curUserActionType === "create" ? this.eventSinks.name : item.name

      return {
        name: name,
        kafkaBootstrapServers: sinkInfo.main_options["kafka.bootstrap.servers"],
        topic: sinkInfo.main_options.topic,
        checkpointLocation: sinkInfo.main_options.checkpointLocation,
        delimiter: sinkInfo.delimiter,
        outputMode: sinkInfo.output_mode,
        batchPeriod: sinkInfo.batch_period
      }
    },
    saveSinkKafkaCsvMain() {
      const sinkInfo = this.curEditItemData.template.sink_info

      const {
        name, kafkaBootstrapServers,
        topic, checkpointLocation,
        delimiter, outputMode, batchPeriod
      } = this.curEditItemData.clientTemplate.main

      this.updateEventName(name)
      sinkInfo.main_options["kafka.bootstrap.servers"] = kafkaBootstrapServers
      sinkInfo.main_options.topic = topic
      sinkInfo.main_options.checkpointLocation = checkpointLocation
      sinkInfo.delimiter = delimiter
      sinkInfo.output_mode = outputMode
      sinkInfo.batch_period = Number(batchPeriod)

      this.curEditItemData.reviewTemplate = this.getClientTemplate(this.curEditItemData.fullKind, this.curEditItemData.template)
      this.curEditItemData.reviewTemplate.main.name = name
    },
    setSinkKafkaCsvMainName(val: string) {
      this.curEditItemData.clientTemplate.main.name = val

      const errors =
        getValidator("RequiredField").validate(val).concat(
          getValidator("DataStreamName").validate(val).concat(
            getValidator("DataStreamNameHasDuplicatedValues").validate(
              {
                val: val,
                compareAry: [
                  ...this.getDataStreamSourceListNames,
                  ...this.getDataStreamSinkListNames.filter(item => item !== this.curEditItemData.name)
                ]
              }
            )
          )
        )
      this.curEditItemData.errors.main.name.isError = errors.length > 0
      this.curEditItemData.errors.main.name.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSinkKafkaCsvMainKafkaBootstrapServers(val: string) {
      this.curEditItemData.clientTemplate.main.kafkaBootstrapServers = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.kafkaBootstrapServers.isError = errors.length > 0
      this.curEditItemData.errors.main.kafkaBootstrapServers.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSinkKafkaCsvMainTopic(val: string) {
      this.curEditItemData.clientTemplate.main.topic = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.topic.isError = errors.length > 0
      this.curEditItemData.errors.main.topic.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSinkKafkaCsvMainCheckpointLocation(val: string) {
      this.curEditItemData.clientTemplate.main.checkpointLocation = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.checkpointLocation.isError = errors.length > 0
      this.curEditItemData.errors.main.checkpointLocation.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSinkKafkaCsvMainDelimiter(val: string) {
      this.curEditItemData.clientTemplate.main.delimiter = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.delimiter.isError = errors.length > 0
      this.curEditItemData.errors.main.delimiter.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    updateSinkKafkaCsvMainOutputMode(val: string) {
      this.sinkCsvMainOutputModeListActiveIdx =
        this.outputModeList.findIndex(item => item.name === val)
    },
    setSinkKafkaCsvMainOutputMode(val: { name: string }) {
      this.updateSinkKafkaCsvMainOutputMode(val.name)
      this.curEditItemData.clientTemplate.main.outputMode = val.name
    },
    setSinkKafkaCsvMainBatchPeriod(val: number) {
      this.curEditItemData.clientTemplate.main.batchPeriod = val
    },
    sinkMongoMainAdapter(item: any) {
      const sinkInfo = item.sink_info
      const name = this.curUserActionType === "create" ? this.eventSinks.name : item.name

      return {
        name: name,
        mongoDbUri: sinkInfo.main_options["spark.mongodb.output.uri"],
        databaseName: sinkInfo.main_options.database,
        checkpointLocation: sinkInfo.main_options.checkpointLocation,
        collection: sinkInfo.main_options.collection,
        outputMode: sinkInfo.output_mode,
        batchPeriod: sinkInfo.batch_period
      }
    },
    saveSinkMongoMain() {
      const sinkInfo = this.curEditItemData.template.sink_info

      const {
        name, mongoDbUri, databaseName,
        checkpointLocation, collection,
        outputMode, batchPeriod
      } = this.curEditItemData.clientTemplate.main

      this.updateEventName(name)
      sinkInfo.main_options["spark.mongodb.output.uri"] = mongoDbUri
      sinkInfo.main_options.database = databaseName
      sinkInfo.main_options.checkpointLocation = checkpointLocation
      sinkInfo.main_options.collection = collection
      sinkInfo.output_mode = outputMode
      sinkInfo.batch_period = Number(batchPeriod)

      this.curEditItemData.reviewTemplate = this.getClientTemplate(this.curEditItemData.fullKind, this.curEditItemData.template)
      this.curEditItemData.reviewTemplate.main.name = name
    },
    setSinkMongoName(val: string) {
      this.curEditItemData.clientTemplate.main.name = val

      const errors =
        getValidator("RequiredField").validate(val).concat(
          getValidator("DataStreamName").validate(val).concat(
            getValidator("DataStreamNameHasDuplicatedValues").validate(
              {
                val: val,
                compareAry: [
                  ...this.getDataStreamSourceListNames,
                  ...this.getDataStreamSinkListNames.filter(item => item !== this.curEditItemData.name)
                ]
              }
            )
          )
        )
      this.curEditItemData.errors.main.name.isError = errors.length > 0
      this.curEditItemData.errors.main.name.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSinkMongoMongoDbUri(val: string) {
      this.curEditItemData.clientTemplate.main.mongoDbUri = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.mongoDbUri.isError = errors.length > 0
      this.curEditItemData.errors.main.mongoDbUri.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSinkMongoDatabaseName(val: string) {
      this.curEditItemData.clientTemplate.main.databaseName = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.databaseName.isError = errors.length > 0
      this.curEditItemData.errors.main.databaseName.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSinkMongoCheckpointLocation(val: string) {
      this.curEditItemData.clientTemplate.main.checkpointLocation = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.checkpointLocation.isError = errors.length > 0
      this.curEditItemData.errors.main.checkpointLocation.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSinkMongoCollection(val: string) {
      this.curEditItemData.clientTemplate.main.collection = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.collection.isError = errors.length > 0
      this.curEditItemData.errors.main.collection.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    updateSinkMongoMainOutputMode(val: string) {
      this.sinkMongoMainOutputModeListActiveIdx =
        this.outputModeList.findIndex(item => item.name === val)
    },
    setSinkMongoMainOutputMode(val: { name: string }) {
      this.updateSinkMongoMainOutputMode(val.name)
      this.curEditItemData.clientTemplate.main.outputMode = val.name
    },
    setSinkMongoMainBatchPeriod(val: number) {
      this.curEditItemData.clientTemplate.main.batchPeriod = val
    },
    sinkElasticSearchMainAdapter(item: any) {
      const sinkInfo = item.sink_info
      const name = this.curUserActionType === "create" ? this.eventSinks.name : item.name

      return {
        name: name,
        esNodes: sinkInfo.main_options["es.nodes"],
        checkpointLocation: sinkInfo.main_options.checkpointLocation,
        openUseDynamic: sinkInfo.write_index.use_dynamic,
        dynamicWriteByColumn: sinkInfo.write_index.dynamic_write_by_column,
        staticWriteToIndex: sinkInfo.write_index.static_write_to_index,
        outputMode: sinkInfo.output_mode,
        esNodesWanOnly: sinkInfo.extra_options["es.nodes.wan.only"] === "true" ? true : false,
        batchPeriod: sinkInfo.batch_period
      }
    },
    saveSinkElasticSearchMain() {
      const sinkInfo = this.curEditItemData.template.sink_info

      const {
        name, esNodes, checkpointLocation,
        openUseDynamic, dynamicWriteByColumn,
        staticWriteToIndex, outputMode, esNodesWanOnly,
        batchPeriod
      } = this.curEditItemData.clientTemplate.main

      this.updateEventName(name)
      sinkInfo.main_options["es.nodes"] = esNodes
      sinkInfo.main_options.checkpointLocation = checkpointLocation
      sinkInfo.write_index.use_dynamic = openUseDynamic
      sinkInfo.write_index.dynamic_write_by_column = dynamicWriteByColumn
      sinkInfo.write_index.static_write_to_index = staticWriteToIndex
      sinkInfo.output_mode = outputMode
      sinkInfo.extra_options["es.nodes.wan.only"] = String(esNodesWanOnly)
      sinkInfo.batch_period = Number(batchPeriod)

      this.curEditItemData.reviewTemplate = this.getClientTemplate(this.curEditItemData.fullKind, this.curEditItemData.template)
      this.curEditItemData.reviewTemplate.main.name = name
    },
    setSinkElasticSearchMainName(val: string) {
      this.curEditItemData.clientTemplate.main.name = val

      const errors =
        getValidator("RequiredField").validate(val).concat(
          getValidator("DataStreamName").validate(val).concat(
            getValidator("DataStreamNameHasDuplicatedValues").validate(
              {
                val: val,
                compareAry: [
                  ...this.getDataStreamSourceListNames,
                  ...this.getDataStreamSinkListNames.filter(item => item !== this.curEditItemData.name)
                ]
              }
            )
          )
        )
      this.curEditItemData.errors.main.name.isError = errors.length > 0
      this.curEditItemData.errors.main.name.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSinkElasticSearchMainEsNodes(val: string) {
      this.curEditItemData.clientTemplate.main.esNodes = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.esNodes.isError = errors.length > 0
      this.curEditItemData.errors.main.esNodes.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSinkElasticSearchMainCheckpointLocation(val: string) {
      this.curEditItemData.clientTemplate.main.checkpointLocation = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.checkpointLocation.isError = errors.length > 0
      this.curEditItemData.errors.main.checkpointLocation.errorRes = errors.map((e) => e.errorRes).join(",")
    },
    setSinkElasticSearchMainUseDynamic(val: boolean) {
      this.curEditItemData.clientTemplate.main.openUseDynamic = val
    },
    setSinkElasticSearchMainDynamicWriteByColumn(val: string) {
      this.curEditItemData.clientTemplate.main.dynamicWriteByColumn = val
    },
    setSinkElasticSearchMainStaticWriteToIndex(val: string) {
      this.curEditItemData.clientTemplate.main.staticWriteToIndex = val
    },
    updateSinkElasticSearchMainOutputMode(val: string) {
      this.sinkElasticSearchMainOutputModeListActiveIdx =
        this.outputModeList.findIndex(item => item.name === val)
    },
    setSinkElasticSearchMainOutputMode(val: { name: string }) {
      this.updateSinkElasticSearchMainOutputMode(val.name)
      this.curEditItemData.clientTemplate.main.outputMode = val.name
    },
    setSinkElasticSearchMainEsNodesWanOnly(val: boolean) {
      this.curEditItemData.clientTemplate.main.esNodesWanOnly = val
    },
    setSinkElasticSearchMainBatchPeriod(val: number) {
      this.curEditItemData.clientTemplate.main.batchPeriod = val
    },
    updateSourceKafkaJsonTabListActiveIdx(val: number) {
      this.sourceKafkaJsonTabListActiveIdx = val
    },
    updateSourceKafkaCsvTabListActiveIdx(val: number) {
      this.sourceKafkaCsvTabListActiveIdx = val
    },
    updateSourceKafkaCdcTabListActiveIdx(val: number) {
      this.sourceKafkaCdcTabListActiveIdx = val
    },
    updateSourceHiveTabListActiveIdx(val: number) {
      this.sourceHiveTabListActiveIdx = val
    },
    updateCurTabIndex(val: number) {
      this.tabSelectedIndex = val
      this.router.push({ path: `/main/${this.getCurRoute}` })
    },
    setDataStreamSourceName(val: string) {
      this.eventSources.name = val

      const errors =
        getValidator("RequiredField").validate(val).concat(
          getValidator("DataStreamName").validate(val).concat(
            getValidator("DataStreamNameHasDuplicatedValues").validate(
              {
                val: val,
                compareAry: [
                  ...this.getDataStreamSourceListNames,
                  ...this.getDataStreamSinkListNames
                ]
              }
            )
          )
        )
      
      this.eventSources.nameIsError = errors.length > 0
      this.eventSources.nameErrorRes = errors.map((e) => e.errorRes).join(",")
    },
    setDataStreamSourceKind(val: { name: string, index: number }) {
      this.eventSources.kind = val.name
      this.eventSources.typeListActiveIdx = val.index
    },
    setDataStreamSinkName(val: string) {
      this.eventSinks.name = val

      const errors =
        getValidator("RequiredField").validate(val).concat(
          getValidator("DataStreamName").validate(val).concat(
            getValidator("DataStreamNameHasDuplicatedValues").validate(
              {
                val: val,
                compareAry: [
                  ...this.getDataStreamSourceListNames,
                  ...this.getDataStreamSinkListNames
                ]
              }
            )
          )
        )
      
      this.eventSinks.nameIsError = errors.length > 0
      this.eventSinks.nameErrorRes = errors.map((e) => e.errorRes).join(",")
    },
    setDataStreamSinkKind(val: { name: string, index: number }) {
      this.eventSinks.kind = val.name
      this.eventSinks.typeListActiveIdx = val.index
    },
    deepCloneTarget(target: any) {
      return JSON.parse(JSON.stringify(target))
    },
    setDataStreamSourceActiveItemIdx(val: number) {
      this.eventSources.curActiveItemIdx = val
    },
    setDataStreamSinkActiveItemIdx(val: number) {
      this.eventSinks.curActiveItemIdx = val
    },
    getCurEditItem(type: DataStreamType, idx: number) {
      this.dataStreamType = type

      switch (type) {
        case "Source":
          return this.getDataStreamSourceList[idx]
        case "Sink":
          return this.getDataStreamSinkList[idx]
      }
    },
    getCurEditItemCom() {
      for (const [k, v] of Object.entries(this.eventTypeComMap)) {
        if (k === this.curEditItemData.fullKind) {
          this.curEditComponentName = k
          this.curEditComponent = v
        }
      }
    },
    getCurDataStreamEditItem(val: { dataStreamType: DataStreamType, idx: number }) {
      this.curEventModalActionType = "edit"
      const item = this.getCurEditItem(val.dataStreamType, val.idx)
      this.curEditItemData = item
      this.getCurEditItemCom()
      this.isOpenEventModal = true
    },
    openItemCreator(type: DataStreamType) {
      this.dataStreamType = type
      this.curUserActionType = "create"

      switch (type) {
        case "Source":
          this.setDataStreamSourceName(this.eventSources.name)
          break
        case "Sink":
          this.setDataStreamSinkName(this.eventSinks.name)
          break
      }

      this.isOpenCreateDataStreamModal = true
    },
    openRemoveItemModal(type: DataStreamType) {
      this.dataStreamType = type
      this.getCurRemoveItemName()
      this.isOpenAlertPopup = true
    },
    getCurRemoveItemName() {
      switch (this.dataStreamType) {
        case "Source":
          return this.curRemoveItemName = this.getDataStreamSourceList[this.eventSources.curActiveItemIdx]?.id
        case "Sink":
          return this.curRemoveItemName = this.getDataStreamSinkList[this.eventSinks.curActiveItemIdx]?.id
      }
    },
    removeListItem() {
      switch (this.dataStreamType) {
        case "Source":
          this.eventSources.itemManager.removeItemAt(this.eventSources.curActiveItemIdx)
          this.isOpenAlertPopup = false
          this.setDataStreamSourceActiveItemIdx(-1)
          break
        case "Sink":
          this.eventSinks.itemManager.removeItemAt(this.eventSinks.curActiveItemIdx)
          this.isOpenAlertPopup = false
          this.setDataStreamSinkActiveItemIdx(-1)
          break
      }
    },
    getNewDataStreamItem() {
      this.curEventModalActionType = "add"

      switch (this.dataStreamType) {
        case "Source":
          this.getNewDataStreamSourceItem()
          break
        case "Sink":
          this.getNewDataStreamSinkItem()
          break
      }

      this.isOpenCreateDataStreamModal = false
    },
    async getNewDataStreamSourceItem() {
      const temp = await this.getSettingDataTemplate()
      const fullKind = `${this.getCurConfigType} - ${this.eventSources.kind}`
      console.log("source temp", temp)

      this.curEditItemData = {
        id: `${this.eventSources.name} <${this.eventSources.kind}>`,
        fullKind: fullKind,
        kind: this.eventSources.kind,
        name: this.eventSources.name,
        action: this.eventSources.typeList.find(item => item.name === this.eventSources.kind)?.actionId,
        template: temp,
        clientTemplate: this.getClientTemplate(fullKind as SourceFullKinds, temp),
        reviewTemplate: this.getClientTemplate(fullKind as SourceFullKinds, temp),
        errors: this.getTemplateErrorsOb(fullKind as SourceFullKinds),
        hasErrorKeys: [],
        hasError: false
      }

      if (!this.curEditItemData.action) {
        throw new Error("action can not be null.")
      }

      this.getCurEditItemCom()
      this.setCurEventModalItemErrors()
      this.isOpenEventModal = true
    },
    addNewDataStreamSourceItem() {
      this.eventSources.itemManager.addItemAt(this.curEditItemData as Item)
      this.setDataStreamSourceActiveItemIdx(this.getDataStreamSourceList.length - 1)
      this.setDataStreamSourceName("")
    },
    handleUploadSources(items: any) {
      items.forEach((item: any) => {
        const getFullKind = (id: string) => this.eventSources.typeList.filter(item => item.actionId === id)[0].name
        let uploadItem = {}
        let actionId: string = ""
        let fullKind: string = ""
        let kind: string = ""
        let id: string = ""

        if (item.source_type === "kafka") {
          actionId = `${item.source_type}_${item.source_info.kafka_source_format.data_type}`
          fullKind = `source - ${getFullKind(actionId)}`
          kind = `Kafka ${item.source_info.kafka_source_format.data_type.toUpperCase()}`

          if (item.source_info.kafka_source_format.data_type === "cdc_json") {
            kind = "Kafka CDC"
          }

          id = `${item.name} <${kind}>`
        }

        if (item.source_type === "hive") {
          actionId = item.source_type
          fullKind = `source - ${getFullKind(actionId)}`
          kind = item.source_type.toUpperCase()
          id = `${item.name} <Hive>`
        }

        uploadItem = {
          id: id,
          fullKind: fullKind,
          kind: kind,
          name: item.name,
          action: actionId,
          template: item,
          clientTemplate: this.getClientTemplate(fullKind as SourceFullKinds, item),
          reviewTemplate: this.getClientTemplate(fullKind as SourceFullKinds, item),
          errors: this.getTemplateErrorsOb(fullKind as SourceFullKinds),
          hasErrorKeys: [],
          hasError: false
        }

        this.eventSources.itemManager.addItemAt(uploadItem as any)
      })
    },
    handleUploadSinks(items: any) {
      items.forEach((item: any) => {
        const getFullKind = (id: string) => this.eventSinks.typeList.filter(item => item.actionId === id)[0].name
        let uploadItem = {}
        let actionId: string = ""
        let fullKind: string = ""
        let kind: string = ""

        if (item.sink_type === "kafka") {
          actionId = `${item.sink_type}_${item.sink_info.data_type}`
          fullKind = `sink - ${getFullKind(actionId)}`
          kind = `Kafka ${item.sink_info.data_type.toUpperCase()}`
        }

        if (item.sink_type === "mongo" || item.sink_type === "es") {
          actionId = item.sink_type
          fullKind = `sink - ${getFullKind(actionId)}`

          if (item.sink_type === "mongo") {
            kind = "Mongo"
          }

          if (item.sink_type === "es") {
            kind = "Elastic Search"
          }
        }

        uploadItem = {
          id: `${item.name} <${kind}>`,
          fullKind: fullKind,
          kind: kind,
          name: item.name,
          action: actionId,
          template: item,
          clientTemplate: this.getClientTemplate(fullKind as SinkFullKinds, item),
          reviewTemplate: this.getClientTemplate(fullKind as SinkFullKinds, item),
          errors: this.getTemplateErrorsOb(fullKind as SinkFullKinds),
          hasErrorKeys: [],
          hasError: false
        }

        this.eventSinks.itemManager.addItemAt(uploadItem as any)
      })
    },
    async getNewDataStreamSinkItem() {
      const temp = await this.getSettingDataTemplate()
      const fullKind = `${this.getCurConfigType} - ${this.eventSinks.kind}`
      console.log("sink temp", temp)

      this.curEditItemData = {
        id: `${this.eventSinks.name} <${this.eventSinks.kind}>`,
        fullKind: fullKind,
        kind: this.eventSinks.kind,
        name: this.eventSinks.name,
        action: this.eventSinks.typeList.find(item => item.name === this.eventSinks.kind)?.actionId,
        template: temp,
        clientTemplate: this.getClientTemplate(fullKind as SinkFullKinds, temp),
        reviewTemplate: this.getClientTemplate(fullKind as SinkFullKinds, temp),
        errors: this.getTemplateErrorsOb(fullKind as SinkFullKinds),
        hasErrorKeys: [],
        hasError: false,
      }

      if (!this.curEditItemData.action) {
        throw new Error("action can not be null.")
      }

      this.getCurEditItemCom()
      this.setCurEventModalItemErrors()
      this.isOpenEventModal = true
    },
    addNewDataStreamSinkItem() {
      this.eventSinks.itemManager.addItemAt(this.curEditItemData as Item)
      this.setDataStreamSinkActiveItemIdx(this.getDataStreamSinkList.length - 1)
      this.setDataStreamSinkName("")
    },
    async getSettingDataTemplate() {
      try {
        const res = await axios.get("v1/whale/template", {
          params: {
            config_type: this.getCurConfigType,
            impl_type: this.getCurImplType
          }
        })

        if (res.data.result !== "failed") {
          console.log("template res", res.data)
          return res.data.content
        } else {
          this.resErrorMsg = res.data.reason
          this.isOpenErrorMessageModal = true
          console.log("get template failed. reason:", res.data.reason)
          return false
        }
      } catch(e: any) {
        console.log("get template failed. reason:", e.response.data.reason)
        return false
      }
    },
    getCurDate() {
      const fullDate = new Date()
      const handleDateData = (val: number): string => val <= 9 ? `0${val}` : `${val}`

      const month = handleDateData(fullDate.getMonth() + 1)
      const date = handleDateData(fullDate.getDate())
      const hours = handleDateData(fullDate.getHours())
      const minutes = handleDateData(fullDate.getMinutes())

      return `${fullDate.getFullYear()}-${month}-${date}_${hours}-${minutes}`
    },
    async getDownloadFile() {
      const params = {
        event_name: this.dataStreamEventName,
        sources: this.getSourceTemplateItems,
        sinks: this.getSinkTemplateItems,
        code: this.userCode,
        master_spark_url: this.masterUrlSpark
      }

      try {
        const res = await axios.post("v1/whale/generate", params, {
          responseType: 'blob',
          headers: { 'Content-Type': 'application/json' }
        })

        if (res.data.result !== "failed") {
          const link = document.createElement("a")
          const file = new Blob([res.data])
          link.href = URL.createObjectURL(file)
          let cd = res.headers["Content-Disposition"]
          // 這是統一的命名規格, 不要隨便改掉
          let filename = `WHL-${this.dataStreamEventName}-${DateUtil.getISOTimeForNow()}.zip`
          if(cd){
            // find filename in content-disposition
            // e.g. attachment; filename="/../ws/WHL-OOP-2023-08-04T16_21_11.zip"
            filename = cd.split("=")[1].split("/").pop()
          }
          link.download = `${filename}`
          document.body.appendChild(link)
          link.click()
        } else {
          this.resErrorMsg = res.data.reason
          this.isOpenErrorMessageModal = true
          console.log("download failed. reason:", res.data.reason)
          return false
        }
      } catch(e: any) {
        console.log("download failed. reason:", e.response.data.reason)
        return false
      }
    },
    async saveGeneratedFile(docDescription:string) {
      const params = {
        event_name: this.dataStreamEventName,
        sources: this.getSourceTemplateItems,
        sinks: this.getSinkTemplateItems,
        code: this.userCode,
        description: docDescription,
        master_spark_url: this.masterUrlSpark
      }
      let resp = await axios.post("v1/whale/code_snippet/save", params );
      return resp.status == 200;

    },
    async uploadUserFile(file: any): Promise<boolean> {
      this.curUserActionType = 'upload'

      try {
        const fd = new FormData()
        fd.append("file", file)
        console.log(`try to upload ${file}`)
        const res = await axios.post("v1/whale/upload", fd, {
          timeout: 120 * 1000,
          headers: { "Content-Type": "multipart/form-data" }
        })

        if (res.data.result === "ok") {
          console.log("OK upload completed")
          console.log("upload res", res.data)
          const { sources, sinks, event_name, code, master_url } = res.data

          if (sources && sinks && event_name) {
            this.setDataStreamEventName(event_name)
            // must remove the previous items before adding new ones.
            this.eventSources.itemManager.removeAllItem()
            this.eventSinks.itemManager.removeAllItem()
            this.handleUploadSources(sources)
            this.handleUploadSinks(sinks)
            this.userCode = code
            this.setMasterUrlSpark(master_url)
            this.router.push({ path: "/main/dataStreamView" })
          }

          return true
        }

        if (res.data.result === "failed") {
          this.resErrorMsg = res.data.reason
          this.isOpenErrorMessageModal = true
          console.log("upload failed reason:", res.data.reason)
          return false
        }

        return true
      } catch(e: any) {
        console.log("upload failed reason:", e.response.data.reason)
        return false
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
    },
    async getGenerateCode() {
      try {
        const params = {
          event_name: this.dataStreamEventName,
          sources: this.getSourceTemplateItems,
          sinks: this.getSinkTemplateItems,
          master_spark_url: this.masterUrlSpark
        }
        const res = await axios.post("v1/whale/generate_code", params)

        if (res.data.result === "ok") {
          this.exampleCode = res.data.content
          console.log("generate code success.")
          return true
        }
      } catch (e: any) {
        this.exampleCode = ""
        this.resErrorMsg = e.response.data.reason
        this.isOpenErrorMessageModal = true
        console.log("generate code failed. reason:", e.response.data.reason)
        return false
      }
    },
    /**
     * 重設 Ui Tab 狀態與正在使用的 view. 
     */
    resetAndNavigateToHome():void {
      this.router.push('startView')
    }
  },
  getters: {
    getCurTabName(): TabItem["id"] {
      return this.tabList[this.tabSelectedIndex].id
    },
    getCurRoute(): TabItem["id"] | "" {
      const target = viewStacks.find(item => item.displayName === this.getCurTabName)

      if (target) {
        return target.path as TabItem["id"]
      } else {
        return ""
      }
    },
    getCurDataStreamModalTypeOb(): DataStreamModalOb {
      switch (this.dataStreamType) {
        case "Source":
          return {
            title: "建立新的串流資料來源 (Source)",
            des: `
              資料串流是由一連串的事件或訊息所組成的資料序列，不斷地產生和傳輸，<br />
              您需要了解資料來源產生的資料流量和頻率，根據您的需求和商業邏輯選擇<br />
              處理資料的類型
            `,
            name: this.eventSources.name,
            isError: this.eventSources.nameIsError,
            errorRes: this.eventSources.nameErrorRes,
            list: this.eventSources.typeList,
            listActiveIdx: this.eventSources.typeListActiveIdx
          }
        case "Sink":
          return {
            title: "建立新的串流資料目的地 (Sink)",
            des: `
              在事件驅動的架構中，當事件發生時，它產生的資料會被傳遞到資料流程的<br />
              不同階段，最終會到達 Sink 端。<br />
              在事件驅動的架構中，選擇適當的 Sink 對於系統的效率和可靠性至關重<br />
              要。因此，在設計事件驅動的架構時，需要考慮到適當的 event data sink<br />
              選擇，以確保最終資料能夠被妥善處理和儲存。
            `,
            name: this.eventSinks.name,
            isError: this.eventSinks.nameIsError,
            errorRes: this.eventSinks.nameErrorRes,
            list: this.eventSinks.typeList,
            listActiveIdx: this.eventSinks.typeListActiveIdx
          }
      }
    },
    getDataStreamSourceList(): Array<Item> {
      return this.eventSources.itemManager?.items as Array<Item>
    },
    getDataStreamSinkList(): Array<Item> {
      return this.eventSinks.itemManager?.items as Array<Item>
    },
    getDataStreamSourceListNames(): Array<string> {
      return this.getDataStreamSourceList.map((item: Item) => item.name)
    },
    getDataStreamSinkListNames(): Array<string> {
      return this.getDataStreamSinkList.map((item: Item) => item.name)
    },
    getSourceTemplateItems(): any {
      return this.getDataStreamSourceList.map(item => item.template)
    },
    getSinkTemplateItems(): any {
      return this.getDataStreamSinkList.map(item => item.template)
    },
    getCurImplType(): DataStreamSourceType["actionId"] | DataStreamSinkType["actionId"] {
      switch (this.dataStreamType) {
        case "Source":
          return this.eventSources.typeList[this.eventSources.typeListActiveIdx].actionId
        case "Sink":
          return this.eventSinks.typeList[this.eventSinks.typeListActiveIdx].actionId
      }
    },
    getCurConfigType(): string {
      return this.dataStreamType.toLowerCase()
    },
    hasErrorInCurEventModalItem(): boolean {
      let errors: Array<ErrorKeys> = []

      if (this.curEditItemData.errors) {
        for (const [k, v] of Object.entries(this.curEditItemData.errors.main) as any) {
          if (v.isError) {
            errors.push(k)
          }
        }
      }

      this.curEditItemData.hasError = errors.length > 0
      this.curEditItemData.hasErrorKeys = errors

      return errors.length > 0
    },
    hasErrorInSourceItems(): boolean {
      return this.getDataStreamSourceList.some(item => item.hasError)
    },
    hasErrorInSinkItems(): boolean {
      return this.getDataStreamSinkList.some(item => item.hasError)
    },
    canGenerate(): boolean {
      return (
        !this.hasErrorInSourceItems &&
        !this.hasErrorInSinkItems &&
        !this.dataStreamEventNameIsError &&
        this.getDataStreamSourceList.length !== 0 &&
        this.getDataStreamSinkList.length !== 0
      )
    },
    canDownload(): boolean {
      return (
        !this.dataStreamEventNameIsError ||
        this.getDataStreamSourceList.length !== 0 ||
        this.getDataStreamSinkList.length !== 0
      )
    },
    listerItems(): Array<TableItem> {
      return this.lister.listManager.items as Array<TableItem>
    },
    listerfilterItems(): Array<TableItem> {
      return this.lister.listManager.filterItems as Array<TableItem>
    }
  }
})