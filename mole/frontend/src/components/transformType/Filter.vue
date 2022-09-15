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
      :placeholder="fieldNamePlaceholder"
      :isEnabled="isFieldNameEnabled"
      :defVal="mole.transformView.filter.fieldName"
      :isError="mole.transformView.filter.errors.fieldName.isError"
      :errorMessage="mole.transformView.filter.errors.fieldName.errorRes"
      @changed="mole.setFilterFieldName"
    />
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Operator
    </p>
    <Dropdown
      :list="mole.transformView.filter.operatorList"
      @changed="mole.setFilterOperator"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Value
    </p>
    <TextInput
      :placeholder="valuePlaceholder"
      :isEnabled="isValueEnabled"
      :defVal="mole.transformView.filter.value"
      :isError="mole.transformView.filter.errors.value.isError"
      :errorMessage="mole.transformView.filter.errors.value.errorRes"
      @changed="mole.setFilterValue"
    />
  </div>

</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mole = useMoleStore()

const fieldNamePlaceholder = ref<string>("")
const valuePlaceholder = ref<string>("")

const isFieldNameEnabled = ref<boolean>(true)
const isValueEnabled = ref<boolean>(true)

</script>
