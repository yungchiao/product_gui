<template>
<div class="stepWrapper" :class="direction">
  <div
    class="stepGroup"
    :class="getStepClassList(idx)"
    v-for="(step, idx) in numSteps"
    :key="idx" :data-idx="`Step ${idx + 1}`"
  >
    <div class="stepGroupInner">
      <div
        class="stepState"
        :class="getStepClassList(idx)"
      >
        {{ isShowStepNum(idx, step) }}
      </div>
    <p>{{ `Step ${step}` }}</p>
    </div>
    <div
      :class="getStepLineClassList(idx)"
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
const getStepClassList = (idx: any) => {
  return [
    { 'doneStep': idx + 1 < curStep.value },
    { 'curStep': curStep.value === idx + 1 }
  ]
}

const isShowStepNum = (idx: any, step: number) => curStep.value > idx + 1 ? "" : step
const getStepLineClassList = (idx: any) => ['stepLine', { 'doneStep': idx + 1 < curStep.value }]

</script>

<style scoped>
p {
  @apply m-0;
}

.stepWrapper {
  @apply inline-block;
}

.stepWrapper.horizontal {
  @apply flex;
}

.stepWrapper.horizontal .stepGroup {
  @apply flex-row;
}

.stepWrapper.horizontal .stepLine {
  @apply
    w-4 h-px top-1/2 relative
    my-0 mx-0.5 -translate-y-1/2;
}

.stepGroup {
  @apply
    relative flex justify-center
    items-start flex-col;
}

.stepGroup:last-of-type:after {
  @apply hidden;
}

.stepGroup:after,.stepGroup:before {
  content: "";
  @apply absolute;
}

.stepGroup.doneStep {
  @apply border-primary;
}

.stepGroup.curStep {
  @apply border-0;
}

.stepGroupInner {
  @apply flex justify-center items-center;
}

.stepState {
  border-radius: inherit;
  border-radius: 50%;
  @apply
    relative w-8 h-8 text-black
    text-center leading-8 box-border mr-2
    border border-solid border-grey-400;
}

.stepState.curStep {
  @apply bg-primary border-primary text-white;
}

.stepState.doneStep {
  @apply border-primary bg-transparent;
}

.stepState.doneStep:after {
  content: '';
  transform: rotate(45deg);
  @apply
    absolute top-1 left-2.5 w-2 h-3.5
    border-solid border-primary border-t-0
    border-r-2 border-b-2 border-l-0;
}

.stepLine {
  @apply w-px h-4 my-0.5 mr-0 ml-4 bg-grey-400;
}

.stepLine.doneStep {
  @apply bg-primary;
}

</style>
