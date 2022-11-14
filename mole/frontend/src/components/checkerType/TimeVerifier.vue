<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Time Verifier 設定</p>
    <p class="text-sm font-normal text-product-500">時間欄位的條件比較</p>
  </div>

  <div class="flex">
    <div class="w-1/2">
      <div class="flex flex-col items-start mb-4">
        <p class="text-sm font-medium text-product-700 w-full mb-1">
          <span class="text-red-600 mr-1 inline-block mb-1">(必填)</span>Column
          <p class="text-product-500 font-normal">目標時間欄位的名稱</p>
        </p>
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
        <p class="text-sm font-medium text-product-700 w-full mb-1">
          <span class="text-red-600 mr-1 inline-block mb-1">(必填)</span>Compare
          <p class="text-product-500 font-normal">比較方式</p>
        </p>
        <Dropdown
          :list="mole.checkerCommonCompareList"
          :selectedIndex="compareListActiveIndex"
          @changed="setCompare"
        />
      </div>
    </div>
    <div class="w-1/2">
      <div class="flex flex-col items-start mb-4">
        <p class="text-sm font-medium text-product-700 w-full mb-1">
          <span class="text-red-600 mr-1 inline-block mb-1">(必填)</span>Time
          <p class="text-product-500 font-normal">要比較的目標時間，必須跟 Format 符合</p>
        </p>
        <TextInput
          class="w-full"
          :placeholder="timePlaceholder"
          :isEnabled="isTimeEnabled"
          :defVal="time"
          :isError="errors.time?.isError"
          :errorMessage="errors.time?.errorRes"
          @changed="setTime"
        />
      </div>

      <div class="flex flex-col items-start">
        <p class="text-sm font-medium text-product-700 w-full mb-1">
          <span class="text-red-600 mr-1 inline-block mb-1">(必填)</span>Format
          <p class="text-product-500 font-normal">輸入該欄位時間戳記的格式，例如: yyyy-MM-dd HH</p>
        </p>
        <TextInput
          class="w-full"
          :placeholder="formatPlaceholder"
          :isEnabled="isFormatEnabled"
          :defVal="format"
          :isError="errors.format?.isError"
          :errorMessage="errors.format?.errorRes"
          @changed="setFormat"
        />
      </div>
    </div>
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { CheckerTimeVerifier } from '../../store/mole'

const mole = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<CheckerTimeVerifier>,
    required: true
  },
  actions: {
    type: Object,
    required: true
  }
})

const { column, time, format, errors, compareListActiveIndex } = toRefs(props.data)
const { setColumn, setTime, setFormat, setCompare } = props.actions

const columnPlaceholder = ref<string>("columnName")
const timePlaceholder = ref<string>("2022-11-01")
const formatPlaceholder = ref<string>("yyyy-MM-dd")

const isColumnEnabled = ref<boolean>(true)
const isTimeEnabled = ref<boolean>(true)
const isFormatEnabled = ref<boolean>(true)

</script>
