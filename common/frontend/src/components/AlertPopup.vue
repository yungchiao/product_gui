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
          <DialogPanel class="relative flex flex-col rounded-lg bg-white shadow-lg p-6">
            <XIcon
              class="absolute right-5 cursor-pointer top-5 w-6 h-6 text-gray-400"
              @click="cancel"
            />
            <div class="flex mb-16 mr-32">
              <div class="mr-4 w-10 h-10 bg-red-100 rounded-full flex justify-center items-center">
                <ExclamationIcon class="text-alert w-5 h-5" />
              </div>
              <div>
                <DialogTitle class="mb-2 text-gray-900 text-lg leading-6 font-medium flex items-center">
                  <p>{{ title }}</p>
                </DialogTitle>
                <DialogDescription class="text-left text-gray-500 text-sm font-normal">
                  {{ description }}
                </DialogDescription>
              </div>
            </div>
            <div class="self-end">
              <button class="shadow-sm border-gray-300 border inline-block px-4 py-2 text-sm font-medium rounded-md text-gray-700 mr-3" @click="cancel">取消</button>
              <button class="inline-block px-4 py-2 text-sm font-medium rounded-md bg-alert text-white" @click="confirm">確認</button>
            </div>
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
import { ExclamationIcon, XIcon } from '@heroicons/vue/solid'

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

const confirm = () => emits("confirm")
const cancel = () => emits("cancel")

</script>
