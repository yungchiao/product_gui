<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Trimer 設定</p>
    <p class="text-sm font-normal text-product-500">修剪字串欄位，清除頭部或尾部的空格</p>
  </div>

  <div class="flex flex-col items-start mb-7">
    <p class="text-sm font-medium text-product-700 w-full mb-1">
      <span class="text-red-600 mr-1 inline-block mb-1">(必填)</span>Field(s)
      <p class="text-product-500 font-normal">指定需要修剪的欄位名稱： 可以用 “*” 表示所有字串欄位，或者，<br />
        指定單一或多個特定欄位名稱，輸入多個 cloumn 需透過 “,” 做分隔</p>
    </p>
    <TextInput
      :placeholder="trimerFieldPlaceholder"
      :isEnabled="isTrimerFieldEnabled"
      :defVal="field"
      :isError="errors.field?.isError"
      :errorMessage="errors.field?.errorRes"
      @changed="mainStore.setTrimerField"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Operator
    </p>
    <Dropdown
      :list="mainStore.stringCutTypeList"
      :selectedIndex="operatorListActiveIndex"
      @changed="mainStore.setTrimerOperator"
    />
  </div>

</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { TransformTrimer } from '../../store/mole'

const mainStore = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<TransformTrimer>,
    required: true
  }
})

const {
  field,
  operatorListActiveIndex,
  errors
} = toRefs(props.data)

const trimerFieldPlaceholder = ref<string>("column1, column2")
const isTrimerFieldEnabled = ref<boolean>(true)

</script>
