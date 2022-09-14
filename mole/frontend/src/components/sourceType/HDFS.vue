<template>
<div>
  <div>
    <p class="text-lg font-medium text-product-900">HDFS 連線資訊</p>
    <p class="text-sm font-normal text-product-500">從 HDFS 存取檔案並將其轉換乘 DataFrame，支援檔案格式： CSV/JSON/PARQUET/ORC/TEXT</p>
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">
      <span class="text-red-600">(必填)</span>Format
    </p>
    <Dropdown
      :list="mole.sourceView.hdfs.formatList"
      @changed="mole.setHdfsFormat"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">
      <span class="text-red-600">(必填)</span>Path
    </p>
    <TextInput
      :config="pathConfig"
      :defVal="mole.sourceView.hdfs.path"
      :isError="mole.sourceView.hdfs.errors.path.isError"
      :errorMessage="mole.sourceView.hdfs.errors.path.errorRes"
      @changed="mole.setHdfsPath"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">Sep</p>
    <TextInput
      :config="sepConfig"
      :defVal="mole.sourceView.hdfs.sep"
      :isError="mole.sourceView.hdfs.errors.sep.isError"
      :errorMessage="mole.sourceView.hdfs.errors.sep.errorRes"
      @changed="mole.setHdfsSep"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">Schema</p>
    <Textarea
      :config="schemaConfig"
      :defVal="mole.sourceView.hdfs.schema"
      :isError="mole.sourceView.hdfs.errors.schema.isError"
      :errorMessage="mole.sourceView.hdfs.errors.schema.errorRes"
      @changed="mole.setHdfsSchema"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">Header</p>
    <Switcher
      :config="headerConfig"
      :defVal="mole.sourceView.hdfs.header"
      @changed="mole.setHdfsHeader"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">Infer Schema</p>
    <Switcher
      :config="inferSchemaConfig"
      :defVal="mole.sourceView.hdfs.inferSchema"
      @changed="mole.setHdfsInferSchema"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">Mode</p>
    <Dropdown
      :list="mole.sourceView.hdfs.modeList"
      @changed="mole.setHdfsMode"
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
