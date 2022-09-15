<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Drop 設定</p>
    <p class="text-sm font-normal text-product-500">用來移除 table 中特定的 column(s)</p>
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>欄位名稱
    </p>
    <TextInput
      :placeholder="dropNamePlaceholder"
      :isEnabled="isDropNameEnabled"
      :defVal="mole.transformView.drop.name"
      :isError="mole.transformView.drop.errors.name.isError"
      :errorMessage="mole.transformView.drop.errors.name.errorRes"
      @changed="mole.setDropName"
    />
  </div>
</div>

</template>

<script setup lang="ts">
import { ref } from 'vue'
import { TextInput } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mole = useMoleStore()

const dropNamePlaceholder = ref<string>("")
const isDropNameEnabled = ref<boolean>(true)

</script>
