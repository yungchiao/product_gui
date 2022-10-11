<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Disallow Values 設定</p>
    <p class="text-sm font-normal text-product-500">確認 column 內容是否只存在 values 允許的值</p>
  </div>

  <div class="flex flex-col items-start mb-4">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Columns</p>
    <TextInput
      :placeholder="columnsPlaceholder"
      :isEnabled="isColumnsEnabled"
      :defVal="columns"
      :isError="errors.columns?.isError"
      :errorMessage="errors.columns?.errorRes"
      @changed="setColumns"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Values</p>
    <TextInput
      :placeholder="valuesPlaceholder"
      :isEnabled="isValuesEnabled"
      :defVal="values"
      :isError="errors.values?.isError"
      :errorMessage="errors.values?.errorRes"
      @changed="setValues"
    />
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput } from '../../../../../common/frontend/src/components'
import type { CheckerDisallowValues } from '../../store/mole'

const props = defineProps({
  data: {
    type: Object as PropType<CheckerDisallowValues>,
    required: true
  },
  actions: {
    type: Object,
    required: true
  }
})

const { columns, values, errors } = toRefs(props.data)
const { setColumns, setValues } = props.actions

const columnsPlaceholder = ref<string>("")
const valuesPlaceholder = ref<string>("")

const isColumnsEnabled = ref<boolean>(true)
const isValuesEnabled = ref<boolean>(true)

</script>
