<template>
<TransitionRoot as="template" :show="isOpen">
  <Dialog as="div" class="relative z-30">
    <TransitionChild
      as="template"
      enter="duration-300 ease-out"
      enter-from="opacity-0"
      enter-to="opacity-100"
      leave="duration-200 ease-in"
      leave-from="opacity-100"
      leave-to="opacity-0"
    >
      <div class="fixed inset-0 bg-black bg-opacity-25" />
    </TransitionChild>

    <div class="fixed inset-0 overflow-y-auto">
      <div class="flex min-h-full items-center justify-center text-center">
        <TransitionChild
          as="template"
          enter="duration-300 ease-out"
          enter-from="opacity-0"
          enter-to="opacity-100"
          leave="duration-200 ease-in"
          leave-from="opacity-100"
          leave-to="opacity-0"
        >
          <DialogPanel class="rounded-md w-[21rem] relative flex flex-col bg-white shadow-lg px-6 py-6">
            <DialogTitle class="text-lg font-medium mb-2">發生錯誤</DialogTitle>
            <DialogDescription class="text-sm font-normal text-gray-500 mb-16">{{ errorMsg }}</DialogDescription>
            <button class="w-full border border-gray-300 rounded-md shadow-sm py-2" @click="confirm">OK</button>
          </DialogPanel>
        </TransitionChild>
      </div>
    </div>
  </Dialog>
</TransitionRoot>
</template>

<script lang="ts" setup>
import { toRefs } from 'vue'
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  DialogDescription,
  TransitionRoot,
  TransitionChild
} from '@headlessui/vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  errorMsg: {
    type: String,
    required: true
  }
})

const { isOpen, errorMsg } = toRefs(props)

const emits = defineEmits(["confirm"])
const confirm = () => emits("confirm")

</script>
