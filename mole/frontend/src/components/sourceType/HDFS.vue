<template>
<div>
  <div>
    <p class="text-lg font-medium text-product-900">HDFS 連線資訊</p>
    <p class="text-sm font-normal text-product-500">從 HDFS 存取檔案並將其轉換成 DataFrame，支援檔案格式： CSV/JSON/PARQUET/ORC/TEXT</p>
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="h-[26rem] overflow-auto">
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Format
      </p>
      <Dropdown
        :list="mainStore.formatList"
        :selectedIndex="mainStore.sourceView.hdfs.formatListActiveIndex"
        @changed="mainStore.setHdfsFormat"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Path
      </p>
      <TextInput
        :placeholder="pathPlaceholder"
        :isEnabled="isPathEnabled"
        :defVal="mainStore.sourceView.hdfs.path"
        :isError="mainStore.sourceView.hdfs.errors.path?.isError"
        :errorMessage="mainStore.sourceView.hdfs.errors.path?.errorRes"
        @changed="mainStore.setHdfsPath"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div :class="[mainStore.sourceView.hdfs.format === 'CSV' ? 'block' : 'hidden']">
      <div class="flex items-center">
        <p class="text-sm font-medium text-product-700 w-1/3">Sep</p>
        <TextInput
          :placeholder="sepPlaceholder"
          :isEnabled="isSepEnabled"
          :defVal="mainStore.sourceView.hdfs.sep"
          :isError="mainStore.sourceView.hdfs.errors.sep?.isError"
          :errorMessage="mainStore.sourceView.hdfs.errors.sep?.errorRes"
          @changed="mainStore.setHdfsSep"
        />
      </div>
      <div class="h-0.5 w-full my-5 bg-grey-200"></div>
    </div>

    <div class="flex items-start">
      <p class="text-sm font-medium text-product-700 w-1/3">Schema</p>
      <div class="w-2/3 flex flex-col pr-6">
        <Textarea
          :placeholder="schemaPlaceholder"
          :isEnabled="isSchemaEnabled"
          :defVal="mainStore.sourceView.hdfs.schema"
          :isError="mainStore.sourceView.hdfs.errors.schema?.isError"
          :errorMessage="mainStore.sourceView.hdfs.errors.schema?.errorRes"
          @changed="mainStore.setHdfsSchema"
        />
        <p class="text-xs font-bold text-product-500 w-full pt-2">請注意：僅能輸入 JSON 的格式</p>
      </div>

    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div :class="[mainStore.sourceView.hdfs.format === 'CSV' ? 'block' : 'hidden']">
      <div class="flex items-center">
        <p class="text-sm font-medium text-product-700 w-1/3">Header</p>
        <Switcher
          :errorMessage="headerErrorMessage"
          :isEnabled="isHeaderEnabled"
          :defVal="mainStore.sourceView.hdfs.header"
          @changed="mainStore.setHdfsHeader"
        />
      </div>
      <div class="h-0.5 w-full my-5 bg-grey-200"></div>
    </div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Infer Schema</p>
      <Switcher
        :placeholder="inferSchemaErrorMessage"
        :isEnabled="isInferSchemaEnabled"
        :defVal="mainStore.sourceView.hdfs.inferSchema"
        @changed="mainStore.setHdfsInferSchema"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div
      class="flex items-center"
      :class="[['CSV', 'JSON'].includes(mainStore.sourceView.hdfs.format) ? 'block' : 'hidden']"
    >
      <p class="text-sm font-medium text-product-700 w-1/3">Mode</p>
      <Dropdown
        :list="mainStore.modeList"
        :selectedIndex="mainStore.sourceView.hdfs.modeListActiveIndex"
        @changed="mainStore.setHdfsMode"
      />
    </div>
  </div>
</div>

</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  Dropdown,
  TextInput,
  Textarea,
  Switcher
} from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mainStore = useMoleStore()

const pathPlaceholder = ref<string>("")
const sepPlaceholder = ref<string>("")
const schemaPlaceholder = ref<string>('[{"field_name":"col1", "field_type":"Integer", "nullable":false}, {"field_name" : "col2", "field_type":"String", "nullable":false}, {"field_name" : "col3", "field_type":"String", "nullable":false}]')
const headerErrorMessage = ref<string>("")
const inferSchemaErrorMessage = ref<string>("")

const isPathEnabled = ref<boolean>(true)
const isSepEnabled = ref<boolean>(true)
const isSchemaEnabled = ref<boolean>(true)
const isHeaderEnabled = ref<boolean>(true)
const isInferSchemaEnabled = ref<boolean>(true)

</script>
