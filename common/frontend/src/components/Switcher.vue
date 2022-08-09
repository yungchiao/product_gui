<template>
<div class="switcherWrapper" :class="{ 'error': isError }">
  <div class="titleGroup">
    <p>{{ switchGroupTitle }}</p>
    <slot name="hint"></slot>
  </div>

  <div class="switchInner" @click="errorEvent">
    <Switch
      v-model="enabled"
      class="switchBoxClassList"
      :class="dynamicSwitchBoxClassList"
    >
      <span
        aria-hidden="true"
        class="switchDotClassList"
        :class="dynamicSwitchDotClassList"
      />
    </Switch>
  </div>
</div>

<div class="errorHint" v-if="isError">{{ errorText }}</div>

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
  switchGroupTitle: string,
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
  }
})

const { switchGroupTitle, errorText } = toRefs(props.config)
const { isDisabled } = toRefs(props)
const enabled = ref<boolean>(false)
const isError = ref<boolean>(false)

const errorEvent = () => {
  isDisabled.value ?
    isError.value = true :
    isError.value = false
}

watch(enabled, (val: boolean) => emits("changed", val) )

const dynamicSwitchBoxClassList = computed(() => {
  return [
    enabled.value ? 'isSwitchEnabled' : 'notSwitchEnabled',
    isDisabled.value ? 'isSwitchDisabled' : 'notSwitchDisabled'
  ]
})

const dynamicSwitchDotClassList = computed(() => {
  return [
    enabled.value ? 'isDotEnabled' : 'dotNotEnabled',
    { 'isDotDisabled': isDisabled.value }
  ]
})

</script>

<style>
.switcherWrapper {
  @apply
    px-3 py-1 border-transparent
    border-2 box-border;
}

.switcherWrapper.error {
  @apply border-alert border-2;
}

.isSwitchEnabled {
  @apply bg-primary !important;
}

.notSwitchEnabled {
  @apply bg-enabled !important;
}

.isSwitchDisabled {
  @apply bg-enabled !important;
}

.notSwitchDisabled {
  @apply pointer-events-auto !important;
}

.switchBoxClassList {
  @apply
    relative inline-flex h-[22px] w-[44px] shrink-0
    cursor-pointer rounded-full transition-colors
    duration-200 ease-in-out focus:outline-none
    focus-visible:ring-2 focus-visible:ring-white
    focus-visible:ring-opacity-75 !important;
}

.switchBoxClassList.isSwitchDisabled {
  @apply cursor-default !important;
}

.switchDotClassList {
  @apply 
    pointer-events-none inline-block
    h-[18px] w-[18px] transform rounded-full
    bg-white shadow-xl ring-0 transition
    duration-200 ease-in-out translate-y-0.5 !important;
}

.isDotEnabled {
  @apply translate-x-6 !important;
}

.dotNotEnabled {
  @apply translate-x-0.5 !important;
}

.isDotDisabled {
  @apply translate-x-6 translate-y-0.5 !important;
}

.titleGroup {
  @apply flex justify-center items-center mb-1;
}

.errorHint {
  @apply text-alert;
}

</style>