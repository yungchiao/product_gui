<template>
<div class="relative inline-block">
  <div
    class="
      absolute -translate-y-2/4
      top-1/2 left-0 w-4 h-4
      rounded box-border"
    :class="[
      [isChecked ? `${checkedColor} border-0 isChecked` : 'border border-black'],
      [isDisabled ? 'bg-gray-500 pointer-events-none border-gray-500' : '']
    ]"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
      class="stroke-white"
      :class="[(isChecked || isDisabled) ? 'opacity-100' : 'opacity-0']"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M5 13l4 4L19 7"
      />
    </svg>
  </div>

  <input
    class="opacity-0 mr-4"
    type="checkbox"
    :disabled="isDisabled"
    :id="name"
    v-model="isChecked"
    @change="emitCheckboxResult"
  >
  <label :for="name">{{ labelName }}</label>
</div>

</template>

<script lang="ts" setup>
import { ref, toRefs } from 'vue'

const emits = defineEmits(["changed"])
const props = defineProps({
  // 選項值
  name: {
    type: String,
    required: true
  },
  // 選項在UI顯示的名稱
  labelName: {
    type: String,
    required: true
  },
  // 選項的默認布林值
  defVal: {
    type: Boolean,
    required: true
  },
  isDisabled: {
    type: Boolean,
    default: false
  },
  checkedColor: {
    type: String,
    required: true
  }
})

const { name, labelName, isDisabled, defVal, checkedColor } = toRefs(props)
const isChecked = ref<boolean>(false)
isChecked.value = defVal.value

const emitCheckboxResult = () => emits("changed", { isChecked: isChecked.value, name: name.value })

</script>
