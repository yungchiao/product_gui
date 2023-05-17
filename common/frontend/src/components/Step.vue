<template>
<div :class="[direction === 'horizontal' ? 'flex' : 'inline-block']">
  <div
    class="
      relative justify-center
      items-start after:content-['']
      before:content-[''] after:absolute before:absolute
      after:last-of-type:hidden flex"
    :class="[
      [direction === 'horizontal' ? 'flex-row' : 'flex-col'],
      [idx + 1 < Number(curStep) ? 'border-primary' : ''],
      [Number(curStep) === idx + 1 ? 'border-0' : '']
    ]"
    v-for="(step, idx) in numSteps"
    :key="idx" :data-idx="`Step ${idx + 1}`"
  >
    <!-- FIX ME: 已完成進度進度線條偽元素after顏色沒有覆蓋 -->
    <div class="flex justify-center items-center">
      <!-- FIX ME: 已完成進度進度border顏色沒有覆蓋 -->
      <!-- FIX ME: 當前進度border、text顏色沒有覆蓋 -->
      <div
        class="
          relative w-8 h-8 text-center leading-8
          box-border mr-2 border border-solid
          rounded-full"
        :class="[
          [idx + 1 < Number(curStep) ? `
            after:content-[''] after:absolute
            after:top-1 after:left-2.5 after:w-2
            after:h-3.5 after:border-solid
            after:border-primary after:border-t-0
            after:border-r-2 after:border-b-2
            after:border-l-0 rotate-45 border-primary bg-transparent
          ` : 'text-black border-grey-400 bg-transparent'],
          [
            Number(curStep) === idx + 1 ?
              `!bg-primary !border-primary !text-white` : ''
          ]
        ]"
      >
        {{ isShowStepNum(idx, step) }}
      </div>
      <p class="m-0">{{ `Step ${step}` }}</p>
    </div>
    <!-- FIX ME: 方向變化line style沒有覆蓋 -->
    <div
      class="relative"
      :class="[
        [idx + 1 < curStep ? 'bg-primary' : 'bg-grey-400'],
        [direction === 'horizontal' ? 'w-4 h-px top-1/2 my-0 mx-0.5 -translate-y-1/2' : 'w-px h-4 my-0.5 mr-0 ml-4 top-0 -translate-y-0']
      ]"
      v-if="idx < numSteps - 1">
    </div>
  </div>
</div>

</template>

<script lang="ts" setup>
import { toRefs } from 'vue'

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
const isShowStepNum = (idx: any, step: number) => curStep.value > idx + 1 ? "" : step

</script>
