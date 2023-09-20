<template>
<div class="text-left h-[72vh] overflow-scroll">
  <p class="mb-4 text-lg font-medium text-gray-900">Sink - Kafka CSV</p>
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
      @changed="mainStore.setSinkKafkaCsvMainName"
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
      @changed="mainStore.setSinkKafkaCsvMainKafkaBootstrapServers"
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
      @changed="mainStore.setSinkKafkaCsvMainTopic"
    />
  </div>

  <div class="mb-4">
    <div class="text-sm font-medium mb-1">
      <p>
        <span class="text-red-700">(必填)</span> Checkpoint Location
      </p>
      <p class="font-normal text-gray-700">Sink 端需指定 checkpoint 路徑, 為 hdfs 路徑</p>
    </div>
    <TextInput
      class="w-full"
      :defVal="checkpointLocation"
      :isError="checkpointLocationOb.isError"
      :errorMessage="checkpointLocationOb.errorRes"
      :placeholder="checkpointLocationPlaceholder"
      @changed="mainStore.setSinkKafkaCsvMainCheckpointLocation"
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
      @changed="mainStore.setSinkKafkaCsvMainDelimiter"
    />
  </div>

  <div class="mb-4">
    <div class="text-sm font-medium mb-1">
      <p>
        Output Mode
      </p>
      <p class="font-normal text-gray-700">
        輸出模式:<br />
        ‘append’: 一有新資料就做輸出, 相同的 key 資料不會輸出第二次<br />
        ‘update’: 相同 key 之下的資料有做更動才做輸出<br />
        ‘complete’: 每當一有資料就全部輸出, 包含過去所有輸出過的資料, 此模式會永久保留所有資料, 非常耗費記憶體
      </p>
    </div>
    <Dropdown
      :list="mainStore.outputModeList"
      :selectedIndex="mainStore.sinkCsvMainOutputModeListActiveIdx"
      @changed="mainStore.setSinkKafkaCsvMainOutputMode"
    />
  </div>

  <div>
    <div class="text-sm font-medium mb-1">
      <p>
        Batch Period
      </p>
      <p class="font-normal text-gray-700">
        整個 streaming process trigger 頻率, 0 = ASAP, 1 = 1 秒, 2 = 2 秒, 以此類推
      </p>
    </div>
    <TextInput
      class="w-full"
      :defVal="batchPeriod"
      :placeholder="batchPeriodPlaceholder"
      @changed="mainStore.setSinkKafkaCsvMainBatchPeriod"
    />
  </div>
</div>
</template>

<script lang="ts" setup>
import { PropType, toRefs } from 'vue'
import { TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useWhaleStore, type SinkKafkaCsvMain, SinkKafkaCsvMainErrors } from '../../store'

const mainStore = useWhaleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SinkKafkaCsvMain>,
    required: true
  },
  errors: {
    type: Object as PropType<{ main: SinkKafkaCsvMainErrors }>,
    required: true
  }
})

const {
  name,
  kafkaBootstrapServers,
  topic,
  checkpointLocation,
  delimiter,
  batchPeriod
} = toRefs(props.data)

const {
  name: nameOb,
  kafkaBootstrapServers: kafkaBootstrapServersOb,
  topic: topicOb, 
  checkpointLocation: checkpointLocationOb,
  delimiter: delimiterOb
} = toRefs(props.errors.main)

const namePlaceholder = "MySinkName1"
const bootstrapServersPlaceholder = "zzz-test-root-broker-1:9092"
const topicPlaceholder = "Kafka JSON"
const checkpointLocationPlaceholder = "hdfs://zzz-test-root-hdfs-namenode:9000/user/jerry/kafka_csv_dest1"
const batchPeriodPlaceholder = "0"
const delimiterPlaceholder = ","

</script>
