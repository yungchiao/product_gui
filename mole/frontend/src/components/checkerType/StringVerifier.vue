<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">String Verifier 設定</p>
    <p class="text-sm font-normal text-product-500">比較欄位字串是否符合設定的條件</p>
  </div>

  <div class="flex">
    <div class="w-1/2">
      <div class="flex flex-col items-start mb-4">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Column</p>
        <TextInput
          class="w-full"
          :placeholder="columnPlaceholder"
          :isEnabled="isColumnEnabled"
          :defVal="column"
          :isError="errors.column?.isError"
          :errorMessage="errors.column?.errorRes"
          @changed="setColumn"
        />
      </div>

      <div class="flex flex-col items-start">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Compare
        </p>
        <Dropdown
          :list="mole.checkerStringVerifierCompareList"
          :selectedIndex="compareListActiveIndex"
          @changed="setCompare"
        />
      </div>
    </div>
    <div class="w-1/2">
      <div class="flex flex-col items-start mb-4">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>String</p>
        <TextInput
          class="w-full"
          :placeholder="stringPlaceholder"
          :isEnabled="isStringEnabled"
          :defVal="string"
          :isError="errors.string?.isError"
          :errorMessage="errors.string?.errorRes"
          @changed="setString"
        />
      </div>

      <div class="flex flex-col items-start">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1 whitespace-nowrap">
          <span class="text-red-600 mr-1">(必填)</span>Enable Regular Expression</p>
        <Switcher
          :defVal="enableRegularExpression"
          :isEnabled="isRegularExpressionEnabled"
          @changed="setEnableRegularExpression"
        />
      </div>
    </div>
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Dropdown, Switcher } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { CheckerStringVerifier } from '../../store/mole'

const mole = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<CheckerStringVerifier>,
    required: true
  },
  actions: {
    type: Object,
    required: true
  }
})

const { column, string, enableRegularExpression, errors,compareListActiveIndex } = toRefs(props.data)
const { setColumn, setCompare, setString, setEnableRegularExpression } = props.actions

const columnPlaceholder = ref<string>("")
const stringPlaceholder = ref<string>("")

const isColumnEnabled = ref<boolean>(true)
const isStringEnabled = ref<boolean>(true)
const isRegularExpressionEnabled = ref<boolean>(true)

</script>
