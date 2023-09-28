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
          rounded-full transition-colors
          duration-200 ease-in-out focus:outline-none
          focus-visible:ring-2 focus-visible:ring-white
          focus-visible:ring-opacity-75"
        :class="[
          [enabled ? enabledColor : 'bg-enabled'],
          [isEnabled ? 'pointer-events-auto' : '!bg-enabled pointer-events-none']
        ]"
      >
        <span
          aria-hidden="true"
          class="
            pointer-events-none inline-block
            h-[18px] w-[18px] transform rounded-full
            bg-white shadow-xl ring-0 transition
            duration-200 ease-in-out translate-y-0.5"
          :class="[enabled ? 'translate-x-6' : 'translate-x-0.5']"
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
  toRefs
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
  },
  enabledColor: {
    type: String,
    default: "bg-primary"
  }
})

const { isEnabled, defVal, errorMessage, isError, enabledColor } = toRefs(props)
const enabled = ref<boolean>(false)

watch(defVal, (val: boolean) => {
  enabled.value = val
}, { immediate: true })

watch(enabled, (val: boolean) => {
  emits("changed", val)
}, { immediate: true })

</script>
