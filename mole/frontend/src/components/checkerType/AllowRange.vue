<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Allow Range 設定</p>
    <p class="text-sm font-normal text-product-500">確認 column 的內容是不是包含在一個連續數值之內</p>
  </div>

  <div class="flex flex-col items-start mb-4">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Column</p>
    <TextInput
      :placeholder="columnPlaceholder"
      :isEnabled="isColumnEnabled"
      :defVal="column"
      :isError="errors.column?.isError"
      :errorMessage="errors.column?.errorRes"
      @changed="setColumn"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Range</p>
    <TextInput
      :placeholder="rangePlaceholder"
      :isEnabled="isRangeEnabled"
      :defVal="range"
      :isError="errors.range?.isError"
      :errorMessage="errors.range?.errorRes"
      @changed="setRange"
    />
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput } from '../../../../../common/frontend/src/components'
import type { CheckerAllowRange } from '../../store/mole'

const props = defineProps({
  data: {
    type: Object as PropType<CheckerAllowRange>,
    required: true
  },
  actions: {
    type: Object,
    required: true
  }
})

const { column, range, errors } = toRefs(props.data)
const { setColumn, setRange } = props.actions

const columnPlaceholder = ref<string>("")
const rangePlaceholder = ref<string>("")

const isColumnEnabled = ref<boolean>(true)
const isRangeEnabled = ref<boolean>(true)

</script>
