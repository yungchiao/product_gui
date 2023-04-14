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
          <DialogPanel class="rounded-md w-[46rem] relative flex flex-col bg-white shadow-lg px-6 py-6">
            <DialogDescription class="mb-6">
              <slot name="content"></slot>
            </DialogDescription>
            <div class="w-full flex justify-between">
              <button
                @click="cancel"
                class="border border-gray-300 py-2 w-[48%] rounded-md"
              >Cancel</button>
              <button
                @click="confirm"
                class="py-2 rounded-md w-[48%] text-white duration-150"
                :class="[hasError ? 'bg-gray-500 pointer-events-none' : 'bg-indigo-600']"
              >OK</button>
            </div>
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
  hasError: {
    type: Boolean,
    default: false
  }
})

const { isOpen, hasError } = toRefs(props)

const emits = defineEmits(["confirm", "cancel"])

const confirm = () => emits("confirm")
const cancel = () => emits("cancel")

</script>
