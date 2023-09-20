<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Key Generator 設定</p>
    <p class="text-sm font-normal text-product-500">用來建立新的 key column，並指定特定欄位做 hash(SHA-1) 後，填入新的 column</p>
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Key Fields
    </p>
    <TextInput
      :placeholder="keyFieldsPlaceholder"
      :isEnabled="isKeyFieldsEnabled"
      :defVal="keyFields"
      :isError="errors.keyFields?.isError"
      :errorMessage="errors.keyFields?.errorRes"
      @changed="mainStore.setKeyGeneratorKeyFields"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Key Name
    </p>
    <TextInput
      :placeholder="keyNamePlaceholder"
      :isEnabled="isKeyNameEnabled"
      :defVal="keyName"
      :isError="errors.keyName?.isError"
      :errorMessage="errors.keyName?.errorRes"
      @changed="mainStore.setKeyGeneratorKeyName"
    />
  </div>
</div>

</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { TransformKeyGenerator } from '../../store/mole'

const mainStore = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<TransformKeyGenerator>,
    required: true
  }
})

const { keyFields, keyName, errors } = toRefs(props.data)

const keyFieldsPlaceholder = ref<string>("")
const keyNamePlaceholder = ref<string>("")

const isKeyFieldsEnabled = ref<boolean>(true)
const isKeyNameEnabled = ref<boolean>(true)

</script>
