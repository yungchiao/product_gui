import { markRaw } from 'vue'
import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'
import { useRouter, Router } from 'vue-router'
import { viewStacks } from '../router'
import getValidator, { type ErrorDetail } from '../../../../common/frontend/src/validator'
import ItemManager from '../components/common/ItemManager'

import {
  ElasticSearch,
  Mongo,
  SinkKafkaCSV,
  SinkKafkaJSON
} from '../components/sinkType'

import {
  SourceHive,
  SourceKafkaCDC,
  SourceKafkaCSV,
  SourceKafkaJSON
} from '../components/sourceType'

type TabItem = {
  id: "startView" | "dataStreamView",
  name: "開始" | "串流事件設定",
  isEnabled: boolean
}

export type DataStreamSourceType = {
  name: "Kafka JSON" | "Kafka CSV" | "Hive" | "Kafka CDC",
  actionId: "kafka_json" | "kafka_csv" | "hive" | "kafka_cdc"
}

type SourceModalTabItem = {
  name: "主要設定" | "資料檢查(選用)" | "額外功能(選用)",
  id: "main" | "checker" | "extras"
}

type ErrorConditionsItem = {
  name: "exact" | "less"
}

export type Item = {
  id: string,
  kind: string,
  name: string,
  template: any,
  clientTemplate: SourceTypes,
  action: DataStreamSourceType["actionId"] | DataStreamSinkType["actionId"],
  errors: SourceErrors,
  hasError: boolean
}

type SourceTypes =
  SourceKafkaJson |
  SourceKafkaCsv |
  SourceKafkaCdc |
  SourceHive

type SourceKindItems =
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

type SinkKafkaJson = {

}

type SinkKafkaCsv = {

}

type SinkMongo = {

}

