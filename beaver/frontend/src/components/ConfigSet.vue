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
          <DialogPanel class="rounded-md max-w-[80%] relative flex flex-col bg-white shadow-lg pt-5 pb-10 px-6">
            <DialogTitle
              class="text-center mb-3"
            >
              <p class="mb-4 text-lg font-medium text-gray-900">K8S 主要環境設定與選擇相關服務</p>
              <p class="text-sm text-gray-500">請選定要佈署的資料叢集服務</p>
              <p class="text-sm text-gray-500 mb-6">(若您不確定這些值，請跟您的 K8S 管理員聯繫)</p>
            </DialogTitle>
            <DialogDescription class="w-full m-auto mb-6 flex justify-center items-center">
              <div class="w-[92%] mb-4 flex justify-between">
                <div class="flex flex-col mx-1.5 w-1/2">
                  <div class="py-2 px-3 border border-gray-300 shadow-sm rounded-md text-left mb-2.5">
                    <div class="flex justify-between items-start mb-1">
                      <p class="text-xs font-medium text-gray-900 mb-1">命名空間 Namespace</p>
                      <Tooltips>
                        <template #tooltipsContent>
                          <p>
                            命名空間用於將一個 K8s 集群<br />
                            劃分為多個獨立的虛擬子集，<br />
                            可用於隔離和管理 不同應用、<br />
                            環境或團隊的資源。
                          </p>
                        </template>
                      </Tooltips>
                    </div>
                    <TextInput
                      class="w-full !max-w-full"
                      :defVal="mainStore.configurationRes.namespace"
                      :isError="mainStore.configurationRes.errors.namespace?.isError"
                      :errorMessage="mainStore.configurationRes.errors.namespace?.errorRes"
                      @changed="mainStore.updateConfigurationResNamespace"
                    />
                  </div>
                  <div>
                    <div class="py-2 px-3 border border-gray-300 shadow-sm rounded-md text-left">
                      <div class="flex justify-between items-start mb-1">
                        <p class="text-xs font-medium text-gray-900 mb-1">叢集名稱 Domain Name</p>
                        <Tooltips>
                          <template #tooltipsContent>
                            <p>
                              應用程序的網域名或主機名<br />
                              使用網域名，您可以配置自定義的應用<br />
                              程序路由，同時還支持負載均衡、提高<br />
                              可用性。
                            </p>
                          </template>
                        </Tooltips>
                      </div>
                      <TextInput
                        class="w-full !max-w-full"
                        :defVal="mainStore.configurationRes.domain"
                        :isError="mainStore.configurationRes.errors.domain?.isError"
                        :errorMessage="mainStore.configurationRes.errors.domain?.errorRes"
                        @changed="mainStore.updateConfigurationResDomain"
                      />
                    </div>
                  </div>
                </div>


                <div class="flex flex-col mx-1.5 w-1/2 border border-gray-300 rounded-md shadow-sm">
                  <div class="py-2 px-3 text-left">
                    <div class="flex justify-between items-start mb-1">
                      <p class="text-xs font-medium mb-1 flex flex-col">
                        <span class="text-gray-900">映像檔位置 Reference Image Stream</span>
                        <span class="text-gray-500">叢集內部會從這個地方抽取 image</span>
                      </p>
                      <Tooltips>
                        <template #tooltipsContent>
                          <p>
                            一個映像串流以及相關的標籤提供了在<br />
                            容器平台內引用容器映像的<br />
                            抽象方法。透過映像串流和標籤，您可<br />
                            以查看可用的映像，確保您使用的是您<br />
                            所需的特定映像，即使存儲庫中的映像<br />
                            發生變化。
                          </p>
                        </template>
                      </Tooltips>
                    </div>
                    <Textarea
                      class="w-full !max-w-full"
                      :defVal="mainStore.configurationRes.referenceImageStream"
                      :isError="mainStore.configurationRes.errors.referenceImageStream?.isError"
                      :errorMessage="mainStore.configurationRes.errors.referenceImageStream?.errorRes"
                      @changed="mainStore.updateConfigurationResReferenceImageStream"
                    />
                  </div>
                  <div class="py-2 px-3 text-left">
                    <div class="flex justify-between items-start mb-1">
                      <p class="text-xs font-medium mb-1 flex flex-col">
                        <span class="text-gray-900">映像檔秘密 Image Pull Secrets (非必填)</span>
                        <span class="text-gray-500">抽取映像檔所需要提供的密鑰</span>
                      </p>
                      <Tooltips>
                        <template #tooltipsContent>
                          <p>
                            用於在容器化環境中認證和訪問私有容<br />
                            器映像存儲庫的憑證，確保容器映像的<br />
                            安全存取。
                          </p>
                        </template>
                      </Tooltips>
                    </div>
                    <Textarea
                      class="w-full !max-w-full"
                      :defVal="mainStore.configurationRes.imagePullSecrets"
                      @changed="mainStore.updateConfigurationResImagePullSecrets"
                    />
                  </div>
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
                :class="[mainStore.configurationIsPass ? 'bg-yellow-700' : 'bg-gray-500 pointer-events-none']"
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

import { TextInput, Tooltips, Textarea } from '../../../../common/frontend/src/components'
import { useBeaverStore } from '../store'

const mainStore = useBeaverStore()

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
