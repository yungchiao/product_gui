<template>
<TransitionRoot :show="isOpen" as="template">
  <Dialog as="div">
    <TransitionChild
      as="template"
      enter="duration-300 ease-out"
      enter-from="opacity-0"
      enter-to="opacity-100"
      leave="duration-200 ease-in"
      leave-from="opacity-100"
      leave-to="opacity-0"
    >
      <div class="fixed inset-0 bg-black bg-opacity-25"></div>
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
        <DialogPanel class="w-full rounded-md max-w-[50rem] relative flex flex-col bg-white shadow-lg py-6 px-6">
          <DialogTitle class="text-center mb-12">
            <p class="text-lg font-medium text-gray-900 mb-3">{{ name }}</p>
            <p class="text-sm font-normal text-gray-500">{{ des }}</p>
          </DialogTitle>

          <DialogDescription class="h-[60vh] overflow-scroll mb-12 px-5">
            <component :is="componentType" />
          </DialogDescription>

          <div class="flex justify-between items-center">
            <button
              class="text-lg font-medium text-yellow-600 underline"
              @click="jumpToAdvance"
            >進階設定</button>
            <div class="flex">
              <button
                class="py-2 px-16 mr-3 text-sm font-medium text-gray-700 border-gray-300 border rounded-md"
                @click="closeDailog"
              >取消</button>
              <button
                class="py-2 px-24 text-sm font-medium text-white rounded-md duration-200"
                :class="[hasError ? 'bg-gray-500 pointer-events-none' : 'bg-yellow-600']"
                @click="saveChange"
              >儲存</button>
            </div>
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
  TransitionRoot,
  TransitionChild,
  Dialog,
  DialogPanel,
  DialogTitle,
  DialogDescription
} from '@headlessui/vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  hasError: {
    type: Boolean,
    default: false
  },
  name: {
    type: String,
    required: true
  },
  des: {
    type: String,
    required: true
  },
  componentType: {
    required: true
  }
})

const emits = defineEmits(["cancel", "save", "advance"])
const closeDailog = () => emits("cancel")
const saveChange = () => emits("save", name.value)
const jumpToAdvance = () => emits("advance", name.value)

const { isOpen, name, des, componentType, hasError } = toRefs(props)

</script>
