<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Drop 設定</p>
    <p class="text-sm font-normal text-product-500">用來移除 table 中特定的 column(s)</p>
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-full mb-1">
      <span class="text-red-600 mr-1 inline-block mb-1">(必填)</span>欄位名稱
      <p class="text-product-500 font-normal">若要同時刪除多個 column，可以輸入多個 cloumn，並透過 “,” 做分隔。</p>
    </p>
    <TextInput
      class="w-3/5"
      :placeholder="dropColumnsPlaceholder"
      :isEnabled="isDropColumnsEnabled"
      :defVal="columns"
      :isError="errors.columns?.isError"
      :errorMessage="errors.columns?.errorRes"
      @changed="mainStore.setDropColumns"
    />
  </div>
</div>

</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { TransformDrop } from '../../store/mole'

const mainStore = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<TransformDrop>,
    required: true
  }
})

const { columns, errors } = toRefs(props.data)

const dropColumnsPlaceholder = ref<string>("calname, calname....")
const isDropColumnsEnabled = ref<boolean>(true)

</script>
