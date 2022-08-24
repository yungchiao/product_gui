<template>
<div class="textareaWrapper">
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
  <div class="errorHint" v-if="isError">
    <p v-if="isEmptyError">必填欄位</p>
    <p v-if="isTypeError">{{ typeError }}</p>
    <p v-if="isSameError">{{ sameError }}</p>
  </div>
</div>

</template>

<script lang="ts" setup>
import { toRefs, ref, PropType, computed, watch } from 'vue'

interface TextareaInfo {
  errorText: ErrorText,
  placeholder: string,
  isRequired: boolean,
  validator?: Function
  validator2?: Function
}

interface ErrorText {
  typeError: string,
  sameError?: string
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
  },
  compareVal: {
    type: String,
    default: ""
  }
})
const emits = defineEmits(["changed", "isError"])

const { placeholder, errorText, isRequired } = toRefs(props.config)
const { isDisabled, defVal, compareVal } = toRefs(props)
const { validator, validator2 } = props.config
const { typeError, sameError } = errorText.value

const textareaResult = ref<string>("")
const bindDefVal = () => textareaResult.value = defVal.value
bindDefVal()

const isFocus = ref<boolean>(false)
const isTypeError = ref<boolean>(false)
const isEmptyError = ref<boolean>(false)
const isSameError = ref<boolean>(false)

const verifyIsEmpty = () => {
  isEmptyError.value = isRequired.value && (textareaResult.value.length === 0)
}

const verifyIsMatchPattern = () => {
  isTypeError.value = validator?.(textareaResult.value)
}

const verifyIsSameVal = () => {
  isSameError.value = validator2?.(textareaResult.value, compareVal.value)
}

const isError = computed(() => isEmptyError.value || isTypeError.value || isSameError.value)

const emitResult = () => {
  verifyIsEmpty()
  verifyIsMatchPattern()
  verifyIsSameVal()
  emits('isError', isError.value)
  emits('changed', textareaResult.value)
}

watch(compareVal, (val) => {
  if (val) verifyIsSameVal()
})

const textareaClassList = computed(() => {
  return [
    { 'focus': isFocus.value && !isError.value },
    { 'error': isError.value },
    { 'disabled': isDisabled.value }
  ]
})

</script>

<style scoped>
textarea {
  @apply
    resize-none outline-none
    bg-transparent box-border;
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

.textareaGroup.focus {
  @apply border-primary;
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
