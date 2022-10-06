<template>
<div>
  <div
    class="
      border border-gray-300 rounded
      px-2 py-1 duration-150
      inline-block shadow-sm"
    :class="textareaClassList"
  >
    <textarea
      class="resize-none text-gray-500 outline-none bg-transparent box-border break-all"
      :value="defVal"
      cols="40"
      rows="3"
      @blur="isFocus = false"
      @focus="isFocus = true"
      @input="emitResult"
      :placeholder="placeholder"
      :spellcheck="isSpellcheckEnabled"
    ></textarea>
  </div>

  <div class="text-alert text-xs mt-0.5" v-if="isError">
    <p>{{ errorMessage }}</p>
  </div>
</div>

</template>

<script lang="ts" setup>
import { toRefs, ref, computed } from 'vue'

const props = defineProps({
  placeholder: {
    type: String,
    default: ""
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
  isEnabled: {
    type: Boolean,
    default: true
  },
  isSpellcheckEnabled:{
    type: Boolean,
    default: false // 因為我們輸入的文字大多是系統設定，不應限制文法 -  https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/194 
  }
})
const emits = defineEmits(["valueCommit", "changed", "isError"])

const { isError, errorMessage, isEnabled, defVal, placeholder } = toRefs(props);
if(!defVal){
  throw new Error(`TextArea ${this} has no defVal assigned.`)
}

const isFocus = ref<boolean>(false)  // Why? inline-styles 應該可以解決. 不太需要這個 flag

const emitResult = (event:Event) => {
  const text = (event.target as HTMLInputElement).value;
  emits("valueCommit", text);
  if(text === defVal.value){
    return;
  }
  //console.debug(`current=${defVal.value}  change to => ${text}`)
  
  // NOTE: 驗證的執行由外部 store 或 元件去驅動. 元件只要 bind & 顯示驗證(ErrorDetail)的結果就好
  
  emits('changed', text)
}

const textareaClassList = computed(() => {
  return [
    { 'border-primary': isFocus.value && !isError.value },
    { 'border-alert': isError.value },
    { 'bg-enabled pointer-events-none border-grey-400': !isEnabled.value }
  ]
})

</script>
