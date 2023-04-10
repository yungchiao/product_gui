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
  actionId: "Kafka JSON" | "Kafka CSV" | "Hive" | "Kafka CDC"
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
  actionId: "Kafka JSON" | "Kafka CSV" | "Mongo" | "Elastic Search"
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
  "KafkaJSON": typeof SourceKafkaJSON,
  "KafkaCSV": typeof SourceKafkaCSV,
  "kafkaCDC": typeof KafkaCDC,
  "Hive": typeof Hive
}

type EventSourceTypeMap = {
  "Kafka JSON": {},
  "Kafka CSV": {},
  "kafka CDC": {},
  "Hive": {}
}

type EventSourceItems = Required<Item>

type EventSources = {
  typeList: Array<DataStreamSourceType>
  typeListActiveIdx: number,
  typeCom: EventSourceTypeCom,
  curActiveItemIdx: number,
  itemManager: ItemManager<EventSourceItems>
  objectDefaults: EventSourceTypeMap,
  name: string,
  kind: string,
  nameIsError: boolean,
  nameErrorRes: string
}

type EventSinkTypeCom = {
  "KafkaJSON": typeof SinkKafkaJSON,
  "KafkaCSV": typeof SinkKafkaCSV,
  "Mongo": typeof Mongo,
  "ElasticSearch": typeof ElasticSearch
}

type EventSinkTypeMap = {
  "Kafka JSON": {},
  "Kafka CSV": {},
  "Mongo": {},
  "Elastic Search": {}
}

type EventSinkItems = Required<Item>

type EventSinks = {
  typeList: Array<DataStreamSinkType>,
  typeListActiveIdx: number,
  typeCom: EventSinkTypeCom,
  curActiveItemIdx: number,
  itemManager: ItemManager<EventSinkItems>
  objectDefaults: EventSinkTypeMap,
  name: string,
  kind: string,
  nameIsError: boolean,
  nameErrorRes: string
}

type Whale = {
  router: Router,
  isOpenCreateDataStreamModal: boolean,
  dataStreamType: "Source" | "Sink",
  tabList: Readonly<Array<TabItem>>,
  tabSelectedIndex: number,
  eventSources: EventSources,
  eventSinks: EventSinks
}

export const useWhaleStore = defineStore('whale', {
  state: (): Whale => ({
    router: useRouter(),
    isOpenCreateDataStreamModal: false,
    dataStreamType: "Source",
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
    eventSources: {
      name: "",
      kind: "",
      nameIsError: false,
      nameErrorRes: "",
      typeList: [
        {
          name: "Kafka JSON",
          actionId: "Kafka JSON"
        },
        {
          name: "Kafka CSV",
          actionId: "Kafka CSV"
        },
        {
          name: "Hive",
          actionId: "Hive"
        },
        {
          name: "Kafka CDC",
          actionId: "Kafka CDC"
        }
      ],
      typeCom: {
        "KafkaJSON": markRaw(SourceKafkaJSON),
        "KafkaCSV": markRaw(SourceKafkaCSV),
        "kafkaCDC": markRaw(KafkaCDC),
        "Hive": markRaw(Hive)
      },
      itemManager: new ItemManager([]),
      objectDefaults: {
        "Kafka JSON": {},
        "Kafka CSV": {},
        "kafka CDC": {},
        "Hive": {}
      },
      curActiveItemIdx: 0,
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
          actionId: "Kafka JSON"
        },
        {
          name: "Kafka CSV",
          actionId: "Kafka CSV"
        },
        {
          name: "Mongo",
          actionId: "Mongo"
        },
        {
          name: "Elastic Search",
          actionId: "Elastic Search"
        }
      ],
      typeCom: {
        "KafkaJSON": markRaw(SinkKafkaJSON),
        "KafkaCSV": markRaw(SinkKafkaCSV),
        "Mongo": markRaw(Mongo),
        "ElasticSearch": markRaw(ElasticSearch)
      },
      itemManager: new ItemManager([]),
      objectDefaults: {
        "Kafka JSON": {},
        "Kafka CSV": {},
        "Mongo": {},
        "Elastic Search": {}
      },
      curActiveItemIdx: 0,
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
    createNewDataStreamItem() {
      switch (this.dataStreamType) {
        case "Source":
          this.addNewDataStreamSourceItem()
          break
        case "Sink":
          this.addNewDataStreamSinkItem()
          break
        default: ""
          break
      }

      this.isOpenCreateDataStreamModal = false
    },
    addNewDataStreamSourceItem() {
      for (const [k, v] of Object.entries(this.eventSources.objectDefaults)) {
        if (k === this.eventSources.kind) {
          const item = {
            id: `${this.eventSources.name} - <${this.eventSources.kind}>`,
            kind: this.eventSources.kind,
            name: this.eventSources.name,
            action: this.eventSources.typeList.find(item => item.name === this.eventSources.kind)?.actionId
          }

          if (!item.action) {
            throw new Error("action can not be null.")
          }

          const newTarget = this.deepCloneTarget(Object.assign({}, v, item)) as EventSourceItems
          this.eventSources.itemManager.addItemAt(newTarget)
        }
      }

      this.setDataStreamSourceActiveItemIdx(this.getDataStreamSourceList.length - 1)
      this.setDataStreamSourceName("")
    },
    addNewDataStreamSinkItem() {
      for (const [k, v] of Object.entries(this.eventSinks.objectDefaults)) {
        if (k === this.eventSinks.kind) {
          const item = {
            id: `${this.eventSinks.name} - <${this.eventSinks.kind}>`,
            kind: this.eventSinks.kind,
            name: this.eventSinks.name,
            action: this.eventSinks.typeList.find(item => item.name === this.eventSinks.kind)?.actionId
          }

          if (!item.action) {
            throw new Error("action can not be null.")
          }

          const newTarget = this.deepCloneTarget(Object.assign({}, v, item)) as EventSinkItems
          this.eventSinks.itemManager.addItemAt(newTarget)
        }
      }

      this.setDataStreamSinkActiveItemIdx(this.getDataStreamSinkList.length - 1)
      this.setDataStreamSinkName("")
    },
    async getSettingDataTemplate() {
      try {
        const res = await axios.post("v1/whale/template", `config_type=${''}&impl_type=${''}`)

        if (res.data.result !== "failed") {
          console.log("template res", res.data)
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
    }
  }
})