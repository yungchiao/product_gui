<template>
<div class="flex items-start">
  <div class="border border-gray-700 min-w-[25rem] pt-[1rem] pb-[1rem] px-8">
    <Disclosure v-slot="{ open }">
      <DisclosureButton class="py-2 flex items-center justify-between w-full">
        <div class="w-5/6 flex justify-between items-center">
          <p class="text-2xl">{{ moduleName }}</p>
          <Switch
            @click="switchState"
            v-model="enabled"
            :class="enabled ? 'bg-yellow-600' : 'bg-gray-200'"
            class="
              relative inline-flex h-[1.5rem] w-[2.8rem] shrink-0
              cursor-pointer rounded-full border-2 border-transparent
              transition-colors duration-200 ease-in-out focus:outline-none
              focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75
            "
          >
            <span
              aria-hidden="true"
              :class="enabled ? 'translate-x-[1.3rem]' : 'translate-x-0'"
              class="
                pointer-events-none flex h-[1.2rem] w-[1.2rem] transform rounded-full items-center
                bg-white shadow-lg ring-0 transition duration-200 ease-in-out justify-center"
            >
              <CheckIcon v-if="enabled" class="w-3 text-gray-400" />
              <XMarkIcon v-else class="w-3 text-gray-400" />
            </span>
          </Switch>
        </div>
        <ChevronUpIcon class="w-6" :class="open && 'rotate-180 transform'" />
      </DisclosureButton>
      <DisclosurePanel>
        <slot name="moduleContent"></slot>
        <button
          class="text-lg font-normal text-white rounded py-5 px-28 duration-300"
          :class="[isEnabled ? 'bg-yellow-600 cursor-pointer' : 'bg-gray-500 pointer-events-none']"
          @click="openAdvanceModal"
        >
          進階設定
        </button>
      </DisclosurePanel>
    </Disclosure>
  </div>
</div>
</template>

<script lang="ts" setup>
import { ref, toRefs, watch } from 'vue'
import { ChevronUpIcon, CheckIcon, XMarkIcon } from '@heroicons/vue/20/solid'
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Switch
} from '@headlessui/vue'

const props = defineProps({
  moduleName: {
    type: String,
    required: true
  },
  isEnabled: {
    type: Boolean,
    required: true
  }
})

const emits = defineEmits(["changed", "openAdvanceModal"])

const { moduleName, isEnabled } = toRefs(props)

const enabled = ref<boolean>(false)

watch(isEnabled, (val: boolean) => {
  enabled.value = val
}, { immediate: true })

watch(enabled, (val: boolean) => {
  emits("changed", val)
}, { immediate: true })

const switchState = () => emits("changed", enabled.value = !enabled.value)
const openAdvanceModal = () => emits("openAdvanceModal")

</script>