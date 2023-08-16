<template>
<div class="max-w-[70%] min-w-[33.3333%] relative text-lg inline-flex flex-col">
  <div
    class="
      relative flex items-center py-2 px-3 shadow-sm
      text-ellipsis overflow-hidden box-border
      rounded border border-solid border-gray-300"
    :class="[
      [isFocus && !isError ? 'border-primary' : ''],
      [isError ? 'border-alert' : ''],
      [!isEnabled ? 'bg-enabled pointer-events-none border-grey-400' : '']
    ]"
  >
    <slot name="icon"></slot>
    <div class="w-full">
      <span class="absolute opacity-0 inline-block whitespace-pre box-border	select-none align-top">{{ defVal }}</span>
      <input
        class="
          border-0 bg-transparent outline-none
          text-ellipsis left-0 top-0 text-gray-500
          w-full h-full box-border text-base"
        type="text"
        :value="defVal"
        @blur="isFocus = false"
        @focus="isFocus = true"
        @input="emitResult"
        :placeholder="placeholder"
        :spellcheck="isSpellcheckEnabled"
      >
    </div>
  </div>
  <div class="text-alert text-xs mt-0.5" v-if="isError">
    <p>{{ errorMessage }}</p>
  </div>
</div>
</template>

<script lang="ts" setup>
import { ref, toRefs } from 'vue'

const emits = defineEmits(["valueCommit", "changed", "isError"])
const props = defineProps({
  placeholder: {
    type: String,
    default: ""
  },
  defVal: {
    type: [String, Number],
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
  isSpellcheckEnabled:{  // 因為我們輸入的文字大多是系統設定，不應限制文法 -  https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/194 
    type: Boolean,
    default: false
  }
})

const { isError, errorMessage, isEnabled, defVal, placeholder } = toRefs(props)
const isFocus = ref<boolean>(false)

const emitResult = (event:Event) => {
  const v =  (event.target as HTMLInputElement).value;
  emits("valueCommit", v);
  if( v === defVal.value ){
    return;
  }

  emits("changed", v);
}

</script>
