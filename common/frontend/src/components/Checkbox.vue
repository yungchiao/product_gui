<template>
<div class="relative inline-block">
  <div
    class="
      absolute -translate-y-2/4
      top-1/2 left-0 w-4 h-4
      rounded box-border
      border border-black"
    :class="dynamicCheckboxClassList"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
      class="opacity-0 stroke-white"
      :class="dynamicSvgClassList"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M5 13l4 4L19 7"
      />
    </svg>
  </div>

  <input
    class="opacity-0 mr-2"
    type="checkbox"
    :disabled="isDisabled"
    :id="name"
    v-model="isChecked"
    @change="emitCheckboxResult"
  >
  <label :for="name">{{ name }}</label>
</div>

</template>

<script lang="ts" setup>
import { ref, toRefs, computed } from 'vue'

const emits = defineEmits(["changed"])
const props = defineProps({
  name: {
    type: String,
    default: ""
  },
  isDisabled: {
    type: Boolean,
    default: false
  },
  defVal: {
    type: Boolean,
    default: false
  }
})

const { name, isDisabled, defVal } = toRefs(props)
const isChecked = ref<boolean>(false)

const bindDefVal = () => isChecked.value = defVal.value
bindDefVal()

const emitCheckboxResult = () => emits("changed", isChecked.value)
const dynamicCheckboxClassList = computed(() => {
  return [
    { 'bg-primary border-0 isChecked': isChecked.value },
    { 'bg-enabled pointer-events-none': isDisabled.value }
  ]
})
const dynamicSvgClassList = computed(() => {
  return [
    { 'opacity-100': isChecked.value }
  ]
})

</script>
