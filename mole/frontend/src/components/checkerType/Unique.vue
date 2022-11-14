<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Unique 設定</p>
    <p class="text-sm font-normal text-product-500">資料唯一性的檢查。可用於確認資料是否有重複出現</p>
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Fields</p>
    <TextInput
      :placeholder="fieldsPlaceholder"
      :isEnabled="isFieldsEnabled"
      :defVal="fields"
      :isError="errors.fields?.isError"
      :errorMessage="errors.fields?.errorRes"
      @changed="setFields"
    />
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput } from '../../../../../common/frontend/src/components'
import type { CheckerUnique } from '../../store/mole'

const props = defineProps({
  data: {
    type: Object as PropType<CheckerUnique>,
    required: true
  },
  actions: {
    type: Object,
    required: true
  }
})

const { fields, errors } = toRefs(props.data)
const { setFields } = props.actions

const fieldsPlaceholder = ref<string>('"column1","column2"')
const isFieldsEnabled = ref<boolean>(true)

</script>
