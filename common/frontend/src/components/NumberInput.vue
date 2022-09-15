<template>
<div class="numberInputWrapper">
  <div
    class="
      border border-solid shadow-sm
      w-[4.25rem] relative p-1 text-lg h-7
      box-border rounded flex justify-between
      items-center text-black"
    :class="[
      [isFocus && !isError ? `border-primary` : `border-gray-300`],
      [isError ? `border-alert` : `border-gray-300`],
      [isEnabled ? `border-gray-300` :`bg-enabled text-grey-700 pointer-events-none border-grey-400`]
    ]"
  >
    <input
      class="
        h-full w-full border-0 bg-transparent
        outline-none relative z-20 text-gray-500
        text-base leading-4 focus:outline-none"
      type="number"
      :value="defVal"
      :min="min"
      :max="max"
      :step="step"
      @focus="isFocus = true"
      @blur="isFocus = false"
      @input="emitResult"
    >
    <div class="absolute right-1">
      <div
        class="
          w-0 h-0 border-solid my-0.5 mx-0 border-t-0
          border-r-[0.5rem] border-b-8 border-l-[0.5rem]"
        :class="[
          [
            isPlus
              ? `border-t-transparent border-r-transparent border-b-primary border-l-transparent`
              : `border-t-transparent border-r-transparent border-b-gray-500 border-l-transparent`
          ],
          [
            isEnabled
              ? ''
              : `border-t-transparent border-r-transparent border-b-grey-400 border-l-transparent`
          ]
        ]"
      ></div>

      <div
        class="
          w-0 h-0 border-solid my-0.5 mx-0 border-t-8
          border-r-[0.5rem] border-b-0 border-l-[0.5rem]"
        :class="[
          [
            isMinus
              ? `border-t-primary border-r-transparent border-b-transparent border-l-transparent`
              : `border-t-gray-500 border-r-transparent border-b-transparent border-l-transparent`
          ],
          [
            isEnabled
              ? ''
              : `border-t-grey-400 border-r-transparent border-b-transparent border-l-transparent`
          ]
        ]"
        ></div>
    </div>
  </div>
  <div class="text-alert text-xs mt-0.5" v-if="isError">
    <p>{{ errorMessage }}</p>
  </div>
</div>

</template>

<script lang="ts" setup>
import {
  ref,
  toRefs,
  watch
} from 'vue'

const emits = defineEmits(["changed"])
const props = defineProps({
  min: {
    type: Number,
    required: true
  },
  max: {
    type: Number,
    required: true
  },
  step: {
    type: Number,
    required: true
  },
  defVal: {
    type: [Number, String],
    default: 0 || ""
  },
  isEnabled: {
    type: Boolean,
    default: true
  },
  isError: {
    type: Boolean,
    default: false
  },
  errorMessage:{
    type: String,
    default: ""
  }
})

const { isEnabled, defVal, isError, errorMessage, min, max, step } = toRefs(props)
const numberInput = defVal || ref<number | string>(0)

const isPlus = ref<boolean>(false)
const isMinus = ref<boolean>(false)
const isFocus = ref<boolean>(false)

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
  const v = (e.target as HTMLInputElement).value;
  emits("changed", v)
}

</script>

<style scoped>
input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
  @apply opacity-0;
}

</style>
