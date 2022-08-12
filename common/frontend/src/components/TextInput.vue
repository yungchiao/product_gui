<template>
<div class="textInputWarpper">
  <div class="titleGroup">
    <p>{{ inputGroupTitle }}</p>
    <slot name="hint"></slot>
  </div>
  <div class="inputGroup" :class="textInputClassList">
    <span>{{ inputResult }}</span>
    <input
      type="text"
      v-model="inputResult"
      @blur="isFocus = false"
      @focus="isFocus = true"
      @input="emitResult"
      :placeholder="placeholder"
    >
  </div>
  <div class="errorHint" v-if="isEmptyError || isPatternError">
    <p v-if="isEmptyError">必填欄位</p>
    <p v-if="isPatternError">{{ errorText }}</p>
  </div>
</div>
</template>

<script lang="ts" setup>
import {
  ref,
  toRefs,
  computed,
  PropType,
  watch
} from 'vue'

interface TextInputInfo {
  inputGroupTitle: string,
  errorText: string,
  placeholder: string,
  isRequired: boolean,
  validator: Function
}

const emits = defineEmits(["changed", "isError"])
const props = defineProps({
  config: {
    type: Object as PropType<TextInputInfo>,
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

const { inputGroupTitle, errorText, placeholder, isRequired } = toRefs(props.config)
const { validator } = props.config
const { isDisabled, defVal } = toRefs(props)
const isFocus = ref<boolean>(false)
const isPatternError = ref<boolean>(false)
const isEmptyError = ref<boolean>(false)

const inputResult = ref<string>("")

const bindDefVal = () => {
  inputResult.value = defVal.value
}

bindDefVal()

const getTextLen = computed(() => inputResult.value.length)

const verifyIsEmpty = () => {
  return isRequired.value && (getTextLen.value === 0)
    ? isEmptyError.value = true
    : isEmptyError.value = false
}

const verifyIsMatchPattern = () => {
  const result = validator(inputResult.value)

  return result && getTextLen.value > 0
    ? isPatternError.value = true
    : isPatternError.value = false
}

const isError = computed(() => {
  return isEmptyError.value || isPatternError.value ? true : false
})

const textInputClassList = computed(() => {
  return [
    { 'focus': isFocus.value },
    { 'error':  isEmptyError.value || isPatternError.value },
    { 'disabled': isDisabled.value }
  ]
})

const emitResult = () => {
  verifyIsEmpty()
  verifyIsMatchPattern()
  emits("isError", isError.value)
  emits('changed', inputResult.value)
}

</script>

<style scoped>
p {
  @apply mb-1;
}

span {
  font-family: inherit;
  min-width: 2px;
  line-height: inherit;
  @apply
    opacity-0 inline-block whitespace-pre
    box-border	select-none align-top;
}

input {
  font-family: inherit;
  padding: inherit;
  line-height: inherit;
  color: #656565;
  @apply
    border-0 bg-transparent outline-none
    absolute text-ellipsis left-0 top-0
    w-full h-full box-border text-base;
}

.textInputWarpper {
  @apply relative text-lg inline-flex flex-col;
}

.titleGroup {
  @apply flex items-center;
}

.titleGroup > p {
  @apply my-0 mr-1 ml-0;
}

.inputGroup {
  min-width: 96px;
  max-width: 200px;
  max-height: 40px;
  @apply
    relative inline-block py-2 px-3
    text-ellipsis overflow-hidden box-border
    rounded border border-solid border-black;
}

.inputGroup.focus {
  @apply border-primary;
}

.inputGroup.error {
  @apply border-alert;
}

.inputGroup.disabled {
  @apply
    bg-enabled pointer-events-none
    border-grey-400;
}

.errorHint {
  @apply text-alert text-xs mt-0.5;
}

</style>
