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
    <Dropdown
      :list="mole.sourceView.HDFS.formatList"
      @changed="mole.setHDFSFormat"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-gray-700 w-1/3">
      <span class="text-red-600">(必填)</span>Path
    </p>
    <TextInput
      :config="pathConfig"
      :defVal="mole.sourceView.HDFS.path"
      :isError="mole.sourceView.HDFS.errors.path.isError"
      :errorMessage="mole.sourceView.HDFS.errors.path.errorRes"
      @changed="mole.setHDFSPath"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-gray-700 w-1/3">Sep</p>
    <TextInput
      :config="sepConfig"
      :defVal="mole.sourceView.HDFS.sep"
      :isError="mole.sourceView.HDFS.errors.sep.isError"
      :errorMessage="mole.sourceView.HDFS.errors.sep.errorRes"
      @changed="mole.setHDFSSep"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-gray-700 w-1/3">Schema</p>
    <Textarea
      :config="schemaConfig"
      :defVal="mole.sourceView.HDFS.schema"
      :isError="mole.sourceView.HDFS.errors.schema.isError"
      :errorMessage="mole.sourceView.HDFS.errors.schema.errorRes"
      @changed="mole.setHDFSSchema"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-gray-700 w-1/3">Header</p>
    <Switcher
      :config="headerConfig"
      :defVal="mole.sourceView.HDFS.header"
      @changed="mole.setHDFSHeader"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-gray-700 w-1/3">Infer Schema</p>
    <Switcher
      :config="inferSchemaConfig"
      :defVal="mole.sourceView.HDFS.inferSchema"
      @changed="mole.setHDFSInferSchema"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-gray-700 w-1/3">Mode</p>
    <Dropdown
      :list="mole.sourceView.HDFS.modeList"
      @changed="mole.setHDFSMode"
    />
  </div>
</div>

</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import {
  Dropdown,
  TextInput,
  Textarea,
  Switcher
} from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mole = useMoleStore()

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

const pathDisabled = ref<boolean>(false)
const sepDisabled = ref<boolean>(false)
const schemaDisabled = ref<boolean>(false)
const headerDisabled = ref<boolean>(false)
const inferSchemaDisabled = ref<boolean>(false)

</script>
