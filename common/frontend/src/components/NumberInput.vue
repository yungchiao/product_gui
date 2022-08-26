<template>
<!-- FIX ME: 動態切換外框警示顏色沒有生效 -->
<div class="numberInputWrapper" :class="numberInputWrapperClassList">
  <div
    class="
      border border-solid border-gray-300
      w-16 relative p-1 text-lg h-7 shadow-sm
      box-border rounded flex justify-between
      items-center text-black"
    :class="numberInputInnerClassList"
  >
    <input
      class="
        h-full border-0 bg-transparent
        outline-0 relative z-20 text-gray-500"
      type="number"
      :value="defVal"
      :min="min"
      :max="max"
      :step="step"
      @focus="isFocus = true"
      @blur="isFocus = false"
      @input="emitResult"
    >
    <div class="absolute z-10 right-1">
      <div
        class="
          w-0 h-0 border-solid	my-0.5 mx-0 border-t-0
          border-r-4 border-b-8 border-l-4
          border-t-transparent border-r-transparent
          border-b-gray-500 border-l-transparent"
        :class="numberInputPlusClassList"></div>
      <!-- FIX ME: 動態切換Minus箭頭顏色沒有生效 -->
      <div
        class="
          w-0 h-0 border-solid	my-0.5 mx-0 border-t-8
          border-r-4 border-b-0 border-l-4
          border-t-gray-500 border-r-transparent
          border-b-transparent border-l-transparent"
        :class="numberInputMinusClassList"></div>
    </div>
  </div>
  <div class="text-alert text-xs mt-0.5" v-if="isError">
    <p v-if="isEmptyError">欄位不得為空</p>
    <p v-if="isRangeError">請輸入指定區間數字({{ min }}~{{ max }})</p>
  </div>
</div>

</template>

<script lang="ts" setup>
import {
  ref,
  toRefs,
  watch,
  computed,
  PropType
} from 'vue'

interface NumberInputRangeInfo {
  min: number,
  max: number,
  step: number,
  isRequired: boolean
}

const emits = defineEmits(["changed", "isError"])
const props = defineProps({
  config: {
    type: Object as PropType<NumberInputRangeInfo>,
    required: true
  },
  defVal: {
    type: [Number, String],
    default: 0 || ""
  },
  isDisabled: {
    type: Boolean,
    default: false
  },
})

const { min, max, step, isRequired } = toRefs(props.config)
const { isDisabled, defVal } = toRefs(props)
const numberInput = defVal || ref<number | string>(0)

const isPlus = ref<boolean>(false)
const isMinus = ref<boolean>(false)
const isEmptyError = ref<boolean>(false)
const isRangeError = ref<boolean>(false)
const isFocus = ref<boolean>(false)

const verifyIsEmpty = () => {
  isEmptyError.value = isRequired.value && (defVal.value === "")
}

const verifyInRange = () => {
  if (defVal.value !== "") {
    isRangeError.value = (defVal.value > max.value) || (defVal.value < min.value)
  } else isRangeError.value = false
}

const isError = computed(() => isEmptyError.value || isRangeError.value)

const numberInputInnerClassList = computed(() => {
  return [
    { 'border-primary': isFocus.value && !isError.value },
    { 'border-alert': isError.value },
    { 'disabled': isDisabled.value }
  ]
})

const numberInputWrapperClassList = computed(() => {
  return { 'bg-enabled text-grey-700 pointer-events-none border-grey-400': isDisabled.value }
})

const numberInputPlusClassList = computed(() => {
  return [
    { 'border-t-transparent border-r-transparent border-b-primary border-l-transparent': isPlus.value },
    { 'border-t-transparent border-r-transparent border-b-grey-400 border-l-transparent': isDisabled.value }
  ]
})

const numberInputMinusClassList = computed(() => {
  return [
    { 'border-t-primary border-r-transparent border-b-transparent border-l-transparent': isMinus.value },
    { 'border-t-grey-400 border-r-transparent border-b-transparent border-l-transparent': isDisabled.value }
  ]
})

watch(numberInput, (curVal: number | string, preVal: number | string) => {
  if (curVal === "" || preVal === "") {
    curVal = Number(curVal)
    preVal = Number(preVal)
  }

  if (curVal > preVal) {
    isPlus.value = true
    isMinus.value = false
  }

  if (curVal < preVal) {
    isMinus.value = true
    isPlus.value = false
  }

  if (curVal === 0 || curVal === "") {
    isMinus.value = false
    isPlus.value = false
  }
})

const emitResult = (e:Event) => {
  verifyIsEmpty()
  verifyInRange()

  const v = (e.target as HTMLInputElement).value;
  emits("changed", v)
  emits("isError", isError.value)
}

</script>

<style scoped>
input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
  @apply opacity-0;
}

</style>
