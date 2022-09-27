<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Trimer 設定</p>
    <p class="text-sm font-normal text-product-500">修剪字串欄位，清除頭部或尾部的空格</p>
  </div>

  <div class="flex flex-col items-start mb-7">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>字串欄位
    </p>
    <TextInput
      :placeholder="trimerPlaceholder"
      :isEnabled="isTrimerStrEnabled"
      :defVal="stringCol"
      :isError="errors.stringCol?.isError"
      :errorMessage="errors.stringCol?.errorRes"
      @changed="mole.setTrimerStringCol"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Operator
    </p>
    <Dropdown
      :list="mole.stringCutTypeList"
      :selectedIndex="stringCutTypeListActiveIndex"
      @changed="mole.setTrimmerStringCutType"
    />
  </div>

</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { TransformTrimmer } from '../../store/mole'

const mole = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<TransformTrimmer>,
    required: true
  }
})

const {
  stringCol,
  stringCutTypeListActiveIndex,
  errors
} = toRefs(props.data)

const trimerPlaceholder = ref<string>("")
const isTrimerStrEnabled = ref<boolean>(true)

</script>
