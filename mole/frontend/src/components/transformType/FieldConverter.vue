<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Field Converter 設定</p>
    <p class="text-sm font-normal text-product-500">用來重新命名 column(s) 的名稱</p>
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>From
    </p>
    <TextInput
      :placeholder="fromPlaceholder"
      :isEnabled="isFromEnabled"
      :defVal="from"
      :isError="errors.from?.isError"
      :errorMessage="errors.from?.errorRes"
      @changed="mole.setFieldConverterFrom"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>To
    </p>
    <TextInput
      :placeholder="toPlaceholder"
      :isEnabled="isToEnabled"
      :defVal="to"
      :isError="errors.to?.isError"
      :errorMessage="errors.to?.errorRes"
      @changed="mole.setFieldConverterTo"
    />
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { TransformFieldConverter } from '../../store/mole'

const mole = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<TransformFieldConverter>,
    required: true
  }
})

const { from, to, errors } = toRefs(props.data)

const fromPlaceholder = ref<string>("")
const toPlaceholder = ref<string>("")

const isFromEnabled = ref<boolean>(true)
const isToEnabled = ref<boolean>(true)

</script>
