<template>
<div class="textareaWrapper">
  <div class="titleGroup">
    <p>{{ textareaGroupTitle }}</p>
    <slot name="hint"></slot>
  </div>
  <div class="textareaGroup" :class="textareaClassList">
    <textarea
      v-model="textareaResult"
      ref="textareaEl"
      cols="40"
      rows="2"
      @blur="isFocus = false"
      @focus="isFocus = true"
      @input="emitResult"
      :placeholder="placeholder"
    ></textarea>
  </div>
  <div v-if="isError" class="errorHint">{{ errorText }}</div>
</div>

</template>

<script lang="ts" setup>
import { toRefs, Ref, ref, PropType, computed } from 'vue'

interface TextareaInfo {
  textareaGroupTitle: string,
  errorText: string,
  placeholder: string,
  validator: Function
}

const props = defineProps({
  config: {
    type: Object as PropType<TextareaInfo>,
    required: true
  },
  isDisabled: {
    type: Boolean,
    default: false
  }
})
const emits = defineEmits(["changed"])

const { textareaGroupTitle, placeholder, errorText } = toRefs(props.config)
const { isDisabled } = toRefs(props)
const { validator } = props.config

const textareaResult = ref<string>("")
const isFocus = ref<boolean>(false)
const isError = ref<boolean>(false)
const textareaEl: Ref<HTMLElement> = ref<any>(null)

const autoTextareaHeight = () => {
  textareaEl.value.style.height = 'auto'
  textareaEl.value.style.cssText =
    `height: ${textareaEl.value.scrollHeight}px`
}
const emitResult = () => {
  autoTextareaHeight()
  isError.value = validator(textareaResult.value)
  emits('changed', textareaResult.value)
}
const textareaClassList = computed(() => {
  return [
    { 'focus': isFocus.value },
    { 'error': isError.value },
    { 'disabled': isDisabled.value }
  ]
})

</script>

<style scoped>
textarea {
  box-sizing: border-box;
  @apply
    resize-none outline-none overflow-hidden
    bg-transparent;
}

textarea.focus {
  @apply border-primary;
}

.textareaGroup {
  @apply
    border border-black rounded
    px-2 py-1 duration-150
    inline-block;
}

.textareaGroup.disabled {
  @apply
    bg-enabled pointer-events-none
    border-grey-400;
}

.textareaGroup.error {
  @apply border-alert;
}

.titleGroup {
  @apply flex items-center;
}

.titleGroup > p {
  @apply mr-1;
}

.errorHint {
  @apply text-alert;
}

</style>
