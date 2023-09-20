<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Hive Sink 設定</p>
    <p class="text-sm font-normal text-product-500">將 dataframe 寫入 hive 的 internal 或 external table</p>
  </div>

  <div class="flex h-[26rem] overflow-auto">
    <div class="w-1/2">
      <div class="flex flex-col items-start mb-6">
        <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Database Name
        </p>
        <TextInput
          class="w-full"
          :placeholder="databasePlaceholder"
          :isEnabled="isDatabaseEnabled"
          :defVal="database"
          :isError="errors.database?.isError"
          :errorMessage="errors.database?.errorRes"
          @changed="mainStore.setSinkHiveDatabaseName"
          data-cy="sinkHiveDatabaseNameInput"
        />
      </div>

      <div class="flex flex-col items-start mb-6">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Operation
        </p>
        <Dropdown
          :list="mainStore.sinkOperatorList"
          :selectedIndex="operatorListActiveIndex"
          @changed="mainStore.setSinkHiveOperation"
        />
      </div>

      <div class="flex flex-col items-start mb-6">
        <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
          External Table Path
        </p>
        <TextInput
          class="w-full"
          :placeholder="externalTablePathPlaceholder"
          :isEnabled="isExternalTablePathEnabled"
          :defVal="externalTablePath"
          :isError="errors.externalTablePath?.isError"
          :errorMessage="errors.externalTablePath?.errorRes"
          @changed="mainStore.setSinkExternalTablePath"
        />
      </div>
    </div>
    <div class="w-1/2">
      <div class="flex flex-col items-start mb-4">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Table Name
        </p>
        <TextInput
          class="w-full"
          :placeholder="tableNamePlaceholder"
          :isEnabled="isTableNameEnabled"
          :defVal="table"
          :isError="errors.table?.isError"
          :errorMessage="errors.table?.errorRes"
          @changed="mainStore.setSinkHiveTableName"
          data-cy="sinkHiveTableNameInput"
        />
      </div>

      <div class="flex flex-col items-start mb-4">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Partition By</p>
        <TextInput
          class="w-full"
          :placeholder="partitionPlaceholder"
          :isEnabled="isPartitionEnabled"
          :defVal="partitionBy"
          :isError="errors.partitionBy?.isError"
          :errorMessage="errors.partitionBy?.errorRes"
          @changed="mainStore.setSinkHivePartition"
        />
      </div>

      <div class="flex flex-col items-start mb-4">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Partition Size</p>
        <TextInput
          class="w-full"
          :placeholder="partitionSizePlaceholder"
          :isEnabled="isPartitionSizeEnabled"
          :defVal="partitionSize"
          :isError="errors.partitionSize?.isError"
          :errorMessage="errors.partitionSize?.errorRes"
          @changed="mainStore.setSinkHivePartitionSize"
        />
      </div>

      <div class="flex flex-col items-start mb-4">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Date Cast</p>
        <Switcher
          :defVal="dateCast"
          :isEnabled="isDateCastEnabled"
          @changed="mainStore.setSinkHiveDateCast"
        />
      </div>

      <div class="flex flex-col items-start mb-4">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Time Cast</p>
        <Switcher
          :defVal="timeCast"
          :isEnabled="isTimeCastEnabled"
          @changed="mainStore.setSinkHiveTimeCast"
        />
      </div>

      <div class="flex flex-col items-start">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Decimal Cast</p>
        <Switcher
          :defVal="decimalCast"
          :isEnabled="isDecimalCastEnabled"
          @changed="mainStore.setSinkHiveDecimalCast"
        />
      </div>
    </div>
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Dropdown, Switcher, NumberInput } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { SinkHive } from '../../store/mole'

const mainStore = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SinkHive>,
    required: true
  }
})

const {
  database,
  externalTablePath,
  table,
  partitionBy,
  partitionSize,
  dateCast,
  timeCast,
  decimalCast,
  errors,
  operatorListActiveIndex
} = toRefs(props.data)

const databasePlaceholder = ref<string>("name")
const externalTablePathPlaceholder = ref<string>("HDFS file path")
const tableNamePlaceholder = ref<string>("name")
const partitionPlaceholder = ref<string>("Col1, Col2...")
const partitionSizePlaceholder = ref<string>("integer")

const isDatabaseEnabled = ref<boolean>(true)
const isExternalTablePathEnabled = ref<boolean>(true)
const isTableNameEnabled = ref<boolean>(true)
const isPartitionEnabled = ref<boolean>(true)
const isPartitionSizeEnabled = ref<boolean>(true)
const isDateCastEnabled = ref<boolean>(true)
const isTimeCastEnabled = ref<boolean>(true)
const isDecimalCastEnabled = ref<boolean>(true)

</script>
