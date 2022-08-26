<template>
<div class="textareaWrapper">
  <!-- FIX ME: isFocus狀態之下primary color變化沒有覆蓋 -->
  <div
    class="
      border border-gray-300 rounded
      px-2 py-1 duration-150
      inline-block shadow-sm"
    :class="textareaClassList"
  >
    <textarea
      class="resize-none text-gray-500 outline-none bg-transparent box-border"
      :value="defVal"
      cols="40"
      rows="3"
      @blur="isFocus = false"
      @focus="isFocus = true"
      @input="emitResult"
      :placeholder="placeholder"
    ></textarea>
  </div>

  <div class="text-alert text-xs mt-0.5" v-if="isError">
    <p>{{ errorMessage }}</p>
  </div>
</div>

</template>

<script lang="ts" setup>
import { toRefs, ref, PropType, computed, watch } from 'vue'

interface TextareaInfo {
  errorText: ErrorText,
  placeholder: string,
  isRequired: boolean,
  validator?: Function // to be removed.
  validator2?: Function // to be removed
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
  isError: {
    type: Boolean,
    default: false,
  },
  errorMessage: {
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
const emits = defineEmits(["valueCommit", "changed", "isError"])

const { placeholder, errorText, isRequired } = toRefs(props.config)
const { isError, errorMessage, isDisabled, defVal, compareVal } = toRefs(props);
if(!defVal){
  throw new Error(`TextArea ${this} has no defVal assigned.`)
}
// const { validator, validator2 } = props.config
// const { typeError, sameError } = errorText.value

// const textareaResult = defVal || ref<string>("");

const isFocus = ref<boolean>(false)  // Why? inline-styles 應該可以解決. 不太需要這個 flag
const isTypeError = ref<boolean>(false) // to be removed. see props.errors
const isEmptyError = ref<boolean>(false) // to be removed
const isSameError = ref<boolean>(false) // to be removed.

// const verifyIsEmpty = () => {
//   isEmptyError.value = isRequired.value && (textareaResult.value.length === 0)
// }

// const verifyIsMatchPattern = () => {
//   isTypeError.value = validator?.(textareaResult.value)
// }

// const verifyIsSameVal = () => {
//   isSameError.value = validator2?.(textareaResult.value, compareVal.value)
// }

// const isError = computed(() => isEmptyError.value || isTypeError.value || isSameError.value)
// const isError = computed(() => isError );

const emitResult = (event:Event) => {
  const text = (event.target as HTMLInputElement).value;
  emits("valueCommit", text);
  if(text === defVal.value){
    return;
  }
  //console.debug(`current=${defVal.value}  change to => ${text}`)
  
  // NOTE: 驗證的執行由外部 store 或 元件去驅動. 元件只要 bind & 顯示驗證(ErrorDetail)的結果就好
  
  // verifyIsEmpty()
  // verifyIsMatchPattern()
  // verifyIsSameVal()
  // emits('isError', isError.value) ==> move to store or external controls
  
  emits('changed', text)
}

// watch(compareVal, (val) => {
//   if (val) verifyIsSameVal()
// })

const textareaClassList = computed(() => {
  return [
    { 'border-primary': isFocus.value && !isError.value },
    { 'border-alert': isError.value },
    { 'bg-enabled pointer-events-none border-grey-400': isDisabled.value }
  ]
})

</script>
