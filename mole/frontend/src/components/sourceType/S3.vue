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
        :list="mole.sinkSftpFormatList"
        :selectedIndex="mole.sourceView.s3.formatListActiveIndex"
        @changed="mole.setS3Format"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Path
      </p>
      <TextInput
        :defVal="mole.sourceView.s3.path"
        :isError="mole.sourceView.s3.errors.path?.isError"
        :errorMessage="mole.sourceView.s3.errors.path?.errorRes"
        @changed="mole.setS3Path"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Sep</p>
      <TextInput
        :defVal="mole.sourceView.s3.sep"
        @changed="mole.setS3Sep"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Header</p>
      <Switcher
        :defVal="mole.sourceView.s3.header"
        @changed="mole.setS3Header"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Infer Schema</p>
      <Switcher
        :defVal="mole.sourceView.s3.inferSchema"
        @changed="mole.setS3InferSchema"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  </div>
</div>
</template>

<script lang="ts" setup>
import { useMoleStore } from '../../store'
import { TextInput, Dropdown, Switcher } from '../../../../../common/frontend/src/components'

const mole = useMoleStore()

</script>
