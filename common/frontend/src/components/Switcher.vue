<template>
<div class="border-transparent border-2 box-border inline-block">
  <!-- Switcher alert frame style -->
  <!-- class="px-3 border-2 border-transparent"
  :class="{ 'border-2 border-alert inline-block': isError }" -->
  <div class="py-1">
    <div>
      <Switch
        v-model="enabled"
        class="
          relative inline-flex h-[22px] w-[44px] shrink-0
          cursor-pointer rounded-full transition-colors
          duration-200 ease-in-out focus:outline-none
          focus-visible:ring-2 focus-visible:ring-white
          focus-visible:ring-opacity-75"
        :class="dynamicSwitchBoxClassList"
      >
        <span
          aria-hidden="true"
          class="
            pointer-events-none inline-block
            h-[18px] w-[18px] transform rounded-full
            bg-white shadow-xl ring-0 transition
            duration-200 ease-in-out translate-y-0.5"
          :class="dynamicSwitchDotClassList"
        />
      </Switch>
    </div>
  </div>
  <div class="text-sm text-red-600" v-if="isError">{{ errorMessage }}</div>
</div>

</template>

<script lang="ts" setup>
import {
  ref,
  watch,
  toRefs,
  computed
} from 'vue'

import { Switch } from '@headlessui/vue'

const emits = defineEmits(["changed"])
const props = defineProps({
  errorMessage: {
    type: String,
    default: "",
    required: false
  },

  isError:{
    type: Boolean,
    required: false,
    default: false

  },
  isEnabled: {
    type: Boolean,
    default: true
  },
  defVal: {
    type: Boolean,
    default: false
  }
})

const { isEnabled, defVal, errorMessage, isError } = toRefs(props)
const enabled = ref<boolean>(false)

const bindDefVal = () => enabled.value = defVal.value
bindDefVal()

watch(enabled, (val: boolean) => emits("changed", val))

const dynamicSwitchBoxClassList = computed(() => {
  return [
    enabled.value ? 'bg-primary' : 'bg-enabled',
    isEnabled.value ? 'pointer-events-auto' : 'bg-enabled cursor-default pointer-events-none'
  ]
})

const dynamicSwitchDotClassList = computed(() => {
  return [
    enabled.value ? 'translate-x-6' : 'translate-x-0.5',
    { 'translate-x-6 translate-y-0.5': !isEnabled.value }
  ]
})

</script>
