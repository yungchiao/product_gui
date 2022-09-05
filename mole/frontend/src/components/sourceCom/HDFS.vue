<template>
<div>
  <div>
    <p class="text-lg font-medium text-gray-900">HDFS 連線資訊</p>
    <p class="text-sm font-normal text-gray-500">從 HDFS 存取檔案並將其轉換乘 DataFrame，支援檔案格式： CSV/JSON/PARQUET/ORC/TEXT</p>
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-gray-700 w-1/3">
      <span class="text-red-600">(必填)</span>Format
    </p>
    <Dropdown :list="formatList" />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-gray-700 w-1/3">
      <span class="text-red-600">(必填)</span>Path
    </p>
    <TextInput :config="pathConfig" />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-gray-700 w-1/3">Sep</p>
    <TextInput :config="sepConfig" />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-gray-700 w-1/3">Schema</p>
    <Textarea :config="schemaConfig" />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-gray-700 w-1/3">Header</p>
    <Switcher :config="headerConfig" />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-gray-700 w-1/3">Infer Schema</p>
    <Switcher :config="inferSchemaConfig" />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-gray-700 w-1/3">Mode</p>
    <Dropdown :list="modeList" />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

</div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import {
  Dropdown,
  TextInput,
  Textarea,
  Switcher
} from '../../../../../common/frontend/src/components'

const formatList = reactive(
  [
    { name: "CSV" },
    { name: "JSON" },
    { name: "PARQUET" },
    { name: "ORC" },
    { name: "TEXT" }
  ]
)

const pathConfig = reactive({
  errorText: "",
  placeholder: "",
  isRequired: false
})

const sepConfig = reactive({
  errorText: "",
  placeholder: "",
  isRequired: false
})

const schemaConfig = reactive({
  errorText: { typeError: "" },
  placeholder: "",
  isRequired: false
})

const headerConfig = reactive({
  errorText: ""
})

const inferSchemaConfig = reactive({
  errorText: ""
})

const modeList = reactive(
  [
    { name: "PERMISSIVE" },
    { name: "DROPMALFORMED" },
    { name: "FAILFAST" }
  ]
)

</script>
