<template>
<div class="textareaWrapper">
  <div class="flex items-center">
    <p class="mr-4">{{ textareaGroupTitle }}</p>
    <slot name="hint"></slot>
  </div>
  <div class="textareaGroup" :class="textareaClassList">
    <textarea
      v-model="textareaResult"
      cols="40"
      rows="3"
      @blur="isFocus = false"
      @focus="isFocus = true"
      @input="emitResult"
      :placeholder="placeholder"
    ></textarea>
  </div>
  <div class="errorHint" v-if="isEmptyError || isPatternError">
    <p v-if="isEmptyError">必填欄位</p>
    <p v-if="isPatternError">{{ errorText }}</p>
  </div>
</div>

</template>

<script lang="ts" setup>
import { toRefs, ref, PropType, computed } from 'vue'

interface TextareaInfo {
  textareaGroupTitle: string,
  errorText: string,
  placeholder: string,
  isRequired: boolean,
  validator?: Function
}

const props = defineProps({
  config: {
    type: Object as PropType<TextareaInfo>,
    required: true
  },
  defVal: {
    type: String,
    default: ""
  },
  isDisabled: {
    type: Boolean,
    default: false
  }
})
const emits = defineEmits(["changed", "isError"])

const { textareaGroupTitle, placeholder, errorText, isRequired } = toRefs(props.config)
const { isDisabled, defVal } = toRefs(props)
const { validator } = props.config

const textareaResult = ref<string>("")
const isFocus = ref<boolean>(false)
const isPatternError = ref<boolean>(false)
const isEmptyError = ref<boolean>(false)

const bindDefVal = () => {
  textareaResult.value = defVal.value
}

bindDefVal()

const getTextareaLen = computed(() => textareaResult.value.length)

const verifyIsEmpty = () => {
  return isRequired.value && (getTextareaLen.value === 0)
    ? isEmptyError.value = true
    : isEmptyError.value = false
}

const verifyIsMatchPattern = () => {
  const result = validator?.(textareaResult.value)

  return result && getTextareaLen.value > 0
    ? isPatternError.value = true
    : isPatternError.value = false
}

const isError = computed(() => {
  return isEmptyError.value || isPatternError.value ? true : false
})

const emitResult = () => {
  verifyIsEmpty()
  verifyIsMatchPattern()
  emits('isError', isError.value)
  emits('changed', textareaResult.value)
}

const textareaClassList = computed(() => {
  return [
    { 'focus': isFocus.value },
    { 'error': isEmptyError.value ||isPatternError.value },
    { 'disabled': isDisabled.value }
  ]
})

</script>

<style scoped>
textarea {
  box-sizing: border-box;
  @apply
    resize-none outline-none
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
  @apply text-alert text-xs mt-0.5;
}

</style>
