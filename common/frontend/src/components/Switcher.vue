<template>
<div>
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

</template>

<script lang="ts" setup>
import {
  ref,
  watch,
  toRefs,
  computed
} from 'vue'

import { Switch } from '../../../../node_modules/@headlessui/vue'

const emits = defineEmits(["changed"])
const props = defineProps({
  isDisabled: {
    type: Boolean,
    defalut: false
  }
})

const { isDisabled } = toRefs(props)
const enabled = ref<boolean>(false)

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
.isSwitchEnabled {
  @apply bg-primary !important
}

.notSwitchEnabled {
  @apply bg-enabled !important
}

.isSwitchDisabled {
  @apply pointer-events-none bg-enabled !important
}

.notSwitchDisabled {
  @apply pointer-events-auto !important
}

.switchBoxClassList {
  @apply
    relative inline-flex h-[22px] w-[44px] shrink-0
    cursor-pointer rounded-full transition-colors
    duration-200 ease-in-out focus:outline-none
    focus-visible:ring-2 focus-visible:ring-white
    focus-visible:ring-opacity-75 !important
}

.switchDotClassList {
  @apply 
    pointer-events-none inline-block
    h-[18px] w-[18px] transform rounded-full
    bg-white shadow-xl ring-0 transition
    duration-200 ease-in-out translate-y-0.5 !important
}

.isDotEnabled {
  @apply translate-x-6 !important
}

.dotNotEnabled {
  @apply translate-x-0.5 !important
}

.isDotDisabled {
  @apply translate-x-6 translate-y-0.5 !important;
}

</style>