<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Query Executor 設定</p>
    <p class="text-sm font-normal text-product-500">用來建立新的 key column，並指定特定欄位做 hash(SHA-1) 後，填入新的 column</p>
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Source View Name
    </p>
    <TextInput
      :placeholder="sourceViewNamePlaceholder"
      :isEnabled="isSourceViewNameEnabled"
      :defVal="mole.transformView.queryExecutor.sourceViewName"
      :isError="mole.transformView.queryExecutor.errors.sourceViewName.isError"
      :errorMessage="mole.transformView.queryExecutor.errors.sourceViewName.errorRes"
      @changed="mole.setQueryExecutorSourceViewName"
    />
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>TempViews
    </p>
    <TextInput
      :placeholder="tempViewsPlaceholder"
      :isEnabled="isTempViewsEnabled"
      :defVal="mole.transformView.queryExecutor.tempViews"
      :isError="mole.transformView.queryExecutor.errors.tempViews.isError"
      :errorMessage="mole.transformView.queryExecutor.errors.tempViews.errorRes"
      @changed="mole.setQueryExecutorTempViews"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Query
    </p>
    <Textarea
      :placeholder="queryPlaceholder"
      :isEnabled="isQueryEnabled"
      :defVal="mole.transformView.queryExecutor.query"
      :isError="mole.transformView.queryExecutor.errors.query.isError"
      :errorMessage="mole.transformView.queryExecutor.errors.query.errorRes"
      @changed="mole.setQueryExecutorQuery"
    />
  </div>
</div>

</template>

<script setup lang="ts">
import { ref } from 'vue'
import { TextInput, Textarea } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mole = useMoleStore()

const sourceViewNamePlaceholder = ref<string>("")
const tempViewsPlaceholder = ref<string>("")
const queryPlaceholder = ref<string>("")

const isSourceViewNameEnabled = ref<boolean>(true)
const isTempViewsEnabled = ref<boolean>(true)
const isQueryEnabled = ref<boolean>(true)

</script>
