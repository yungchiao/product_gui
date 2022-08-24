<template>
  <div>
    <div class="flex">
      <div class="stepGroup" v-for="(item, idx) in progressTabList" :key="idx">
        <div
          class="w-10 h-10 rounded-full bg-product-700 flex justify-center items-center border-2 mr-4 text-gray-100 border-gray-200 duration-300"
          :class="getCurProgressPos(idx)">
          <div class="stepNum" v-if="!isDone(idx) || (isDone(idx) && idx === selectedIndex)">
            {{ idx + 1 }}
          </div>
          <CheckIcon class="passIcon" v-if="isDone(idx) && idx !== selectedIndex" />
        </div>
        <button class="text-white" :class="{ 'pointer-events-none': idx > progressStep }" @click="changeTab(idx)">
          {{ item.displayName }}
        </button>
      </div>
    </div>
  </div>

</template>

<script lang="ts" setup>
import { toRefs, computed } from 'vue'
import { CheckIcon } from '@heroicons/vue/solid'

const props = defineProps({
  progressTabList: {
    type: Array<{ displayName: string }>,
    required: true
  },
  selectedIndex: {
    type: Number,
    default: 0
  },
  progressStep: {
    type: Number,
    default: 1
  }
})

const emits = defineEmits(["changStep", "changeTab"])

const { progressTabList, selectedIndex, progressStep } = toRefs(props)

const getStepConverisonIndex = computed(() => progressStep.value - 1)
const getCurProgressPos = (idx: number) => {
  if (idx === getStepConverisonIndex.value) return "cur"
  if (idx < getStepConverisonIndex.value) return "done"
  return
}

const changeTab = (idx: number) => {
  if (idx > getStepConverisonIndex.value) {
    emits("changStep", getStepConverisonIndex.value + 1)
    emits("changeTab", idx)
  }

  emits("changeTab", idx)
}

const isDone = (idx: number) => idx < getStepConverisonIndex.value

</script>

<style>
.stepGroup {
  @apply
    flex items-center text-gray-500
    mr-32 last-of-type:mr-0;
}

.step {
  @apply w-10 h-10 rounded-full bg-green-700 flex justify-center items-center border-2 mr-4 text-gray-200 border-gray-200 duration-300;
}

.step.done {
  @apply bg-green-800 border-0;
}

.step.cur {
  @apply bg-white text-black border-gray-200;
}

.passIcon {
  @apply w-6 text-white;
}
</style>