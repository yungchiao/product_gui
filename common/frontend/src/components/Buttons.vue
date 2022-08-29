<template>
<!-- FIX ME: 所有類型的按鈕切換disabled狀態的顏色變化都沒吃到(border、bgColor、textColor) -->
<button
  :id="buttonType"
  class="duration-300 text-white rounded-lg"
  :class="dynamicButtonClassList">
  <div class="flex justify-center items-center">
    <slot name="icon"></slot>
    <p class="ml-2.5">{{ buttonText }}</p>
  </div>
</button>

</template>

<script lang="ts" setup>
import { toRefs, computed, PropType } from 'vue'

interface ButtonInfo {
  buttonType: string,
  buttonText: string,
  isNormalSize: boolean
}

const props = defineProps({
  config: {
    type: Object as PropType<ButtonInfo>,
    required: true
  },
  isDisabled: {
    type: Boolean,
    default: false
  }
})

const {
  buttonType,
  buttonText,
  isNormalSize
} = toRefs(props.config)

const { isDisabled } = toRefs(props)

const dynamicButtonClassList = computed(() => {
  return [
    dynamicButtonTypeClassList(buttonType.value),
    isNormalSize.value ? "py-2 px-5" : "py-1 px-2.5",
    (isDisabled.value && buttonType.value === "ghost")
      ? "border border-disabled text-disabled bg-transparent pointer-events-none"
      : "bg-disabled text-enabled pointer-events-none",
  ]
})

const dynamicButtonTypeClassList = (type: string) => {
  switch(type) {
    case "primary":
      return "bg-primary hover:bg-primary-h text-white"
    case "secondary":
      return "bg-secondary hover:bg-secondary-h text-black"
    case "alert":
      return "bg-alert hover:bg-alert-h text-white text-sm"
    case "ghost":
      return "border border-primary hover:border-primary-h text-primary hover:text-primary-h"
  }
} 

</script>
