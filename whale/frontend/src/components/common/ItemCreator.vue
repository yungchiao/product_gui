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
          <DialogPanel class="rounded-md max-w-[43rem] relative flex flex-col bg-white shadow-lg px-6 py-6">
            <DialogTitle class="text-center mb-3">
              <p class="text-lg font-medium text-gray-900 mb-2">{{ title }}</p>
              <p v-html="des" class="text-left text-sm font-normal text-gray-500"></p>
            </DialogTitle>
            <DialogDescription class="mb-6">
              <div class="text-left mb-2">
                <p class="mb-1">
                  <span class="text-alert">(必填)</span>名稱
                </p>
                <TextInput
                  class="w-full"
                  :defVal="dataStreamName"
                  :isError="dataStreamNameIsError"
                  :errorMessage="dataStreamNameErrorRes"
                  @changed="updateDataStreamName"
                />
              </div>
              <div class="text-left">
                <p class="text-sm font-normal text-gray-500 mb-1">類型</p>
                <Dropdown
                  :list="dataStreamList"
                  :selectedIndex="dataStreamListActiveIdx"
                  @changed="updateDataStreamListKind"
                />
              </div>
            </DialogDescription>
            <div class="w-full flex justify-between">
              <button
                @click="cancel"
                class="border border-gray-300 py-2 w-[48%] rounded-md"
              >Cancel</button>
              <button
                @click="confirm"
                class="py-2 rounded-md w-[48%] text-white duration-150"
                :class="[dataStreamNameIsError ? 'bg-gray-500 pointer-events-none' : 'bg-indigo-600']"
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

import { Dropdown, TextInput } from '../../../../../common/frontend/src/components'
import { type DataStreamSourceType, type DataStreamSinkType } from '../../store'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    required: true
  },
  des: {
    type: String,
    required: true
  },
  dataStreamName: {
    type: String,
    required: true
  },
  dataStreamNameIsError: {
    type: Boolean,
    required: true,
    default: false
  },
  dataStreamNameErrorRes: {
    type: String,
    required: true
  },
  updateDataStreamName: {
    required: true,
    default: (): any => ""
  },
  dataStreamList: {
    type: Array<DataStreamSourceType | DataStreamSinkType>,
    required: true
  },
  dataStreamListActiveIdx: {
    type: Number,
    required: true
  },
  updateDataStreamListKind: {
    required: true,
    default: (): any => 0
  }
})

const {
  isOpen,
  title,
  des,
  dataStreamName,
  dataStreamNameIsError,
  dataStreamNameErrorRes,
  updateDataStreamName,
  dataStreamList,
  dataStreamListActiveIdx,
  updateDataStreamListKind
} = toRefs(props)

const emits = defineEmits(["close", "confirm"])
const cancel = () => emits("close")
const confirm = () => emits("confirm")

</script>
