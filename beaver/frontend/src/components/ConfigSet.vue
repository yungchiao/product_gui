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
          <DialogPanel class="rounded-md max-w-[43rem] relative flex flex-col bg-white shadow-lg pt-5 pb-10 px-6">
            <DialogTitle
              class="text-center mb-3"
            >
              <p class="mb-4 text-lg font-medium text-gray-900">k8s 主要設定與相關服務</p>
              <p class="text-sm text-gray-500 mb-6">請選定資料叢集的服務</p>
            </DialogTitle>
            <DialogDescription class="px-12 max-w-[25rem] m-auto">
              <div class="mb-4">
                <div class="py-2 px-3 border border-gray-300 shadow-sm rounded-md text-left">
                  <p class="text-xs">domain name</p>
                  <p class="text-base text-gray-500">{{ beaver.configuration.domain }}</p>
                </div>
                <div class="py-2 px-3 border border-gray-300 shadow-sm rounded-md text-left my-4">
                  <p class="text-xs">namespace</p>
                  <p class="text-base text-gray-500">{{ beaver.configuration.namespace }}</p>
                </div>
                <div class="py-2 px-3 border border-gray-300 shadow-sm rounded-md text-left">
                  <p class="text-xs">reference image stream</p>
                  <p class="text-base text-gray-500">{{ beaver.configuration.referenceImageStream }}</p>
                </div>
              </div>
              <div>
                <div class="flex flex-col items-start mb-6">
                  <Checkbox
                    class="text-sm"
                    name="Hadoop"
                    checkedColor="bg-yellow-700"
                    :defVal="isHadoopChecked"
                    :isDisabled="!beaver.isK8sConnected"
                    @changed="updateHadoop"
                  />
                  <p class="text-sm text-gray-500 ml-7 text-left">分散式的大數據資料分析系統</p>
                </div>
                <div class="flex flex-col items-start mb-6">
                  <Checkbox
                    class="text-sm"
                    name="Prometheus"
                    checkedColor="bg-yellow-700"
                    :defVal="isPrometheusChecked"
                    :isDisabled="!beaver.isK8sConnected"
                    @changed="updatePrometheus"
                  />
                  <p class="text-sm text-gray-500 ml-7 text-left">資料叢集的監控服務</p>
                </div>
                <div class="flex flex-col items-start mb-6">
                  <Checkbox
                    class="text-sm"
                    name="Grafana"
                    checkedColor="bg-yellow-700"
                    :defVal="isGrafanaChecked"
                    :isDisabled="!beaver.isK8sConnected"
                    @changed="updateGrafana"
                  />
                  <p class="text-sm text-gray-500 ml-7 text-left">資料叢集的觀測與視覺顯示服務</p>
                </div>
              </div>
            </DialogDescription>
            <div class="w-full flex justify-between">
              <button @click="cancel" class="w-[19.5rem] text-sm border border-gray-300 rounded py-2 mr-1.5">取消</button>
              <button @click="confirm" class="w-[19.5rem] text-sm bg-yellow-700 rounded py-2 text-white ml-1.5">確認</button>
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
import { useBeaverStore } from '../store'

const beaver = useBeaverStore()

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
    is_hadoop_enabled: isHadoopChecked.value,
    is_prometheus_enabled: isPrometheusChecked.value,
    is_grafana_enabled: isGrafanaChecked.value
  }
)

</script>