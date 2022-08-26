<template>
<TransitionRoot :show="isOpen" as="template">
  <Dialog as="div" class="relative z-10">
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
          <DialogPanel
            class="w-80 max-w-md p-8 pb-4 rounded-lg border bg-white">
            <DialogTitle class="text-lg pb-4 font-medium">{{ title }}</DialogTitle>
            <DialogDescription class="text-sm my-6">
              {{ description }}
            </DialogDescription>

            <button class="hover:text-primary w-1/2 text-sm py-3 duration-300" @click="cancel">取消</button>
            <button class="hover:text-primary w-1/2 text-sm py-3 duration-300" @click="confirm">確定</button>
          </DialogPanel>
        </TransitionChild>
      </div>
    </div>
  </Dialog>
</TransitionRoot>

</template>

<script lang="ts" setup>
import { toRefs, PropType } from 'vue'
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  DialogDescription,
  TransitionRoot,
  TransitionChild
} from '@headlessui/vue'

interface AlertPopupInfo {
  title: string,
  description: string
}

const emits = defineEmits(["confirm", "cancel"])
const props = defineProps({
  config: {
    type: Object as PropType<AlertPopupInfo>,
    required: true
  },
  isOpen: {
    type: Boolean,
    default: false
  }
})

const { title, description } = toRefs(props.config)
const { isOpen } = toRefs(props)

const confirm = () => emits("confirm", "confirm")
const cancel = () => emits("cancel", "cancel")

</script>
