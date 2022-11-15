<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">IO Count 設定</p>
    <p class="text-sm font-normal text-product-500">確認輸入的資料筆數是否符合規定</p>
  </div>

  <div class="flex flex-col items-start mb-4">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Number</p>
    <TextInput
      :placeholder="valuePlaceholder"
      :isEnabled="isValueEnabled"
      :defVal="number"
      :isError="errors.number?.isError"
      :errorMessage="errors.number?.errorRes"
      @changed="setNumber"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Compare
    </p>
    <Dropdown
      :list="mole.checkerIoCountCompareList"
      :selectedIndex="compareListActiveIndex"
      @changed="setCompare"
    />
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { CheckerIOCount } from '../../store/mole'

const mole = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<CheckerIOCount>,
    required: true
  },
  actions: {
    type: Object,
    required: true
  }
})

const { number, errors, compareListActiveIndex } = toRefs(props.data)
const { setNumber, setCompare } = props.actions

const valuePlaceholder = ref<string>("")
const isValueEnabled = ref<boolean>(true)

</script>
