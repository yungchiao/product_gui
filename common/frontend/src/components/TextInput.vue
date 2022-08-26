<template>
<div class="textInputWrapper relative text-lg inline-flex flex-col">
  <!-- FIX ME: isFocus狀態之下primary color變化沒有覆蓋 -->
  <div
    class="
      relative inline-block py-2 px-3 shadow-sm
      text-ellipsis overflow-hidden box-border
      rounded border border-solid border-gray-300"
    :class="textInputClassList"
  >
    <span class="opacity-0 inline-block whitespace-pre box-border	select-none align-top">{{ defVal }}</span>
    <input
      class="
        border-0 px-3 py-2 bg-transparent outline-none
        absolute text-ellipsis left-0 top-0
        w-full h-full box-border text-base text-gray-500"
      type="text"
      :value="defVal"
      @blur="isFocus = false"
      @focus="isFocus = true"
      @input="emitResult"
      :placeholder="placeholder"
    >
  </div>
  <div class="text-alert text-xs mt-0.5" v-if="isError">
    <p>{{ errorMessage }}</p>
    <!-- <p v-if="isEmptyError">必填欄位</p>
    <p v-if="isPatternError">{{ errorText }}</p> -->
  </div>
</div>
</template>

<script lang="ts" setup>
import { ref, toRefs, computed, PropType } from 'vue'

interface TextInputInfo {
  errorText: string, // TODO: to be removed.
  placeholder: string,
  isRequired: boolean,
  validator?: Function // TODO: to be removed
}

const emits = defineEmits(["valueCommit", "changed", "isError"])
const props = defineProps({
  config: {
    type: Object as PropType<TextInputInfo>,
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
  }
})

const { errorText, placeholder, isRequired } = toRefs(props.config)
const { validator } = props.config
const { isError, errorMessage, isDisabled, defVal } = toRefs(props)
const isFocus = ref<boolean>(false)
// const isPatternError = ref<boolean>(false)
// const isEmptyError = ref<boolean>(false)

// const inputResult = defVal || ref<string>("");

// const bindDefVal = () => {
//   inputResult.value = defVal.value
// }

// bindDefVal()

// const verifyIsEmpty = () => {
//   isEmptyError.value = isRequired.value && (inputResult.value.length === 0)
// }

// const verifyIsMatchPattern = () => {
//   isPatternError.value = validator(inputResult.value)
// }

// const isError = computed(() => isEmptyError.value || isPatternError.value)

const textInputClassList = computed(() => {
  return [
    { 'border-primary': isFocus.value && !isError.value },
    { 'border-alert':  isError.value },
    { 'bg-enabled pointer-events-none border-grey-400': isDisabled.value }
  ]
})

const emitResult = (event:Event) => {
  const v =  (event.target as HTMLInputElement).value;
  emits("valueCommit", v);
  if( v === defVal.value ){
    return;
  }

  // verifyIsEmpty()
  // verifyIsMatchPattern()
  // emits("isError", isError.value)
  emits("changed", v);
}

</script>

<style scoped>
.textInputWrapper {
  min-width: 33.3333%;
  max-width: 50%;
}

</style>