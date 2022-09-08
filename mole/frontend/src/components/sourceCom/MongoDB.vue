<template>
  <div>
    <div>
      <p class="text-lg font-medium text-product-900">連線資訊</p>
      <p class="text-sm font-normal text-product-500">Database connection details</p>
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-start">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600">(必填)</span>Path
      </p>
      <Textarea
        :config="pathConfig"
        :defVal="mole.sourceView.mongoDb.path"
        :isError="mole.sourceView.mongoDb.errors.path.isError"
        :errorMessage="mole.sourceView.mongoDb.errors.path.errorRes"
        @changed="mole.setMongoDbPath"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
  </div>
  </template>
  
  <script setup lang="ts">
  import { reactive } from 'vue'
  import { useMoleStore } from '../../store'
  import { Textarea } from '../../../../../common/frontend/src/components'
  
  const mole = useMoleStore()
  
  const pathConfig = reactive({
    errorText: { typeError: "" },
    placeholder: "",
    isRequired: false
  })
  
  </script>