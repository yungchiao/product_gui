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
              <p class="mb-4 text-lg font-medium text-gray-900">K8S 主要環境設定與選擇相關服務</p>
              <p class="text-sm text-gray-500">請選定要佈署的資料叢集服務</p>
              <p class="text-sm text-gray-500 mb-6">(若您不確定這些值，請跟您的 K8S 管理員聯繫)</p>
            </DialogTitle>
            <DialogDescription class="px-12 max-w-[25rem] m-auto">
              <div class="mb-4">
                <div class="py-2 px-3 border border-gray-300 shadow-sm rounded-md text-left">
                  <p class="text-xs mb-1">DOMAIN NAME</p>
                  <TextInput
                    class="w-full !max-w-full"
                    :defVal="beaver.configurationRes.domain"
                    :isError="beaver.configurationRes.errors.domain?.isError"
                    :errorMessage="beaver.configurationRes.errors.domain?.errorRes"
                    @changed="beaver.updateConfigurationResDomain"
                  />
                </div>
                <div class="py-2 px-3 border border-gray-300 shadow-sm rounded-md text-left my-4">
                  <p class="text-xs mb-1">NAMESPACE</p>
                  <TextInput
                    class="w-full !max-w-full"
                    :defVal="beaver.configurationRes.namespace"
                    :isError="beaver.configurationRes.errors.namespace?.isError"
                    :errorMessage="beaver.configurationRes.errors.namespace?.errorRes"
                    @changed="beaver.updateConfigurationResNamespace"
                  />
                </div>
                <div class="py-2 px-3 border border-gray-300 shadow-sm rounded-md text-left">
                  <p class="text-xs mb-1">REFERENCE IMAGE STREAM</p>
                  <TextInput
                    class="w-full !max-w-full"
                    :defVal="beaver.configurationRes.referenceImageStream"
                    :isError="beaver.configurationRes.errors.referenceImageStream?.isError"
                    :errorMessage="beaver.configurationRes.errors.referenceImageStream?.errorRes"
                    @changed="beaver.updateConfigurationResReferenceImageStream"
                  />
                </div>
              </div>
              <div>
                <div class="flex flex-col items-start mb-6">
                  <Checkbox
                    class="text-sm"
                    name="Hadoop"
                    checkedColor="bg-yellow-700"
                    :defVal="beaver.configuration.is_hadoop_enabled"
                    :isDisabled="!beaver.isK8sConnected"
                    @changed="beaver.updateConfigurationHadoop"
                  />
                  <p class="text-sm text-gray-500 ml-7 text-left">分散式的大數據資料分析系統</p>
                </div>
                <div class="flex flex-col items-start mb-6">
                  <Checkbox
                    class="text-sm"
                    name="Prometheus"
                    checkedColor="bg-yellow-700"
                    :defVal="beaver.configuration.is_prometheus_enabled"
                    :isDisabled="!beaver.isK8sConnected"
                    @changed="beaver.updateConfigurationPrometheus"
                  />
                  <p class="text-sm text-gray-500 ml-7 text-left">資料叢集的監控服務</p>
                </div>
                <div class="flex flex-col items-start mb-6">
                  <Checkbox
                    class="text-sm"
                    name="Grafana"
                    checkedColor="bg-yellow-700"
                    :defVal="beaver.configuration.is_grafana_enabled"
                    :isDisabled="!beaver.isK8sConnected"
                    @changed="beaver.updateConfigurationGrafana"
                  />
                  <p class="text-sm text-gray-500 ml-7 text-left">資料叢集的觀測與視覺顯示服務</p>
                </div>
              </div>
            </DialogDescription>
            <div class="w-full flex justify-between">
              <button @click="cancel" 
              class="w-[19.5rem] text-sm border border-gray-300 
              hover:bg-gray-300
              rounded py-2 mr-1.5">取消</button>
              <button
                @click="confirm"
                class="w-[19.5rem] text-sm rounded py-2 text-white ml-1.5 duration-300
                hover:bg-product-900"
                :class="[beaver.configurationIsPass ? 'bg-yellow-700' : 'bg-gray-500 pointer-events-none']"
              >
                確認
              </button>
            </div>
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

import { Checkbox, TextInput } from '../../../../common/frontend/src/components'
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
const cancel = () => emits("close")
const confirm = () => emits("confirm")

</script>
