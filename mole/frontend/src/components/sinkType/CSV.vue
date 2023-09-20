<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">CSV Sink 設定</p>
    <p class="text-sm font-normal text-product-500">將最後結果寫成 CSV 檔，並寫入 HDFS 或本地端的路徑</p>
  </div>

  <div class="flex h-[26rem] overflow-auto">
    <div class="w-1/2">
      <div class="flex flex-col items-start mb-6">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Path</p>
        <TextInput
          class="w-full"
          :placeholder="pathPlaceholder"
          :isEnabled="isPathEnabled"
          :defVal="path"
          :isError="errors.path?.isError"
          :errorMessage="errors.path?.errorRes"
          @changed="mainStore.setSinkCsvPath"
        />
      </div>

      <div class="flex flex-col items-start">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Operation
        </p>
        <Dropdown
          :list="mainStore.sinkOperatorList"
          :selectedIndex="operatorListActiveIndex"
          @changed="mainStore.setSinkCsvOperation"
        />
      </div>
    </div>

    <div class="w-1/2">
      <div class="flex flex-col items-start mb-4">
        <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Partition Size
        </p>
        <NumberInput
          class="w-full"
          :isEnabled="isPartitionSizeEnabled"
          :defVal="partitionSize"
          :isError="errors.partitionSize?.isError"
          :errorMessage="errors.partitionSize?.errorRes"
          @changed="mainStore.setSinkCsvPartitionSize"
          :step="1"
          :min="1"
          :max="100"
        />
      </div>

      <div class="flex flex-col items-start mb-4">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Header</p>
        <Switcher
          :defVal="header"
          :isEnabled="isHeaderEnabled"
          @changed="mainStore.setSinkCsvHeader"
        />
      </div>

      <div class="flex flex-col items-start">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Sep</p>
        <TextInput
          class="w-full"
          :placeholder="sepPlaceholder"
          :isEnabled="isSepEnabled"
          :defVal="sep"
          :isError="errors.sep?.isError"
          :errorMessage="errors.sep?.errorRes"
          @changed="mainStore.setSinkCsvSep"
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
import type { SinkCsv } from '../../store/mole'

const mainStore = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SinkCsv>,
    required: true
  }
})

const {
  path,
  partitionSize,
  header,
  sep,
  errors,
  operatorListActiveIndex
} = toRefs(props.data)

const pathPlaceholder = ref<string>("")
const partitionSizePlaceholder = ref<number>(1)
const sepPlaceholder = ref<string>("")

const isPathEnabled = ref<boolean>(true)
const isPartitionSizeEnabled = ref<boolean>(true)
const isHeaderEnabled = ref<boolean>(true)
const isSepEnabled = ref<boolean>(true)

</script>
