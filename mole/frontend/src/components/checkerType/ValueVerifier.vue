<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Value Verifier 設定</p>
    <p class="text-sm font-normal text-product-500">數值欄位的條件比較</p>
  </div>

  <div class="flex flex-col items-start mb-4">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Column</p>
    <TextInput
      :placeholder="columnPlaceholder"
      :isEnabled="isColumnEnabled"
      :defVal="column"
      :isError="errors.column?.isError"
      :errorMessage="errors.column?.errorRes"
      @changed="setColumn"
    />
  </div>

  <div class="flex flex-col items-start mb-4">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Compare
    </p>
    <Dropdown
      :list="mole.checkerCommonCompareList"
      :selectedIndex="compareListActiveIndex"
      @changed="setCompare"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Number</p>
    <TextInput
      :placeholder="numberPlaceholder"
      :isEnabled="isNumberEnabled"
      :defVal="number"
      :isError="errors.number?.isError"
      :errorMessage="errors.number?.errorRes"
      @changed="setNumber"
    />
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { CheckerValueVerifier } from '../../store/mole'

const mole = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<CheckerValueVerifier>,
    required: true
  },
  actions: {
    type: Object,
    required: true
  }
})

const { column, number, errors, compareListActiveIndex } = toRefs(props.data)
const { setColumn, setCompare, setNumber } = props.actions

const columnPlaceholder = ref<string>("")
const numberPlaceholder = ref<string>("")

const isColumnEnabled = ref<boolean>(true)
const isNumberEnabled = ref<boolean>(true)

</script>
