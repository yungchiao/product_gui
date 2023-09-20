<template>
<div>
  <div class="h-[72vh] overflow-scroll text-left">
    <div class="mb-4">
      <p class="mb-4 text-lg font-medium text-gray-900">Source - Kafka CDC JSON</p>
      <p class="text-sm font-normal text-gray-500">
        Kafka CDC（Change Data Capture）是指將資料庫中的更改事件捕捉並寫入到 Kafka Topics 中的過程。這些<br />
        更改事件可以是插入、更新或刪除資料庫中的 rows，也可以是資料表的結構更改（如添加或刪除 columns）， <br />
        我們可以透過 Spark Structure Streaming 讀取這些事件。
      </p>
    </div>

    <div class="mb-4">
      <div class="text-sm font-medium mb-1">
        <p>
          <span class="text-red-700">(必填)</span> Name
        </p>
        <p class="font-normal text-gray-700">事件來源名稱</p>
      </div>
      <TextInput
        class="w-full"
        :defVal="name"
        :isError="nameOb.isError"
        :errorMessage="nameOb.errorRes"
        :placeholder="namePlaceholder"
        @changed="mainStore.setSourceKafkaCdcMainName"
      />
    </div>

    <div class="mb-4">
      <div class="text-sm font-medium mb-1">
        <p>
          <span class="text-red-700">(必填)</span> Kafka bootstrap servers
        </p>
        <p class="font-normal text-gray-700">Kafka叢集中一組初始 broker 地址</p>
      </div>
      <TextInput
        class="w-full"
        :defVal="kafkaBootstrapServers"
        :isError="kafkaBootstrapServersOb.isError"
        :errorMessage="kafkaBootstrapServersOb.errorRes"
        :placeholder="bootstrapServersPlaceholder"
        @changed="mainStore.setSourceKafkaCdcMainBootstrapServers"
      />
    </div>

    <div class="mb-4">
      <div class="text-sm font-medium mb-1">
        <p>
          <span class="text-red-700">(必填)</span> Topic
        </p>
        <p class="font-normal text-gray-700">目標主題</p>
      </div>
      <TextInput
        class="w-full"
        :defVal="topic"
        :isError="topicOb.isError"
        :errorMessage="topicOb.errorRes"
        :placeholder="topicPlaceholder"
        @changed="mainStore.setSourceKafkaCdcMainTopic"
      />
    </div>

    <div class="mb-4">
      <div class="text-sm font-medium mb-1">
        <p>
          <span class="text-red-700">(必填)</span> Starting offsets
        </p>
        <p class="font-normal text-gray-700">消費者在訂閱一個主題(topic)的時候，指定從哪個偏移量(offset)開始讀取消息</p>
      </div>
      <TextInput
        class="w-full"
        :defVal="startingOffsets"
        :isError="startingOffsetsOb.isError"
        :errorMessage="startingOffsetsOb.errorRes"
        :placeholder="startingOffsetsPlaceholder"
        @changed="mainStore.setSourceKafkaCdcMainStartingOffsets"
      />
    </div>

    <div class="mb-4">
      <div class="text-sm font-medium mb-1">
        <p>
          Data Format
        </p>
        <p class="font-normal text-gray-700">使用者自行提供 kafka topic 中 json 格式資料範例, 用來自動讀取 schema 用途</p>
      </div>
      <TextInput
        class="w-full"
        :defVal="dataFormat"
        :placeholder="dataFormatPlaceholder"
        @changed="mainStore.setSourceKafkaCdcMainDataFormat"
      />
    </div>

    <div class="mb-4">
      <div class="text-sm font-medium mb-1">
        <p>
          Replacement Rules
        </p>
        <p class="font-normal text-gray-700">
          從 kafka 中讀取資料後且在轉換成 dataframe 之前是否要做字串取代的動作已防止錯誤格式導致解析失敗,<br />
          一種取代規則新增一個 [], list 中第一個值需被替換值, 第二個值為替換值, 可使用正規表達式</p>
      </div>
      <div class="flex items-center my-1">
        <Switcher
          class="mr-3"
          :defVal="openReplacementRules"
          @changed="mainStore.setSourceKafkaCdcMainIsOpenReplacementRules"
        />
        <p class="text-sm font-medium text-gray-900">啟用</p>
      </div>
      <TextInput
        class="w-full"
        :defVal="replacementRules"
        :isEnabled="openReplacementRules"
        @changed="mainStore.setSourceKafkaCdcMainReplacementRules"
      />
    </div>
  </div>
</div>
</template>

<script lang="ts" setup>
import { toRefs, PropType } from 'vue'
import { TextInput, Switcher } from '../../../../../common/frontend/src/components'
import { useWhaleStore, type SourceKafkaCdcMain, SourceKafkaCdcMainErrors }  from '../../store'

const mainStore = useWhaleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SourceKafkaCdcMain>,
    required: true
  },
  errors: {
    type: Object as PropType<{ main: SourceKafkaCdcMainErrors }>,
    required: true
  }
})

const {
  name,
  kafkaBootstrapServers,
  topic,
  startingOffsets,
  dataFormat,
  openReplacementRules,
  replacementRules
} = toRefs(props.data)

const {
  name: nameOb,
  kafkaBootstrapServers: kafkaBootstrapServersOb,
  topic: topicOb,
  startingOffsets: startingOffsetsOb
} = toRefs(props.errors.main)

const namePlaceholder = "MySourceName1"
const bootstrapServersPlaceholder = "zzz-test-root-broker-1:9092"
const topicPlaceholder = "TEST_TOPIC"
const startingOffsetsPlaceholder = "earliest"
const dataFormatPlaceholder = '{"col_string":"test", "col_int":1, "col_float":12.34}'

</script>
