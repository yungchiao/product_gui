<template>
<div>
  <div>
    <p class="text-lg font-medium text-product-900">S3 連線資訊</p>
    <p class="text-sm font-normal text-product-500">從 S3 存取檔案並將其轉換成 DataFrame，支援檔案格式： CSV/JSON/PARQUET</p>
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="h-[26rem] overflow-auto">
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Format
      </p>
      <Dropdown
        :list="mainStore.sinkSftpFormatList"
        :selectedIndex="mainStore.sourceView.s3.formatListActiveIndex"
        @changed="mainStore.setS3Format"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Path
      </p>
      <TextInput
        :defVal="mainStore.sourceView.s3.path"
        :isError="mainStore.sourceView.s3.errors.path?.isError"
        :errorMessage="mainStore.sourceView.s3.errors.path?.errorRes"
        @changed="mainStore.setS3Path"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Sep</p>
      <TextInput
        :defVal="mainStore.sourceView.s3.sep"
        @changed="mainStore.setS3Sep"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Header</p>
      <Switcher
        :defVal="mainStore.sourceView.s3.header"
        @changed="mainStore.setS3Header"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Infer Schema</p>
      <Switcher
        :defVal="mainStore.sourceView.s3.inferSchema"
        @changed="mainStore.setS3InferSchema"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  </div>
</div>
</template>

<script lang="ts" setup>
import { useMoleStore } from '../../store'
import { TextInput, Dropdown, Switcher } from '../../../../../common/frontend/src/components'

const mainStore = useMoleStore()

</script>
