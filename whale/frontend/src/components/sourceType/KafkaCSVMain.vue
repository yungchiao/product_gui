<template>
<div class="text-left">
  <div class="h-[72vh] overflow-scroll">
    <div class="mb-4">
      <p class="mb-4 text-lg font-medium text-gray-900">Source - Kafka CSV</p>
      <p class="text-sm font-normal text-gray-500">
        運用 Spark Structure Streaming 讀取來自某個 Kafka Topic 的事件資料，預期是 CSV 的資料格式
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
        @changed="mainStore.setSourceKafkaCsvMainName"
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
        :placeholder="bootstrapPlaceholder"
        @changed="mainStore.setSourceKafkaCsvMainKafkaBootstrapServers"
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
        @changed="mainStore.setSourceKafkaCsvMainTopic"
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
        @changed="mainStore.setSourceKafkaCsvMainStartingOffsets"
      />
    </div>

    <div class="mb-4">
      <div class="text-sm font-medium mb-1">
        <p>
          <span class="text-red-700">(必填)</span> Delimiter
        </p>
        <p class="font-normal text-gray-700">分隔符號字串</p>
      </div>
      <TextInput
        class="w-full"
        :defVal="delimiter"
        :isError="delimiterOb.isError"
        :errorMessage="delimiterOb.errorRes"
        :placeholder="delimiterPlaceholder"
        @changed="mainStore.setSourceKafkaCsvMainDelimiter"
      />
    </div>

    <div class="mb-4">
      <div class="text-sm font-medium mb-1">
        <p>
          Assign Column Names
        </p>
        <p class="font-normal text-gray-700">csv 格式資料解析成 dataframe 後為所有欄位命名</p>
      </div>
      <TextInput
        class="w-full"
        :defVal="assignColname"
        :placeholder="assignColumnNamesPlaceholder"
        @changed="mainStore.setSourceKafkaCsvMainAssignColname"
      />
    </div>

    <div class="mb-4">
      <div class="text-sm font-medium mb-1">
        <p>
          Replacement Rules
        </p>
        <p class="font-normal text-gray-700">
          從 kafka 中讀取資料後且在轉換成 dataframe 之前是否要做字串取代的動作已防止錯誤格式導致解析失敗,<br />
          一種取代規則新增一個 [], list 中第一個值需被替換值, 第二個值為替換值, 可使用正規表達式
        </p>
      </div>
      <div class="flex items-center my-1">
        <Switcher
          class="mr-3"
          :defVal="openReplacementRules"
          @changed="mainStore.setSourceKafkaCsvMainIsOpenReplacementRules"
        />
        <p class="text-sm font-medium text-gray-900">啟用</p>
      </div>
      <TextInput
        class="w-full"
        :defVal="replacementRules"
        :isEnabled="openReplacementRules"
        @changed="mainStore.setSourceKafkaCsvMainReplacementRules"
      />
    </div>
  </div>
</div>

</template>

<script lang="ts" setup>
import { PropType, toRefs } from 'vue'
import { TextInput, Switcher } from '../../../../../common/frontend/src/components'
import { useWhaleStore, type SourceKafkaCsvMain, SourceKafkaCsvMainErrors } from '../../store'

const mainStore = useWhaleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SourceKafkaCsvMain>,
    required: true
  },
  errors: {
    type: Object as PropType<{ main: SourceKafkaCsvMainErrors }>,
    required: true
  }
})

const {
  name,
  kafkaBootstrapServers,
  topic,
  startingOffsets,
  delimiter,
  assignColname,
  openReplacementRules,
  replacementRules
} = toRefs(props.data)

const {
  name: nameOb,
  kafkaBootstrapServers: kafkaBootstrapServersOb,
  topic: topicOb,
  startingOffsets: startingOffsetsOb,
  delimiter: delimiterOb
} = toRefs(props.errors.main)

const namePlaceholder = "MY_CSV_SOURCE1"
const bootstrapPlaceholder = "zzz-test-root-broker-1:9092"
const topicPlaceholder = "TEST_TOPIC"
const startingOffsetsPlaceholder = "earliest"
const delimiterPlaceholder = ","
const assignColumnNamesPlaceholder = "例子: a,b,c, event_time"

</script>
