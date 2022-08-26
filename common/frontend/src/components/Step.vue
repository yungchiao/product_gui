<template>
<div class="inline-block" :class="getWrapperDirectStyle">
  <div
    class="
      stepGroup
      relative flex justify-center
      items-start flex-col after:content-['']
      before:content-[''] after:absolute before:absolute
      after:last-of-type:hidden"
    :class="getStepGroupClassList(idx)"
    v-for="(step, idx) in numSteps"
    :key="idx" :data-idx="`Step ${idx + 1}`"
  >
    <!-- FIX ME: 已完成進度進度線條偽元素after顏色沒有覆蓋 -->
    <div class="stepGroupInner flex justify-center items-center">
      <!-- FIX ME: 已完成進度進度border顏色沒有覆蓋 -->
      <!-- FIX ME: 當前進度border、text顏色沒有覆蓋 -->
      <div
        class="
          relative w-8 h-8 text-black
          text-center leading-8 box-border mr-2
          border border-solid border-grey-400
          rounded-full"
        :class="getStepStateClassList(idx)"
      >
        {{ isShowStepNum(idx, step) }}
      </div>
    <p class="m-0">{{ `Step ${step}` }}</p>
    </div>
    <!-- FIX ME: 方向變化line style沒有覆蓋 -->
    <div
      class="stepLine w-px h-4 my-0.5 mr-0 ml-4 bg-grey-400"
      :class="getLineDirectionStyle(idx)"
      v-if="idx < numSteps - 1">
    </div>
  </div>
</div>

</template>

<script lang="ts" setup>
import { toRefs, computed } from 'vue'

const props = defineProps({
  numSteps: {
    type: Number,
    default: 0
  },
  curStep: {
    type: Number,
    default: 0
  },
  direction: {
    type: String,
    default: "vertical"
  }
})

const { numSteps, curStep, direction } = toRefs(props)
const getStepGroupClassList = (idx: number) => {
  return [
    getGroupDirectionStyle,
    { 'border-primary': idx + 1 < curStep.value },
    { 'border-0': curStep.value === idx + 1 }
  ]
}

const getStepStateClassList = (idx: number) => {
  return [
    { 'border-primary bg-transparent after:content-[""] after:absolute after:top-1 after:left-2.5 after:w-2 after:h-3.5 after:border-solid after:border-primary after:border-t-0 after:border-r-2 after:border-b-2 after:border-l-0 rotate-45': idx + 1 < curStep.value },
    { 'bg-primary border-primary text-white': curStep.value === idx + 1 }
  ]
}

const getWrapperDirectStyle = computed(() => direction.value === 'horizontal' ? 'flex' : '')
const getGroupDirectionStyle = computed(() => direction.value === 'horizontal' ? 'flex-row' : '')
const getLineDirectionStyle = (idx: number) => {
  return [
    { 'bg-primary': idx + 1 < curStep.value },
    direction.value === 'horizontal' ? 'w-4 h-px top-1/2 relative my-0 mx-0.5 -translate-y-1/2' : ''
  ]
}

const isShowStepNum = (idx: any, step: number) => curStep.value > idx + 1 ? "" : step

</script>
