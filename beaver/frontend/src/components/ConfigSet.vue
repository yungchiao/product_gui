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
          <DialogPanel class="rounded-md max-w-[33rem] relative flex flex-col bg-white shadow-lg pt-5 pb-10 px-6">
            <DialogTitle
              class="text-center mb-3"
            >
              <p class="mb-2 text-lg font-medium text-gray-900">Choose Your Components</p>
              <p class="text-base text-gray-500">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam id elit et felis vehicula fermentum. In suscipit arcu ac nunc faucibus finibus. Praesent pulvinar lorem augue.</p>
            </DialogTitle>
            <DialogDescription class="px-12">
              <div class="flex flex-col items-start mb-6">
                <Checkbox name="Hadoop" :defVal="isHadoopChecked" checkedColor="bg-yellow-700" @changed="updateHadoop" />
                <p class="text-base text-gray-500 ml-8 text-left">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam id elit et felis vehicula fermentum. In suscipit arcu ac nunc faucibus finibus. Praesent pulvinar lorem augue.</p>
              </div>
              <div class="flex flex-col items-start mb-6">
                <Checkbox name="Prometheus" :defVal="isPrometheusChecked" checkedColor="bg-yellow-700" @changed="updatePrometheus" />
                <p class="text-base text-gray-500 ml-8 text-left">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam id elit et felis vehicula fermentum. In suscipit arcu ac nunc faucibus finibus. Praesent pulvinar lorem augue.</p>
              </div>
              <div class="flex flex-col items-start mb-6">
                <Checkbox name="Grafana" :defVal="isGrafanaChecked" checkedColor="bg-yellow-700" @changed="updateGrafana" />
                <p class="text-base text-gray-500 ml-8 text-left">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam id elit et felis vehicula fermentum. In suscipit arcu ac nunc faucibus finibus. Praesent pulvinar lorem augue.</p>
              </div>
            </DialogDescription>
            <div class="w-full flex justify-between">
              <button @click="cancel" class="w-full max-w-[14.5rem] text-base border border-gray-300 rounded py-2">Cancel</button>
              <button @click="confirm" class="w-full max-w-[14.5rem] text-base bg-yellow-700 rounded py-2 text-white">Confirm</button>
            </div>
          </DialogPanel>
        </TransitionChild>
      </div>
    </div>
  </Dialog>
</TransitionRoot>
</template>

<script setup lang="ts">
import { toRefs, ref } from 'vue'
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  DialogDescription,
  TransitionRoot,
  TransitionChild
} from '@headlessui/vue'

import { Checkbox } from '../../../../common/frontend/src/components' 

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const { isOpen } = toRefs(props)
const emits = defineEmits(["close", "confirm"])

const isHadoopChecked = ref<boolean>(false)
const isPrometheusChecked = ref<boolean>(false)
const isGrafanaChecked = ref<boolean>(false)

const updateHadoop = (val: boolean) => isHadoopChecked.value = val
const updatePrometheus = (val: boolean) => isPrometheusChecked.value = val
const updateGrafana = (val: boolean) => isGrafanaChecked.value = val

const cancel = () => emits("close")
const confirm = () => emits(
  "confirm",
  {
    hadoop: isHadoopChecked.value,
    prometheus: isPrometheusChecked.value,
    grafana: isGrafanaChecked.value
  }
)

</script>