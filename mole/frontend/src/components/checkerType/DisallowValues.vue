<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Disallow Values 設定</p>
    <p class="text-sm font-normal text-product-500">確認 column 內容是否存在 values 不允許的值</p>
  </div>

  <div class="flex flex-col items-start mb-4">
    <p class="text-sm font-medium text-product-700 w-full mb-1">
      <span class="text-red-600 mr-1 inline-block mb-1">(必填)</span>Columns
      <p class="text-product-500 font-normal">可以輸入多個 cloumn，需透過 “,” 做分隔</p>
    </p>
    <TextInput
      class="w-3/5"
      :placeholder="columnsPlaceholder"
      :isEnabled="isColumnsEnabled"
      :defVal="columns"
      :isError="errors.columns?.isError"
      :errorMessage="errors.columns?.errorRes"
      @changed="setDisallowColumns"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-full mb-1">
      <span class="text-red-600 mr-1 inline-block mb-1">(必填)</span>Values
      <p class="text-product-500 font-normal">可以輸入多個值，需透過 “,” 做分隔</p>
    </p>
    <TextInput
      class="w-3/5"
      :placeholder="valuesPlaceholder"
      :isEnabled="isValuesEnabled"
      :defVal="values"
      :isError="errors.values?.isError"
      :errorMessage="errors.values?.errorRes"
      @changed="setDisallowValues"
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

const setDisallowColumns = (val: string) => {
  setColumns(val)
  setValues(values.value)
}

const setDisallowValues = (val: string) => {
  setValues(val)
  setColumns(columns.value)
}

const columnsPlaceholder = ref<string>("column1, column2, column3")
const valuesPlaceholder = ref<string>("value1, value2, value3")

const isColumnsEnabled = ref<boolean>(true)
const isValuesEnabled = ref<boolean>(true)

</script>
