<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Filter 設定</p>
    <p class="text-sm font-normal text-product-500">比較特定欄位的值，過濾出符合條件的 row data</p>
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Field Name
    </p>
    <TextInput
      class="w-3/5"
      :placeholder="fieldNamePlaceholder"
      :isEnabled="isFieldNameEnabled"
      :defVal="fieldName"
      :isError="errors.fieldName?.isError"
      :errorMessage="errors.fieldName?.errorRes"
      @changed="mole.setFilterFieldName"
    />
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Operator
    </p>
    <Dropdown
      v-if="hasNumber"
      :list="mole.transformOperatorList"
      :selectedIndex="operatorListActiveIndex"
      @changed="mole.setFilterOperator"
    />
    <Dropdown
      v-else
      :list="getFilterOperatorList"
      :selectedIndex="operatorListActiveIndex"
      @changed="mole.setFilterOperator"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Value
    </p>
    <TextInput
      class="w-3/5"
      :placeholder="valuePlaceholder"
      :isEnabled="isValueEnabled"
      :defVal="value"
      :isError="errors.value?.isError"
      :errorMessage="errors.value?.errorRes"
      @changed="mole.setFilterValue"
    />
  </div>

</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType, computed } from 'vue'
import { TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { TransformFilter } from '../../store/mole'

const mole = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<TransformFilter>,
    required: true
  }
})

const {
  fieldName,
  operatorListActiveIndex,
  value,
  errors
} = toRefs(props.data)

const getFilterOperatorList = computed(() => {
  return mole.transformOperatorList.filter(item => item.name === "!=" || item.name === "==" )
})

const hasNumber = computed(() => /^[0-9]+$/g.test(value.value))

const fieldNamePlaceholder = ref<string>("columnName")
const valuePlaceholder = ref<string>("int, float, string")

const isFieldNameEnabled = ref<boolean>(true)
const isValueEnabled = ref<boolean>(true)

</script>
