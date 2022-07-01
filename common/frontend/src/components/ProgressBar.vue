<template>
<div class="progressBarWarpper">
  <div class="curProgress" :style="{ 'width': `${getProgressBarLimit}%` }">
    <div
      class="progressNumber"
      :style="{ 'right': `${getNumberDistance}px` }"
      v-if="isShowNumber">{{ getProgressBarLimit }}%</div>
  </div>
</div>
</template>

<script lang="ts" setup>
import { toRefs, computed } from 'vue'

const props = defineProps({
  progressNumber: {
    type: Number,
    default: 0
  },
  isShowNumber: {
    type: Boolean,
    default: false
  }
})

const { progressNumber, isShowNumber } = toRefs(props)
const getProgressBarLimit = computed(() => {
  const MAX_VALUE = 100
  const MIN_VALUE = 0

  return progressNumber.value > MAX_VALUE 
    ? MAX_VALUE : progressNumber.value <= 0
    ? MIN_VALUE : progressNumber.value
})

const getNumberDistance = computed(() => {
  const BOUNDARY_MIN = -18
  const BOUNDARY_MAX = 6
  const BOUNDARY_CONDITION = 20

  return progressNumber.value < BOUNDARY_CONDITION ? BOUNDARY_MIN : BOUNDARY_MAX
})

</script>

<style scoped>
.progressBarWarpper {
  @apply
    relative w-40 h-5 bg-enabled
    rounded overflow-hidden;
}

.curProgress, .progressNumber {
  @apply absolute;
}

.progressNumber {
  @apply
    text-xs text-black top-1/2
    right-1.5 z-10 -translate-y-2/4
    duration-500;
}

.curProgress {
  @apply bg-secondary h-full rounded;
}
</style>
