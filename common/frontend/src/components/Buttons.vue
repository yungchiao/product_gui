<template>
<!-- FIX ME: 所有類型的按鈕切換disabled狀態的顏色變化都沒吃到(border、bgColor、textColor) -->
<button
  :id="buttonType"
  class="duration-300 rounded-lg"
  :class="[
    dynamicButtonTypeClassList(buttonType),
    [isNormalSize ? 'py-2 px-5' : 'py-1 px-2.5'],
    [(!isEnabled && buttonType === 'ghost')
      ? 'border !border-disabled !text-disabled !bg-transparent pointer-events-none'
      : ''
    ],
    [isEnabled ? '' : '!bg-enabled !text-disabled pointer-events-none']
  ]">
  <div class="flex justify-center items-center">
    <slot name="icon"></slot>
    <p>{{ buttonText }}</p>
  </div>
</button>

</template>

<script lang="ts" setup>
import { toRefs, computed } from 'vue'

const props = defineProps({
  buttonType: {
    type: String,
    required: true
  },
  buttonText: {
    type: String,
    required: true
  },
  isNormalSize: {
    type: Boolean,
    default: true
  },
  isEnabled: {
    type: Boolean,
    default: true
  }
})

const { isEnabled, buttonType, buttonText, isNormalSize } = toRefs(props)

const dynamicButtonTypeClassList = (type: string) => {
  switch(type) {
    case "primary":
      return "bg-primary hover:bg-primary-h text-white"
    case "secondary":
      return "bg-secondary hover:bg-secondary-h text-black"
    case "alert":
      return "bg-alert hover:bg-alert-h text-white"
    case "ghost":
      return "border border-primary hover:border-primary-h text-primary hover:text-primary-h"
  }
} 

</script>
