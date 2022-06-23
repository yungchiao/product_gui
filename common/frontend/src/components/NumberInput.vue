<template>
<div :class="numberInputClassList">
  <input
    type="number"
    v-model="numberInput"
    @change="updateNumberResult"
    @keyup.enter="checkCurResult"
    :min="min"
    :max="max"
    :step="step"
  >
  <div class="customNumberArrows">
    <div :class="['plus', { 'active': isPlus }]"></div>
    <div :class="['minus', { 'active': isMinus }]"></div>
  </div>
</div>
<div v-if="isError" class="errorHint">{{ errorContent }}</div>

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
  errorContent: string
}

const emits = defineEmits(["changed"])
const props = defineProps({
  config: {
    type: Object as PropType<NumberInputRangeInfo>,
    required: true
  },
  isDisabled: {
    type: Boolean,
    default: false
  },
  isError: {
    type: Boolean,
    default: false
  }
})

const numberInput = ref<number>(0)
const { min, max, step, errorContent } = toRefs(props.config)
const { isDisabled, isError } = toRefs(props)
const isPlus = ref<boolean>(false)
const isMinus = ref<boolean>(false)

watch(numberInput, (curVal: number, preVal: number) => {
  if (curVal > preVal) {
    isPlus.value = true
    isMinus.value = false
  }

  if (curVal < preVal) {
    isMinus.value = true
    isPlus.value = false
  }
})

const getSliceRange = () => {
  const minToStringLen = String(min.value).length
  const maxToStringLen = String(max.value).length
  const getMaxValue = Math.max(minToStringLen, maxToStringLen)
  
  return getMaxValue + 1
}

const updateNumberResult = () => {
  const formatResult = Number(String(numberInput.value).slice(0, getSliceRange()))
  numberInput.value = formatResult
  emits('changed', formatResult)
}

const checkCurResult = () => {
  if (numberInput.value > max.value) {
    numberInput.value = max.value
  }

  if (numberInput.value < min.value) {
    numberInput.value = min.value
  }

  emits('changed', numberInput.value)
}

const numberInputClassList = computed(() => {
  return [
    'numberInputWrapper',
    { 'disabled': isDisabled.value },
    { 'error': isError.value }]
})

</script>

<style scoped>
.numberInputWrapper {
  max-width: 60px;
  @apply
    border border-solid border-grey-500
    w-full relative p-1 text-lg h-7
    box-border rounded flex justify-center
    items-center text-black mb-1;
}

.numberInputWrapper.disabled {
  color: #656565;
  @apply bg-enabled pointer-events-none border-grey-400;
}

.numberInputWrapper.error {
  @apply
    border-alert text-black
    bg-transparent pointer-events-auto;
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

.numberInputWrapper.error .plus {
  @apply
    border-t-transparent border-r-transparent
    border-b-grey-500 border-l-transparent;
}

.numberInputWrapper.error .minus {
  @apply
    border-t-grey-500 border-r-transparent
    border-b-transparent border-l-transparent;
}

input {
  @apply
    w-full h-full border-0 bg-transparent
    outline-0 relative z-20;
}

input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
  @apply opacity-0;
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
  @apply text-alert text-xs font-normal;
}

</style>
