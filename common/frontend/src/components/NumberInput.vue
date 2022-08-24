<template>
<div class="numberInputWrapper">
  <div class="numberInputInner" :class="numberInputClassList">
    <input
      type="number"
      v-model="numberInput"
      :min="min"
      :max="max"
      :step="step"
      @focus="isFocus = true"
      @blur="isFocus = false"
      @input="emitResult"
    >
    <div class="customNumberArrows">
      <div :class="['plus', { 'active': isPlus }]"></div>
      <div :class="['minus', { 'active': isMinus }]"></div>
    </div>
  </div>
  <div class="errorHint" v-if="isError">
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

const numberInput = ref<number | string>(0)
const { min, max, step, isRequired } = toRefs(props.config)
const { isDisabled, defVal } = toRefs(props)

const bindDefVal = () => numberInput.value = defVal.value
bindDefVal()

const isPlus = ref<boolean>(false)
const isMinus = ref<boolean>(false)
const isEmptyError = ref<boolean>(false)
const isRangeError = ref<boolean>(false)
const isFocus = ref<boolean>(false)

const verifyIsEmpty = () => {
  isEmptyError.value = isRequired.value && (numberInput.value === "")
}

const verifyInRange = () => {
  if (numberInput.value !== "") {
    isRangeError.value = (numberInput.value > max.value) || (numberInput.value < min.value)
  } else isRangeError.value = false
}

const isError = computed(() => isEmptyError.value || isRangeError.value)

const numberInputClassList = computed(() => {
  return [
    { 'focus': isFocus.value && !isError.value },
    { 'error': isError.value },
    { 'disabled': isDisabled.value }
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

const emitResult = () => {
  verifyIsEmpty()
  verifyInRange()
  emits("changed", numberInput.value)
  emits("isError", isError.value)
}

</script>

<style scoped>
input {
  @apply
    w-full h-full border-0 bg-transparent
    outline-0 relative z-20;
}

input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
  @apply opacity-0;
}

.numberInputWrapper.disabled {
  color: #656565;
  @apply bg-enabled pointer-events-none border-grey-400;
}

.numberInputWrapper.disabled .plus {
  @apply
    border-t-transparent border-r-transparent
    border-b-grey-400 border-l-transparent;
}

.numberInputWrapper.disabled .minus {
  @apply
    border-t-grey-400 border-r-transparent
    border-b-transparent border-l-transparent;
}

.numberInputInner {
  max-width: 62px;
  @apply
    border border-solid border-grey-500
    w-full relative p-1 text-lg h-7
    box-border rounded flex justify-center
    items-center text-black;
}

.numberInputInner.error {
  @apply border-alert;
}

.numberInputInner.focus {
  @apply border-primary;
}

.customNumberArrows {
  @apply absolute z-10 right-1;
}

.plus, .minus {
  @apply w-0 h-0 border-solid	my-0.5 mx-0;
}

.plus {
  @apply
    border-t-0 border-r-4 border-b-8 border-l-4
    border-t-transparent border-r-transparent
    border-b-grey-500 border-l-transparent;
}

.minus {
  @apply
    border-t-8 border-r-4 border-b-0 border-l-4
    border-t-grey-500 border-r-transparent
    border-b-transparent border-l-transparent;
}

.plus.active {
  @apply
    border-t-transparent border-r-transparent
    border-b-primary border-l-transparent;
}

.minus.active {
  @apply
    border-t-primary border-r-transparent
    border-b-transparent border-l-transparent;
}

.errorHint {
  @apply text-alert text-xs mt-0.5;
}
</style>
