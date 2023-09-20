<template>
<div class="text-left h-[72vh] overflow-scroll">
  <p class="mb-5 text-gray-900 font-medium text-lg">選用您要的資料檢查功能</p>
  <div>
    <div class="mb-5">
      <div class="flex items-center mb-5">
        <Switcher
          class="mr-3"
          :defVal="openTimeDelay"
          @changed="mainStore.setSourceKafkaCsvCheckerTimeDelay"
        />
        <p class="text-sm font-medium text-gray-900">啟用： Time Delay 檢查</p>
      </div>
      <p class="text-sm font-normal text-gray-500">檢查事件產生的時間(Event Time) 直到事件被寫入 Kafka Topic 的時間差距</p>
    </div>
    <div
      class="pl-7 duration-150"
      :class="[openTimeDelay ? '' : 'opacity-30 pointer-events-none']"
    >
      <div class="flex items-center mb-3">
        <Switcher
          class="mr-3"
          :defVal="openAutoDelete"
          :isEnabled="openTimeDelay"
          @changed="mainStore.setSourceKafkaCsvCheckerAutoDelete"
        />
        <p class="text-sm font-medium text-gray-900">是否開啟自動刪除遲到資料機制</p>
      </div>

      <div class=" mb-4">
        <div class="text-sm font-medium mb-1">
          <p>Column Name</p>
          <p class="font-normal text-gray-700">原始資料 event time 欄位名稱</p>
        </div>
        <TextInput
          class="w-full"
          :defVal="colname"
          :placeholder="columnNamePlaceholder"
          @changed="mainStore.setSourceKafkaCsvCheckerColname"
        />
      </div>

      <div class=" mb-4">
        <div class="text-sm font-medium mb-1">
          <p>Type</p>
          <p class="font-normal text-gray-700">原始資料 event time 欄位型態, 填 string 或 unixtime</p>
        </div>
        <TextInput
          class="w-full"
          :defVal="type"
          :placeholder="typePlaceholder"
          @changed="mainStore.setSourceKafkaCsvCheckerType"
        />
      </div>

      <div class=" mb-4">
        <div class="text-sm font-medium mb-1">
          <p>Format</p>
          <p class="font-normal text-gray-700">如果 type 是 ‘string’ 則需填 format, ‘unixtime’則不需填, format 形式為 java date format</p>
        </div>
        <TextInput
          class="w-full"
          :defVal="format"
          :placeholder="formatPlaceholder"
          @changed="mainStore.setSourceKafkaCsvCheckerFormat"
        />
      </div>

      <div>
        <div class="text-sm font-medium mb-1">
          <p>Threshold (seconds)</p>
          <p class="font-normal text-gray-700">差距應在幾秒內</p>
        </div>
        <TextInput
          class="w-full"
          :defVal="threshold"
          :placeholder="thresholdPlaceholder"
          @changed="mainStore.setSourceKafkaCsvCheckerThreshold"
        />
      </div>
    </div>
  </div>

  <div class="bg-gray-300 w-full h-[1px] my-8"></div>

  <div>
    <div class="mb-5">
      <div class="flex items-center mb-3">
        <Switcher
          class="mr-3"
          :defVal="openCsvFieldCountMismatch"
          @changed="mainStore.setSourceKafkaCsvCheckerCsvFieldCountMismatch"
        />
        <p class="text-sm font-medium text-gray-900">啟用： CSV Field Count Mismatch</p>
      </div>
      <p class="text-sm font-normal text-gray-500">
        當 source 來源為 csv parse 成 dataframe 後檢查是否欄位個數與使用者定義的欄位個數一致<br />
        (assign_colname), 並將不一致的資料寫出至指定的 kafka topic 中
      </p>
    </div>

    <div
      class="pl-7"
      :class="[openCsvFieldCountMismatch ? '' : 'opacity-30 pointer-events-none']"
    >
      <div class="mb-4">
        <div class="text-sm font-medium mb-1">
          <p>Kafka Bootstrap Servers</p>
          <p class="font-normal text-gray-700">Kafka server 資訊</p>
        </div>
        <TextInput
          class="w-full"
          :defVal="kafkaBootstrapServers"
          :placeholder="bootstrapServersPlaceholder"
          @changed="mainStore.setSourceKafkaCsvCheckerKafkaBootstrapServers"
        />
      </div>

      <div class="mb-4">
        <div class="text-sm font-medium mb-1">
          <p>Check Point Location</p>
          <p class="font-normal text-gray-700">Sink 端需指定 checkpoint 路徑, 為 hdfs 路徑</p>
        </div>
        <TextInput
          class="w-full"
          :defVal="checkpointLocation"
          :placeholder="checkPointLocationPlaceholder"
          @changed="mainStore.setSourceKafkaCsvCheckerCheckpointLocation"
        />
      </div>

      <div class="mb-4">
        <div class="text-sm font-medium mb-1">
          <p>Topic</p>
          <p class="font-normal text-gray-700">寫入的 Kafka topic</p>
        </div>
        <TextInput
          class="w-full"
          :defVal="topic"
          :placeholder="topicPlaceholder"
          @changed="mainStore.setSourceKafkaCsvCheckerTopic"
        />
      </div>

      <div class="mb-4">
        <div class="text-sm font-medium mb-1">
          <p>Error Conditions</p>
          <p class="font-normal text-gray-700">
            錯誤的條件：<br />
            exact - field count 真實欄位數與使用者定義欄位數不符合就錯誤<br />
            less - field count 真實欄位數比使用者定義欄位數少時才算錯誤
          </p>
        </div>
        <Dropdown
          :list="mainStore.errorConditionsList"
          :selectedIndex="mainStore.sourceCsvCheckerErrorConditionListActiveIdx"
          @changed="mainStore.setSourceKafkaCsvCheckerErrorConditions"
        />
      </div>

      <div>
        <div class="text-sm font-medium mb-1">
          <p>Stop Process</p>
          <p class="font-normal text-gray-700">如遇到錯誤格式資料時是否中斷</p>
        </div>
        <Switcher
          :defVal="stopProcess"
          :isEnabled="openCsvFieldCountMismatch"
          @changed="mainStore.setSourceKafkaCsvCheckerStopProcess"
        />
      </div>
    </div>
  </div>
</div>
</template>

<script lang="ts" setup>
import { PropType, toRefs } from 'vue'
import { Switcher, TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useWhaleStore, type SourceKafkaCsvMainChecker } from '../../store'

const mainStore = useWhaleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SourceKafkaCsvMainChecker>,
    required: true
  }
})

const {
  openTimeDelay,
  openAutoDelete,
  colname,
  type,
  format,
  threshold,
  openCsvFieldCountMismatch,
  kafkaBootstrapServers,
  checkpointLocation,
  topic,
  stopProcess
} = toRefs(props.data)

const columnNamePlaceholder = "event_time"
const typePlaceholder = "String"
const formatPlaceholder = "yyyy-MM-dd HH:mm:ss"
const thresholdPlaceholder = "60"
const bootstrapServersPlaceholder = "zzz-test-root-broker-1:9092"
const checkPointLocationPlaceholder = "hdfs://zzz-test-root-hdfs-namenode:9000/user/jerry/json_error"
const topicPlaceholder = "csv_error_count"

</script>
