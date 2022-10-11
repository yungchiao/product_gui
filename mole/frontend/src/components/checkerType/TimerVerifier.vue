<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Time Verifier 設定</p>
    <p class="text-sm font-normal text-product-500">時間欄位的條件比較</p>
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
          :list="mole.checkerCommonCompareList"
          :selectedIndex="compareListActiveIndex"
          @changed="setCompare"
        />
      </div>
    </div>
    <div class="w-1/2">
      <div class="flex flex-col items-start mb-4">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Time</p>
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
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Format</p>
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
import type { CheckerTimerVerifier } from '../../store/mole'

const mole = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<CheckerTimerVerifier>,
    required: true
  },
  actions: {
    type: Object,
    required: true
  }
})

const { column, time, format, errors, compareListActiveIndex } = toRefs(props.data)
const { setColumn, setTime, setFormat, setCompare } = props.actions

const columnPlaceholder = ref<string>("")
const timePlaceholder = ref<string>("")
const formatPlaceholder = ref<string>("")

const isColumnEnabled = ref<boolean>(true)
const isTimeEnabled = ref<boolean>(true)
const isFormatEnabled = ref<boolean>(true)

</script>
