<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Complex Convert 設定</p>
    <p class="text-sm font-normal text-product-500">整合原資料表中的 column 變成 Hive 的 complex 型態</p>
  </div>

  <div class="flex flex-col items-start mb-4">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Field Name
    </p>
    <TextInput
      :placeholder="fieldNamePlaceholder"
      :isEnabled="isFieldNameEnabled"
      :defVal="mole.transformView.complexConvert.fieldName"
      :isError="mole.transformView.complexConvert.errors.fieldName.isError"
      :errorMessage="mole.transformView.complexConvert.errors.fieldName.errorRes"
      @changed="mole.setComplexConvertFieldName"
    />
  </div>

  <div class="flex flex-col items-start mb-4">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Field Type
    </p>
    <TextInput
      :placeholder="fieldTypePlaceholder"
      :isEnabled="isFieldTypeEnabled"
      :defVal="mole.transformView.complexConvert.fieldType"
      :isError="mole.transformView.complexConvert.errors.fieldType.isError"
      :errorMessage="mole.transformView.complexConvert.errors.fieldType.errorRes"
      @changed="mole.setComplexConvertFieldType"
    />
  </div>

  <div class="flex flex-col items-start mb-4">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Source Cols
    </p>
    <TextInput
      :placeholder="sourceColsPlaceholder"
      :isEnabled="isSourceColsEnabled"
      :defVal="mole.transformView.complexConvert.sourceCols"
      :isError="mole.transformView.complexConvert.errors.sourceCols.isError"
      :errorMessage="mole.transformView.complexConvert.errors.sourceCols.errorRes"
      @changed="mole.setComplexConvertSourceCols"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Drop Source</p>
    <Switcher
      :defVal="mole.transformView.complexConvert.dropSource"
      :isEnabled="isDropSourceEnabled"
      @changed="mole.setComplexConvertDropSource"
    />
  </div>

</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { TextInput, Switcher } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mole = useMoleStore()

const fieldNamePlaceholder = ref<string>("")
const fieldTypePlaceholder = ref<string>("")
const sourceColsPlaceholder = ref<string>("")

const isFieldNameEnabled = ref<boolean>(true)
const isFieldTypeEnabled = ref<boolean>(true)
const isSourceColsEnabled = ref<boolean>(true)
const isDropSourceEnabled = ref<boolean>(true)

</script>
