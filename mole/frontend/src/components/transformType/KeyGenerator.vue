<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Key Generator 設定</p>
    <p class="text-sm font-normal text-product-500">用來建立新的 key column，並指定特定欄位做 hash(SHA-1) 後，填入新的 column</p>
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Key Field
    </p>
    <TextInput
      :placeholder="keyFieldPlaceholder"
      :isEnabled="isKeyFieldEnabled"
      :defVal="mole.transformView.keyGenerator.keyField"
      :isError="mole.transformView.keyGenerator.errors.keyField.isError"
      :errorMessage="mole.transformView.keyGenerator.errors.keyField.errorRes"
      @changed="mole.setKeyGeneratorKeyField"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Key Name
    </p>
    <TextInput
      :placeholder="keyNamePlaceholder"
      :isEnabled="isKeyNameEnabled"
      :defVal="mole.transformView.keyGenerator.keyName"
      :isError="mole.transformView.keyGenerator.errors.keyName.isError"
      :errorMessage="mole.transformView.keyGenerator.errors.keyName.errorRes"
      @changed="mole.setKeyGeneratorKeyName"
    />
  </div>
</div>

</template>

<script setup lang="ts">
import { ref } from 'vue'
import { TextInput } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mole = useMoleStore()

const keyFieldPlaceholder = ref<string>("")
const keyNamePlaceholder = ref<string>("")

const isKeyFieldEnabled = ref<boolean>(true)
const isKeyNameEnabled = ref<boolean>(true)

</script>
