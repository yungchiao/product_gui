<template>
<div class="text-left h-[72vh] overflow-scroll">
  <p class="mb-4 text-lg font-medium text-gray-900">Sink - Mongo</p>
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
      @changed="mainStore.setSinkMongoName"
    />
  </div>

  <div class="mb-4">
    <div class="text-sm font-medium mb-1">
      <p>
        <span class="text-red-700">(必填)</span> MongoDB URI
      </p>
      <p class="font-normal text-gray-700">MongoDB 叢集中位置</p>
    </div>
    <TextInput
      class="w-full"
      :defVal="mongoDbUri"
      :isError="mongoDbUriOb.isError"
      :errorMessage="mongoDbUriOb.errorRes"
      @changed="mainStore.setSinkMongoMongoDbUri"
    />
  </div>

  <div class="mb-4">
    <div class="text-sm font-medium mb-1">
      <p>
        <span class="text-red-700">(必填)</span> Database Name
      </p>
      <p class="font-normal text-gray-700">寫入的 MongoDB 名稱</p>
    </div>
    <TextInput
      class="w-full"
      :defVal="databaseName"
      :isError="databaseNameOb.isError"
      :errorMessage="databaseNameOb.errorRes"
      :placeholder="databaseNamePlaceholder"
      @changed="mainStore.setSinkMongoDatabaseName"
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
      @changed="mainStore.setSinkMongoCheckpointLocation"
    />
  </div>

  <div class="mb-4">
    <div class="text-sm font-medium mb-1">
      <p>
        <span class="text-red-700">(必填)</span> Collection
      </p>
      <p class="font-normal text-gray-700">要寫入的 Collection 名稱</p>
    </div>
    <TextInput
      class="w-full"
      :defVal="collection"
      :isError="collectionOb.isError"
      :errorMessage="collectionOb.errorRes"
      @changed="mainStore.setSinkMongoCollection"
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
      :selectedIndex="mainStore.sinkMongoMainOutputModeListActiveIdx"
      @changed="mainStore.setSinkMongoMainOutputMode"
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
      @changed="mainStore.setSinkMongoMainBatchPeriod"
    />
  </div>
  
</div>
</template>

<script lang="ts" setup>
import { toRefs, PropType } from 'vue'
import { TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useWhaleStore, type SinkMongoMain, SinkMongoMainErrors  } from '../../store'

const mainStore = useWhaleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SinkMongoMain>,
    required: true
  },
  errors: {
    type: Object as PropType<{ main: SinkMongoMainErrors }>,
    required: true
  }
})

const {
  name,
  mongoDbUri,
  databaseName,
  checkpointLocation,
  collection,
  batchPeriod
} = toRefs(props.data)

const {
  name: nameOb,
  mongoDbUri: mongoDbUriOb,
  databaseName: databaseNameOb,
  checkpointLocation: checkpointLocationOb,
  collection: collectionOb
} = toRefs(props.errors.main)

const namePlaceholder = "MySinkName1"
const databaseNamePlaceholder = "Kafka JSON"
const checkpointLocationPlaceholder = "hdfs://zzz-test-root-hdfs-namenode:9000/user/jerry/kafka_csv_dest1"
const batchPeriodPlaceholder = "0"

</script>