type SinkElasticSearch = {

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

type EventSourceTypeMap = {}

type EventSourceItems = Required<Item> & Partial<
  SourceKafkaJsonMain & SourceKafkaJsonChecker &
  SourceKafkaJsonExtras & SourceKafkaCsvMain &
  SourceKafkaCsvMainChecker & SourceHiveMain &
  SourceKafkaCdcMain
>

type EventSources = {
  typeList: Array<DataStreamSourceType>
  typeListActiveIdx: number,
  curActiveItemIdx: number,
  itemManager: ItemManager<EventSourceItems>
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
  "sink - Mongo": typeof Mongo,
  "sink - Elastic Search": typeof ElasticSearch
}

type EventSinkTypeMap = {}

type EventSinkItems = Required<Item>

type EventSinks = {
  typeList: Array<DataStreamSinkType>,
  typeListActiveIdx: number,
  curActiveItemIdx: number,
  itemManager: ItemManager<EventSinkItems>
  name: string,
  kind: string,
  nameIsError: boolean,
  nameErrorRes: string
}

type Whale = {
  router: Router,
  curEditComponent: any,
  curEditComponentName: string,
  curEditItemData: any,
  curEventModalActionType: "add" | "edit",
  isOpenCreateDataStreamModal: boolean,
  isOpenEventModal: boolean,
  isOpenAlertPopup: boolean,
  dataStreamType: "Source" | "Sink",
  tabList: Readonly<Array<TabItem>>,
  tabSelectedIndex: number,
  eventSources: EventSources,
  eventSinks: EventSinks,
  sourceKafkaCdcTabList: Array<SourceModalTabItem>,
  sourceKafkaCdcTabListActiveIdx: number,
  sourceHiveTabList: Array<SourceModalTabItem>,
  sourceHiveTabListActiveIdx: number,
  sourceKafkaJsonTabList: Array<SourceModalTabItem>
  sourceKafkaJsonTabListActiveIdx: number,
  sourceKafkaCsvTabList: Array<SourceModalTabItem>,
  sourceKafkaCsvTabListActiveIdx: number,
  errorConditionsList: Array<ErrorConditionsItem>,
  curRemoveItemName: string,
  eventTypeComMap: EventSourceTypeCom & EventSinkTypeCom,
  sourceCheckerErrorConditionListActiveIdx: number
}

export const useWhaleStore = defineStore('whale', {
  state: (): Whale => ({
    router: useRouter(),
    curEditComponent: null,
    curEditComponentName: "",
    curEditItemData: {},
    curEventModalActionType: "add",
    isOpenCreateDataStreamModal: false,
    isOpenEventModal: false,
    isOpenAlertPopup: false,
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
    sourceKafkaCdcTabListActiveIdx: 0,
    sourceHiveTabListActiveIdx: 0,
    sourceKafkaCsvTabListActiveIdx: 0,
    sourceKafkaJsonTabListActiveIdx: 0,
    sourceCheckerErrorConditionListActiveIdx: 0,
    tabSelectedIndex: 0,
    eventTypeComMap: {
      "source - Kafka JSON": markRaw(SourceKafkaJSON),
      "source - Kafka CSV": markRaw(SourceKafkaCSV),
      "source - Kafka CDC": markRaw(SourceKafkaCDC),
      "source - Hive": markRaw(SourceHive),
      "sink - Kafka JSON": markRaw(SinkKafkaJSON),
      "sink - Kafka CSV": markRaw(SinkKafkaCSV),
      "sink - Mongo": markRaw(Mongo),
      "sink - Elastic Search": markRaw(ElasticSearch)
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
          actionId: "kafka_cdc"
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
      typeListActiveIdx: 0
    }
  }),
  actions: {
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
          break
        case "sink - Kafka CSV":
          break
        case "sink - Mongo":
          break
        case "sink - Elastic Search":
          break
      }

      this.isOpenEventModal = false
    },
    getClientTemplate(kind: string, temp: any) {
      switch (kind) {
        case "source - Kafka CDC":
          return this.getSourceKafkaCdcClientTemplate(temp)
        case "source - Kafka JSON":
          return this.getSourceKafkaJsonClientTemplate(temp)
        case "source - Kafka CSV":
          return this.getSourceKafkaCsvClientTemplate(temp)
        case "source - Hive":
          return this.getSourceHiveClientTemplate(temp)
        case "sink - Kafka JSON":
        case "sink - Kafka CSV":
        case "sink - Mongo":
        case "sink - Elastic Search":
      }
    },
    getTemplateErrorsOb(kind: string) {
      switch (kind) {
        case "source - Kafka CDC":
          return this.deepCloneTarget(this.eventSources.errorTemplate.cdc)
        case "source - Kafka JSON":
          return this.deepCloneTarget(this.eventSources.errorTemplate.json)
        case "source - Kafka CSV":
          return this.deepCloneTarget(this.eventSources.errorTemplate.csv)
        case "source - Hive":
          return this.deepCloneTarget(this.eventSources.errorTemplate.hive)
        case "sink - Kafka JSON":
        case "sink - Kafka CSV":
        case "sink - Mongo":
        case "sink - Elastic Search":
      }
    },
    setCurEventModalItemErrors() {
      switch (this.curEditItemData.kind) {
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
          break
        case "sink - Kafka CSV":
          break
        case "sink - Mongo":
          break
        case "sink - Elastic Search":
          break
      }
    },
    setItemErrors(target: SourceKindItems, actionMap: { [key in keyof SourceErrors as string]: any }) {
      for (const [k, v] of Object.entries(target)) {
        for (const [actionName, action] of Object.entries(actionMap) as any) {
          if (k === actionName) {
            action(v)
          }
        }
      }
    },
    setSourceKafkaJsonErrors() {
      const mainErrorsActionMap = {
        "name": this.setSourceKafkaJsonMainName,
        "kafkaBootstrapServers": this.setSourceKafkaJsonMainBootstrapServers,
        "topic": this.setSourceKafkaJsonMainTopic,
        "startingOffsets": this.setSourceKafkaJsonMainStartingOffsets
      }
      this.setItemErrors(this.curEditItemData.clientTemplate.main, mainErrorsActionMap)
    },
    setSourceKafkaCsvErrors() {
      const mainErrorsActionMap = {
        "name": this.setSourceKafkaCsvMainName,
        "kafkaBootstrapServers": this.setSourceKafkaCsvMainKafkaBootstrapServers,
        "topic": this.setSourceKafkaCsvMainTopic,
        "startingOffsets": this.setSourceKafkaCsvMainStartingOffsets,
        "delimiter": this.setSourceKafkaCsvMainDelimiter
      }
      this.setItemErrors(this.curEditItemData.clientTemplate.main, mainErrorsActionMap)
    },
    setSourceKafkaCdcErrors() {
      const mainErrorsActionMap = {
        "name": this.setSourceKafkaCdcMainName,
        "kafkaBootstrapServers": this.setSourceKafkaCdcMainBootstrapServers,
        "topic": this.setSourceKafkaCdcMainTopic,
        "startingOffsets": this.setSourceKafkaCdcMainStartingOffsets
      }
      this.setItemErrors(this.curEditItemData.clientTemplate.main, mainErrorsActionMap)
    },
    setSourceHiveErrors() {
      const mainErrorsActionMap = {
        "name": this.setSourceHiveMainName,
        "query": this.setSourceHiveMainQuery,
        "registerTempViewName": this.setSourceHiveMainRegisterTempViewName,
        "refreshSourceName": this.setSourceHiveMainRefreshSourceName,
        "refreshPattern": this.setSourceHiveMainRefreshPattern
      }
      this.setItemErrors(this.curEditItemData.clientTemplate.main, mainErrorsActionMap)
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
    updateEventSourceName(val: string) {
      
      this.curEditItemData.template.name = val
      this.curEditItemData.name = val
      this.curEditItemData.id = `${val} <${this.eventSources.kind}>`
    },
    getSourceKafkaCdcClientTemplate(item: any): SourceKafkaCdc {
      return {
        main: this.sourceKafkaCdcMainAdapter(item)
      }
    },
    sourceKafkaCdcMainAdapter(item: any): SourceKafkaCdcMain {
      const mainOptions = item.source_info.kafka_connect_info.main_options
      const formatOptions = item.source_info.kafka_source_format
      
      return {
        name: this.eventSources.name,
        kafkaBootstrapServers: mainOptions["kafka.bootstrap.servers"],
        topic: mainOptions.topic,
        startingOffsets: mainOptions.startingOffsets,
        dataFormat: formatOptions.data_format,
        replacementRules: String(formatOptions.replacement_rules.rules[0])
      }
    },
    saveSourceKafkaCdcMain() {
      const mainOptions = this.curEditItemData.template.source_info.kafka_connect_info.main_options
      const formatOptions = this.curEditItemData.template.source_info.kafka_source_format

      const {
        name, kafkaBootstrapServers,
        topic, startingOffsets,
        dataFormat, replacementRules
      } = this.curEditItemData.clientTemplate.main

      this.updateEventSourceName(name)
      mainOptions["kafka.bootstrap.servers"] = kafkaBootstrapServers
      mainOptions.topic = topic
      mainOptions.startingOffsets = startingOffsets
      formatOptions.data_format = dataFormat
      formatOptions.replacement_rules.rules[0] = replacementRules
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
      
      return {
        name: this.eventSources.name,
        kafkaBootstrapServers: mainOptions["kafka.bootstrap.servers"],
        topic: mainOptions.topic,
        startingOffsets: mainOptions.startingOffsets,
        dataFormat: formatOptions.data_format,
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
        useColumns: hashTagOptions.use_columns.join(" "),
        hashTagColname: hashTagOptions.colname,
      }
    },
    saveSourceKafkaJsonMain() {
      const mainOptions = this.curEditItemData.template.source_info.kafka_connect_info.main_options
      const formatOptions = this.curEditItemData.template.source_info.kafka_source_format

      const {
        name, kafkaBootstrapServers,
        topic, startingOffsets,
        dataFormat, replacementRules
      } = this.curEditItemData.clientTemplate.main

      this.updateEventSourceName(name)
      mainOptions["kafka.bootstrap.servers"] = kafkaBootstrapServers
      mainOptions.topic = topic
      mainOptions.startingOffsets = startingOffsets
      formatOptions.data_format = dataFormat
      formatOptions.replacement_rules.rules[0] = replacementRules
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
      hashTagOptions.use_columns = useColumns
      hashTagOptions.colname = hashTagColname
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
      
      return {
        name: this.eventSources.name,
        kafkaBootstrapServers: mainOptions["kafka.bootstrap.servers"],
        topic: mainOptions.topic,
        startingOffsets: mainOptions.startingOffsets,
        delimiter: formatOptions.delimiter,
        assignColname: formatOptions.assign_colname.join(""),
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
        replacementRules
      } = this.curEditItemData.clientTemplate.main

      this.updateEventSourceName(name)
      mainOptions["kafka.bootstrap.servers"] = kafkaBootstrapServers
      mainOptions.topic = topic
      mainOptions.startingOffsets = startingOffsets
      formatOptions.delimiter = delimiter
      formatOptions.assign_colname = assignColname
      formatOptions.replacement_rules.rules[0] = replacementRules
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
      this.sourceCheckerErrorConditionListActiveIdx =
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

      return {
        name: this.eventSources.name,
        query: mainOptions.query,
        registerTempViewName: mainOptions.register_temp_view_name,
        refreshSourceName: refreshOptions.refresh_source_name,
        refreshPattern: refreshOptions.refresh_pattern
      }
    },
    saveSourceHiveMain() {
      const refreshOptions = this.curEditItemData.template.refresh_info
      const mainOptions = this.curEditItemData.template.source_info

      const {
        name, query, registerTempViewName,
        refreshSourceName, refreshPattern
      } = this.curEditItemData.clientTemplate.main

      this.updateEventSourceName(name)
      mainOptions.query = query
      mainOptions.register_temp_view_name = registerTempViewName
      refreshOptions.refresh_source_name = refreshSourceName
      refreshOptions.refresh_pattern = refreshPattern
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
    setSourceHiveMainRefreshPattern(val: string) {
      this.curEditItemData.clientTemplate.main.refreshPattern = val

      const errors = getValidator("RequiredField").validate(val)
      this.curEditItemData.errors.main.refreshPattern.isError = errors.length > 0
      this.curEditItemData.errors.main.refreshPattern.errorRes = errors.map((e) => e.errorRes).join(",")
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
    getCurEditItem(val: number) {
      switch (this.dataStreamType) {
        case "Source":
          return this.getDataStreamSourceList[val]
        case "Sink":
          return this.getDataStreamSinkList[val]
      }
    },
    getCurEditItemCom() {
      for (const [k, v] of Object.entries(this.eventTypeComMap)) {
        if (k === this.curEditItemData.kind) {
          this.curEditComponentName = k
          this.curEditComponent = v
        }
      }
    },
    getCurDataStreamEditItem(val: number) {
      this.curEventModalActionType = "edit"
      const item = this.getCurEditItem(val)
      this.curEditItemData = item
      this.getCurEditItemCom()
      this.isOpenEventModal = true
    },
    openItemCreator(type: "Source" | "Sink") {
      this.dataStreamType = type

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
    openRemoveItemModal(type: "Source" | "Sink") {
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
      const kind = `${this.getCurConfigType} - ${this.eventSources.kind}`
      console.log("source temp", temp)

      this.curEditItemData = {
        id: `${this.eventSources.name} <${this.eventSources.kind}>`,
        kind: kind,
        name: this.eventSources.name,
        action: this.eventSources.typeList.find(item => item.name === this.eventSources.kind)?.actionId,
        template: temp,
        clientTemplate: this.getClientTemplate(kind, temp),
        errors: this.getTemplateErrorsOb(kind),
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
      this.eventSources.itemManager.addItemAt(this.curEditItemData as EventSourceItems)
      this.setDataStreamSourceActiveItemIdx(this.getDataStreamSourceList.length - 1)
      this.setDataStreamSourceName("")
    },
    async getNewDataStreamSinkItem() {
      const temp = await this.getSettingDataTemplate()

      const item = {
        id: `${this.eventSinks.name} <${this.eventSinks.kind}>`,
        kind: `${this.getCurConfigType} - ${this.eventSinks.kind}`,
        name: this.eventSinks.name,
        action: this.eventSinks.typeList.find(item => item.name === this.eventSinks.kind)?.actionId,
        template: temp,
      }

      if (!item.action) {
        throw new Error("action can not be null.")
      }

      // this.eventSinks.itemManager.addItemAt(item)
      // this.setDataStreamSinkActiveItemIdx(this.getDataStreamSinkList.length - 1)
      // this.setDataStreamSinkName("")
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
        } else throw new Error(res.data.reason)
      } catch(e) {
        console.log("error", e)
      }
    },
    async getDownloadFile() {
      try {
        const res = await axios.post("v1/whale/generate", {
          event_name: "",
          sources: "",
          sinks: "",
          code: ""
        })

        if (res.data.result !== "failed") {
          console.log("download res", res.data)
        } else throw new Error(res.data.reason)
      } catch(e) {
        console.log("error", e)
      }
    },
    async uploadUserFile() {
      try {
        const res = await axios.post("v1/whale/upload")

        if (res.data.result !== "failed") {
          console.log("upload res", res.data)
        } else throw new Error(res.data.reason)
      } catch(e) {
        console.log("error", e)
      }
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
    getDataStreamSourceList(): Array<EventSourceItems> {
      return this.eventSources.itemManager?.items as Array<EventSourceItems>
    },
    getDataStreamSinkList(): Array<EventSinkItems> {
      return this.eventSinks.itemManager?.items as Array<EventSinkItems>
    },
    getDataStreamSourceListNames(): Array<string> {
      return this.getDataStreamSourceList.map((item: EventSourceItems) => item.name)
    },
    getDataStreamSinkListNames(): Array<string> {
      return this.getDataStreamSinkList.map((item: EventSinkItems) => item.name)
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
      let errors: Array<string> = []

      if (this.curEditItemData.errors) {
        for (const [k, v] of Object.entries(this.curEditItemData.errors.main) as any) {
          if (v.isError) {
            errors.push(k)
          }
        }
      }

      this.curEditItemData.hasError = errors.length > 0

      return errors.length > 0
    }
  }
})