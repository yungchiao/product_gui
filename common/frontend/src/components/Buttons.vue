<template>
<button
  :id="buttonType"
  class="baseButtonStyle"
  :class="dynamicButtonClassList">
  <div class="innerButtonBoxStyle">
    <slot name="icon"></slot>
    <p>{{ buttonText }}</p>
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
    buttonType.value,
    isNormalSize.value ? "isNormalSize" : "notNormalSize",
    isDisabled.value ? "disabled" : ""
  ]
})

</script>

<style scoped>
button {
  @apply duration-300
}

button.disabled {
  @apply
    bg-disabled text-enabled
    pointer-events-none;
}

p {
  @apply ml-2.5;
}

#ghost.disabled {
  @apply
    border border-disabled
    text-disabled bg-transparent;
}

.baseButtonStyle {
  @apply text-white rounded-lg;
}

.innerButtonBoxStyle {
  @apply flex justify-center items-center;
}

.primary {
  @apply
    bg-primary hover:bg-primary-h
    text-white;
}

.secondary {
  @apply
  bg-secondary hover:bg-secondary-h
  text-black;
}

.alert {
  @apply
    bg-alert hover:bg-alert-h
    text-white;
}

.ghost {
  @apply
    border border-primary hover:border-primary-h
    text-primary hover:text-primary-h;
}

.isNormalSize {
  @apply py-2 px-5;
}

.notNormalSize {
  @apply py-1 px-2.5;
}

</style>
