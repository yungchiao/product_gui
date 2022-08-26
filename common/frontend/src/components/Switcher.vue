<template>
<div class="border-transparent border-2 box-border inline-block">
  <!-- Switcher alert frame style -->
  <!-- class="px-3 border-2 border-transparent"
  :class="{ 'border-2 border-alert inline-block': isError }" -->
  <div class="py-1">
    <div @click="errorEvent">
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
  <div class="text-alert" v-if="isError">{{ errorText }}</div>
</div>

</template>

<script lang="ts" setup>
import {
  ref,
  watch,
  toRefs,
  computed,
  PropType
} from 'vue'

import { Switch } from '@headlessui/vue'

interface SwitchInfo {
  errorText: string
}

const emits = defineEmits(["changed"])
const props = defineProps({
  config: {
    type: Object as PropType<SwitchInfo>,
    required: true
  },
  isDisabled: {
    type: Boolean,
    defalut: false
  },
  defVal: {
    type: Boolean,
    default: false
  }
})

const { errorText } = toRefs(props.config)
const { isDisabled, defVal } = toRefs(props)
const enabled = ref<boolean>(false)
const isError = ref<boolean>(false)

const bindDefVal = () => enabled.value = defVal.value
bindDefVal()

const errorEvent = () => isError.value = isDisabled.value

watch(enabled, (val: boolean) => emits("changed", val))

const dynamicSwitchBoxClassList = computed(() => {
  return [
    enabled.value ? 'bg-primary' : 'bg-enabled',
    isDisabled.value ? 'bg-enabled cursor-default pointer-events-none' : 'pointer-events-auto'
  ]
})

const dynamicSwitchDotClassList = computed(() => {
  return [
    enabled.value ? 'translate-x-6' : 'translate-x-0.5',
    { 'translate-x-6 translate-y-0.5': isDisabled.value }
  ]
})

</script>
