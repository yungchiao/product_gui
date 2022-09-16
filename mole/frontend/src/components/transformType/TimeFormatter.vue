<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Time Formatter 設定</p>
    <p class="text-sm font-normal text-product-500">指定一個已存在的時間欄位 (yyyy-mm-dd or unix timestamp) 進行格式轉換，將其轉換成 unix timestamp (13 位數，然後包含 3 位 ms)，然後將輸出放置到新建立的欄位</p>
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Field
    </p>
    <TextInput
      :placeholder="fieldPlaceholder"
      :isEnabled="isFieldEnabled"
      :defVal="mole.transformView.timeFormatter.field"
      :isError="mole.transformView.timeFormatter.errors.field.isError"
      :errorMessage="mole.transformView.timeFormatter.errors.field.errorRes"
      @changed="mole.setTimeFormatterField"
    />
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Format
    </p>
    <TextInput
      :placeholder="formatPlaceholder"
      :isEnabled="isFormatEnabled"
      :defVal="mole.transformView.timeFormatter.format"
      :isError="mole.transformView.timeFormatter.errors.format.isError"
      :errorMessage="mole.transformView.timeFormatter.errors.format.errorRes"
      @changed="mole.setTimeFormatterFormat"
    />
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Output Name
    </p>
    <TextInput
      :placeholder="outputNamePlaceholder"
      :isEnabled="isOutputNameEnabled"
      :defVal="mole.transformView.timeFormatter.outputName"
      :isError="mole.transformView.timeFormatter.errors.outputName.isError"
      :errorMessage="mole.transformView.timeFormatter.errors.outputName.errorRes"
      @changed="mole.setTimeFormatterOutputName"
    />
  </div>
</div>

</template>

<script setup lang="ts">
import { ref } from 'vue'
import { TextInput } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mole = useMoleStore()

const fieldPlaceholder = ref<string>("")
const formatPlaceholder = ref<string>("")
const outputNamePlaceholder = ref<string>("")

const isFieldEnabled = ref<boolean>(true)
const isFormatEnabled = ref<boolean>(true)
const isOutputNameEnabled = ref<boolean>(true)

</script>
