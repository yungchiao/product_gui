<template>
<div
  class="sliderWrapper"
  :class="{ 'disabled': isEnabled }"
  :style="{
    'background':
      `linear-gradient(
        to right,
        ${getCurLinearColor} ${getDynamicRangeNumber}px,
        #e2e2ea ${getDynamicRangeNumber}px)`
  }"
>
  <input
    type="range"
    v-model="sliderVal"
    :min="min"
    :max="max"
    :step="step"
  />
</div>

</template>

<script lang="ts" setup>
import {
  ref,
  toRefs,
  computed,
  watch,
  PropType
} from 'vue'

interface SliderInfo {
  min: number,
  max: number,
  step: number
}

const emits = defineEmits(["changed"])
const props = defineProps({
  config: {
    type: Object as PropType<SliderInfo>,
    required: true
  },
  isEnabled: {
    type: Boolean,
    default: true
  }
})

const { min, max, step } = toRefs(props.config)
const { isEnabled } = toRefs(props)
const sliderVal = ref<number>(0)

const getDynamicRangeNumber = computed(() => {
  const SLIDER_WIDTH = 160

  return (SLIDER_WIDTH / max.value) * sliderVal.value
})

const getCurLinearColor = computed(() => {
  const BACKGROUND_COLOR = {
    active: "#56ADFF",
    disabled: "#A7A7A7"
  }

  return isEnabled.value ? BACKGROUND_COLOR.disabled : BACKGROUND_COLOR.active
})

watch(sliderVal, (val: number) => {
  if (val) emits('changed', val)
})

</script>

<style scoped>
.sliderWrapper {
  @apply
    h-1.5 max-w-full w-40 relative
    border-0 rounded-sm appearance-none;
}

.sliderWrapper.disabled {
  @apply pointer-events-none;
}

.sliderWrapper.disabled input[type="range"]::-webkit-slider-thumb {
  @apply border-2 border-solid border-enabled;
}

input[type="range"] {
  @apply
    appearance-none bg-transparent absolute
    top-0 bottom-0 left-0 right-0 m-auto
    outline-none overflow-hidden w-full h-7
    cursor-pointer rounded-none;
}

input[type="range"]::-webkit-slider-thumb {
  border-radius: 50%;
  @apply
    relative appearance-none w-4 h-4
    bg-white cursor-pointer border-2
    border-solid border-primary;
}

</style>
