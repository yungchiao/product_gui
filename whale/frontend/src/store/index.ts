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
  Hive,
  KafkaCDC,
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

type SourceKafkaJson = {

}

type SourceKafkaCsv = {

}

type SourceHive = {

}

type SourceKafkaCdc = {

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

type Item = {
  id: string,
  kind: string,
  name: string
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
  "source - Kafka CDC": typeof KafkaCDC,
  "source - Hive": typeof Hive
}

type EventSourceTypeMap = {}

type EventSourceItems = Required<Item>

type EventSources = {
  typeList: Array<DataStreamSourceType>
  typeListActiveIdx: number,
  curActiveItemIdx: number,
  curEditItemIdx: number,
  itemManager: ItemManager<EventSourceItems>
  name: string,
  kind: string,
  nameIsError: boolean,
  nameErrorRes: string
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
  curEditItemIdx: number,
  itemManager: ItemManager<EventSinkItems>
  name: string,
  kind: string,
  nameIsError: boolean,
  nameErrorRes: string
}

type Whale = {
  router: Router,
  curEditCom: any,
  isOpenCreateDataStreamModal: boolean,
  isOpenAlertPopup: boolean,
  dataStreamType: "Source" | "Sink",
  tabList: Readonly<Array<TabItem>>,
  tabSelectedIndex: number,
  eventSources: EventSources,
  eventSinks: EventSinks,
  curRemoveItemName: string,
  eventTypeComMap: EventSourceTypeCom & EventSinkTypeCom
}

export const useWhaleStore = defineStore('whale', {
  state: (): Whale => ({
    router: useRouter(),
    curEditCom: null,
    isOpenCreateDataStreamModal: false,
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
    tabSelectedIndex: 0,
    eventTypeComMap: {
      "source - Kafka JSON": markRaw(SourceKafkaJSON),
      "source - Kafka CSV": markRaw(SourceKafkaJSON),
      "source - Kafka CDC": markRaw(KafkaCDC),
      "source - Hive": markRaw(Hive),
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
      curEditItemIdx: -1,
      typeListActiveIdx: 0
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
      curEditItemIdx: -1,
      typeListActiveIdx: 0
    }
  }),
  actions: {
    updateCurTabIndex(val: number) {
      this.tabSelectedIndex = val
      this.router.push({ path: `/main/${this.getCurRoute}` })
    },
    setDataStreamSourceName(val: string) {
      this.eventSources.name = val

      const errors =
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
    getCurEditItemCom(item: any) {
      for (const [k, v] of Object.entries(this.eventTypeComMap)) {
        if (k == item.kind) {
          this.curEditCom = v
        }
      }
    },
    setDataStreamSourceEditItemIdx(val: number) {
      this.eventSources.curEditItemIdx = val
      const item = this.getCurEditItem(val)
      this.getCurEditItemCom(item)
    },
    setDataStreamSinkEditItemIdx(val: number) {
      this.eventSinks.curEditItemIdx = val
      const item = this.getCurEditItem(val)
      this.getCurEditItemCom(item)
    },
    openItemCreator(type: "Source" | "Sink") {
      this.dataStreamType = type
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
    createNewDataStreamItem() {
      switch (this.dataStreamType) {
        case "Source":
          this.addNewDataStreamSourceItem()
          break
        case "Sink":
          this.addNewDataStreamSinkItem()
          break
      }

      this.isOpenCreateDataStreamModal = false
    },
    async addNewDataStreamSourceItem() {
      const temp = await this.getSettingDataTemplate()

      const item = {
        id: `${this.eventSources.name} <${this.eventSources.kind}>`,
        kind: `${this.getCurConfigType} - ${this.eventSources.kind}`,
        name: this.eventSources.name,
        action: this.eventSources.typeList.find(item => item.name === this.eventSources.kind)?.actionId,
        template: temp
      }

      if (!item.action) {
        throw new Error("action can not be null.")
      }

      this.eventSources.itemManager.addItemAt(item as EventSourceItems)
      this.setDataStreamSourceActiveItemIdx(this.getDataStreamSourceList.length - 1)
      this.setDataStreamSourceName("")
    },
    async addNewDataStreamSinkItem() {
      const temp = await this.getSettingDataTemplate()

      const item = {
        id: `${this.eventSinks.name} <${this.eventSinks.kind}>`,
        kind: `${this.getCurConfigType} - ${this.eventSinks.kind}`,
        name: this.eventSinks.name,
        action: this.eventSinks.typeList.find(item => item.name === this.eventSinks.kind)?.actionId,
        template: temp
      }

      if (!item.action) {
        throw new Error("action can not be null.")
      }

      this.eventSinks.itemManager.addItemAt(item as EventSinkItems)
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
    getCurImplType(): string {
      switch (this.dataStreamType) {
        case "Source":
          return this.eventSources.typeList[this.eventSources.typeListActiveIdx].actionId
        case "Sink":
          return this.eventSinks.typeList[this.eventSinks.typeListActiveIdx].actionId
      }
    },
    getCurConfigType(): string {
      return this.dataStreamType.toLowerCase()
    }
  }
})