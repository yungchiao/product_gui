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
          <DialogPanel class="w-[42rem] relative flex flex-col rounded-lg bg-white shadow-lg py-5 px-6">
            <DialogTitle
              class="
                text-lg font-medium text-product-700
                mb-5 pb-5 border-b border-product-200
                text-left"
            >
              {{ name }}
            </DialogTitle>
            <DialogDescription>
              <div class="flex flex-col items-start mb-5">
                <slot name="name"></slot>
              </div>
              <div class="flex flex-col items-start">
                <slot name="select"></slot>
              </div>
              <div class="flex justify-end mt-6">
                <button
                  class="
                  px-10 py-2 bg-product-200 rounded-md text-sm
                  text-product-700 border border-product-500
                  shadow-sm mr-6"
                  @click="cancel"
                  data-cy="itemCreatorCancelButton"
                  >取消</button>
                <button
                  class="px-10 py-2 rounded-md text-sm shadow-sm duration-150"
                  :class="[isEnabled ? 'text-product-100 bg-productForm-600' : 'bg-disabled text-enabled pointer-events-none']"
                  @click="confirm"
                  data-cy="itemCreatorConfirmButton"
                  >確認</button>
              </div>
            </DialogDescription>
          </DialogPanel>
        </TransitionChild>
      </div>
    </div>
  </Dialog>

</TransitionRoot>
</template>

<script setup lang="ts">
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
  name: {
    type: String,
    required: true
  },
  isEnabled: {
    type: Boolean,
    default: true
  }
})

const emits = defineEmits(["confirm", "cancel"])

const { isOpen, name, isEnabled } = toRefs(props)

const confirm = () => emits("confirm")
const cancel = () => emits("cancel")

</script>
