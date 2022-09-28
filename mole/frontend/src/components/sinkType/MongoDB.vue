<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">MongoDB Sink 設定</p>
    <p class="text-sm font-normal text-product-500">將最後結果寫成 CSV 檔，並寫入 HDFS 或本地端的路徑</p>
  </div>

  <div class="flex flex-col items-start mb-4">
    <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Path
    </p>
    <TextInput
      :placeholder="pathPlaceholder"
      :isEnabled="isPathEnabled"
      :defVal="path"
      :isError="errors.path?.isError"
      :errorMessage="errors.path?.errorRes"
      @changed="mole.setSinkMongoDbPath"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Operation
    </p>
    <Dropdown
      :list="mole.sinkOperatorList"
      :selectedIndex="operatorListActiveIndex"
      @changed="mole.setSinkMongoDbOperation"
    />
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { SinkMongoDb } from '../../store/mole'

const mole = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SinkMongoDb>,
    required: true
  }
})

const { path, errors, operatorListActiveIndex } = toRefs(props.data)

const pathPlaceholder = ref<string>("")
const isPathEnabled = ref<boolean>(true)

</script>
