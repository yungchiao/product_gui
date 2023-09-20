<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Time Formatter 設定</p>
    <p class="text-sm font-normal text-product-500">指定一個已存在的時間欄位 (yyyy-mm-dd or unix timestamp) 進行格式轉換，將其轉換成 unix<br /> timestamp (13 位數，然後包含 3 位 ms)，然後將輸出放置到新建立的欄位</p>
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-full mb-1">
      <span class="text-red-600 inline-block mb-1 mr-1">(必填)</span>Field
      <p class="text-product-500 font-normal">指定須轉換的時間格式欄位名稱</p>
    </p>
    <TextInput
      class="w-3/5"
      :placeholder="fieldPlaceholder"
      :isEnabled="isFieldEnabled"
      :defVal="field"
      :isError="errors.field?.isError"
      :errorMessage="errors.field?.errorRes"
      @changed="mainStore.setTimeFormatterField"
    />
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-full mb-1">
      <span class="text-red-600 inline-block mb-1 mr-1">(必填)</span>Format
      <p class="text-product-500 font-normal">填入已知的時間格式，可用 yyyy-MM-dd 類似的規格，或是填入 “unix_timestamp” 代表 Unix 時間</p>
    </p>
    <TextInput
      class="w-3/5"
      :placeholder="formatPlaceholder"
      :isEnabled="isFormatEnabled"
      :defVal="format"
      :isError="errors.format?.isError"
      :errorMessage="errors.format?.errorRes"
      @changed="mainStore.setTimeFormatterFormat"
    />
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-full mb-1">
      <span class="text-red-600 inline-block mb-1 mr-1">(必填)</span>Output Name
      <p class="text-product-500 font-normal">指定新的欄位去存放轉換的結果</p>
    </p>
    <TextInput
      class="w-3/5"
      :placeholder="outputNamePlaceholder"
      :isEnabled="isOutputNameEnabled"
      :defVal="outputName"
      :isError="errors.outputName?.isError"
      :errorMessage="errors.outputName?.errorRes"
      @changed="mainStore.setTimeFormatterOutputName"
    />
  </div>
</div>

</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { TransformTimeFormatter } from '../../store/mole'

const mainStore = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<TransformTimeFormatter>,
    required: true
  }
})

const { field, format, outputName, errors } = toRefs(props.data)

const fieldPlaceholder = ref<string>("column name")
const formatPlaceholder = ref<string>("yyyy-MM-dd, yyyy-MM-dd HH:mm:ss, unix_timestamp")
const outputNamePlaceholder = ref<string>("new column name")

const isFieldEnabled = ref<boolean>(true)
const isFormatEnabled = ref<boolean>(true)
const isOutputNameEnabled = ref<boolean>(true)

</script>
