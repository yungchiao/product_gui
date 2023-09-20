<template>
<div class="text-left h-[72vh] overflow-scroll">
  <p class="mb-4 text-lg font-medium text-gray-900">Sink - Elastic Search</p>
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
      @changed="mainStore.setSinkElasticSearchMainName"
    />
  </div>

  <div class="mb-4">
    <div class="text-sm font-medium mb-1">
      <p>
        <span class="text-red-700">(必填)</span> ES Nodes
      </p>
      <p class="font-normal text-gray-700">ES cluster uri, 以 node1:port1,node2:port2 方式表示</p>
    </div>
    <TextInput
      class="w-full"
      :defVal="esNodes"
      :isError="esNodesOb.isError"
      :errorMessage="esNodesOb.errorRes"
      :placeholder="checkpointLocationPlaceholder"
      @changed="mainStore.setSinkElasticSearchMainEsNodes"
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
      @changed="mainStore.setSinkElasticSearchMainCheckpointLocation"
    />
  </div>

  <div class="mb-4">
    <div class="text-sm font-medium mb-1">
      <p>Use Dynamic</p>
      <p class="font-normal text-gray-700">是否使用動態寫入</p>
    </div>
    <Switcher
      :defVal="openUseDynamic"
      @changed="mainStore.setSinkElasticSearchMainUseDynamic"
    />
  </div>

  <div class="mb-4">
    <div class="text-sm font-medium mb-1">
      <p>Dynamic Write By Column</p>
      <p class="font-normal text-gray-700">
        如 Use Dynamic 為 true, 則需指定使用 dataframe 哪個欄位做為 dynamic write idex column
      </p>
    </div>
    <TextInput
      class="w-full"
      :defVal="dynamicWriteByColumn"
      @changed="mainStore.setSinkElasticSearchMainDynamicWriteByColumn"
    />
  </div>

  <div class="mb-4">
    <div class="text-sm font-medium mb-1">
      <p>Static Write to Index</p>
      <p class="font-normal text-gray-700">如 Use Dynamic 為 false, 則需指定寫入的 index</p>
    </div>
    <TextInput
      class="w-full"
      :defVal="staticWriteToIndex"
      @changed="mainStore.setSinkElasticSearchMainStaticWriteToIndex"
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
      :selectedIndex="mainStore.sinkElasticSearchMainOutputModeListActiveIdx"
      @changed="mainStore.setSinkElasticSearchMainOutputMode"
    />
  </div>

  <div class="mb-4">
    <div class="text-sm font-medium mb-1">
      <p>ES Node Wan Only</p>
      <p class="font-normal text-gray-700">當需 spark 不同節點上的 executor 能訪問 es node, 需加入此參數為 true</p>
    </div>
    <Switcher
      :defVal="esNodesWanOnly"
      @changed="mainStore.setSinkElasticSearchMainEsNodesWanOnly"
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
      @changed="mainStore.setSinkElasticSearchMainBatchPeriod"
    />
  </div>

</div>
</template>

<script lang="ts" setup>
import { PropType, toRefs } from 'vue'
import { TextInput, Dropdown, Switcher } from '../../../../../common/frontend/src/components'
import { useWhaleStore, type SinkElasticSearchMain, SinkElasticSearchMainErrors  } from '../../store'

const mainStore = useWhaleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SinkElasticSearchMain>,
    required: true
  },
  errors: {
    type: Object as PropType<{ main: SinkElasticSearchMainErrors }>,
    required: true
  }
})

const {
  name,
  esNodes,
  checkpointLocation,
  openUseDynamic,
  dynamicWriteByColumn,
  staticWriteToIndex,
  esNodesWanOnly,
  batchPeriod
} = toRefs(props.data)

const {
  name: nameOb,
  esNodes: esNodesOb,
  checkpointLocation: checkpointLocationOb
} = toRefs(props.errors.main)

const namePlaceholder = "MySinkName1"
const checkpointLocationPlaceholder = "hdfs://zzz-test-root-hdfs-namenode:9000/user/jerry/kafka_csv_dest1"
const batchPeriodPlaceholder = "0"

</script>
