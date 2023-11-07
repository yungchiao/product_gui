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

    <div class="fixed inset-0">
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
          <DialogPanel class="rounded-md w-[60rem] max-h-[72vh] relative flex flex-col bg-white shadow-lg py-8 px-6">
            <DialogDescription class="overflow-y-auto mb-6">
              <div class="flex items-center justify-center mb-8">
                <div class="w-max h-[1px] bg-gray-300"></div>
                <div
                  class="min-w-[20%] text-lg font-medium flex items-center"
                  :class="[mainStore.dataStreamEventNameIsError ? 'text-alert' : 'text-gray-900']"
                >
                  <ExclamationTriangleIcon
                    v-if="mainStore.dataStreamEventNameIsError"
                    class="w-5 h-5 mr-3"
                  />
                  <p>串流設定預覽 - {{ dataStreamEventName }}</p>
                </div>
                <div class="w-max h-[1px] bg-gray-300"></div>
              </div>

              <div class="flex justify-center mb-20">
                <div class="text-left w-[45%]">
                  <div
                    class="text-lg font-medium mb-4 flex items-center"
                    :class="[(mainStore.hasErrorInSourceItems || mainStore.getSourceTemplateItems.length === 0) ? 'text-alert' : '']"
                  >
                    <ExclamationTriangleIcon
                      v-if="mainStore.hasErrorInSourceItems || mainStore.getSourceTemplateItems.length === 0"
                      class="w-5 h-5 mr-3"
                    />
                    <p>Event Sources</p>
                  </div>
                  <div v-for="(item, idx) in mainStore.getDataStreamSourceList">
                    <div>
                      <div
                        class="text-lg font-semibold"
                        :class="[item.hasError ? 'text-alert' : 'text-gray-900']"
                      >
                        {{ item.name }}
                        <span class="text-sm text-gray-400">{{ `<${item.kind}>` }}</span>
                      </div>
                      <div class="mb-2" v-if="item.reviewTemplate.main">
                        <p
                          class="text-sm font-normal"
                          :class="[item.hasError ? 'text-alert' : '']"
                        >主要設定:</p>
                        <ul
                          class="
                            pl-7 inline-block list-disc
                            text-sm font-normal
                          "
                        >
                          <li
                            v-for="value, key in item.reviewTemplate.main"
                            :class="[item?.hasErrorKeys?.includes(key as any) ? 'text-alert' : 'text-gray-500']"
                          >
                            <span v-if="item?.hasErrorKeys?.includes(key as any)">(必填)</span>
                            {{ key }}: {{ value }}
                          </li>
                        </ul>
                      </div>
                      <div class="mb-2" v-if="item.reviewTemplate.checker">
                        <p class="text-sm font-normal">資料檢查:</p>
                        <ul
                          class="
                            pl-7 inline-block list-disc
                            text-sm font-normal text-gray-500
                          "
                        >
                          <li
                            v-for="value, key in item.reviewTemplate.checker"
                          >
                            {{ key }}: {{ value }}
                          </li>
                        </ul>
                      </div>
                      <div class="mb-2" v-if="item.reviewTemplate.extras">
                        <p class="text-sm font-normal">額外設定:</p>
                        <ul
                          class="
                            pl-7 inline-block list-disc
                            text-sm font-normal text-gray-500
                          "
                        >
                          <li
                            v-for="value, key in item.reviewTemplate.extras"
                          >
                            {{ key }}: {{ value }}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div
                      v-if="idx !== mainStore.getDataStreamSourceList.length - 1"
                      class="w-full h-[1px] bg-gray-200 my-5"
                    ></div>
                  </div>
                  <p
                    class="text-lg font-medium mb-4 flex items-center"
                    v-if="mainStore.getDataStreamSourceList.length === 0"
                  >請新增串流資料來源(Source)</p>
                </div>

                <div class="text-left w-[45%]">
                  <div
                    class="text-lg font-medium mb-4 flex items-center"
                    :class="[(mainStore.hasErrorInSinkItems || mainStore.getSinkTemplateItems.length === 0) ? 'text-alert' : '']"
                  >
                    <ExclamationTriangleIcon
                      v-if="mainStore.hasErrorInSinkItems || mainStore.getSinkTemplateItems.length === 0"
                      class="w-5 h-5 mr-3"
                    />
                    <p>Event Sinks</p>
                  </div>
                  <div v-for="(item, idx) in mainStore.getDataStreamSinkList">
                    <div>
                      <div
                        class="text-lg font-semibold"
                        :class="[item.hasError ? 'text-alert' : 'text-gray-900']"
                      >
                        {{ item.name }}
                        <span class="text-sm text-gray-400">{{ `<${item.kind}>` }}</span>
                      </div>
                      <div class="mb-2" v-if="item.reviewTemplate.main">
                        <p
                          class="text-sm font-normal"
                          :class="[item.hasError ? 'text-alert' : '']"
                        >主要設定:</p>
                        <ul
                          class="
                            pl-7 inline-block list-disc
                            text-sm font-normal text-gray-500
                          "
                        >
                          <li
                            v-for="value, key in item.reviewTemplate.main"
                            :class="[item?.hasErrorKeys?.includes(key as any) ? 'text-alert' : 'text-gray-500']"
                          >
                            <span v-if="item.hasErrorKeys?.includes(key as any)">(必填)</span>
                            {{ key }}: {{ value }}
                          </li>
                        </ul>
                      </div>
                      <div class="mb-2" v-if="item.reviewTemplate.checker">
                        <p class="text-sm font-normal">資料檢查:</p>
                        <ul
                          class="
                            pl-7 inline-block list-disc
                            text-sm font-normal text-gray-500
                          "
                        >
                          <li
                            v-for="value, key in item.reviewTemplate.checker"
                          >
                            {{ key }}: {{ value }}
                          </li>
                        </ul>
                      </div>
                      <div class="mb-2" v-if="item.reviewTemplate.extras">
                        <p class="text-sm font-normal">額外設定:</p>
                        <ul
                          class="
                            pl-7 inline-block list-disc
                            text-sm font-normal text-gray-500
                          "
                        >
                          <li
                            v-for="value, key in item.reviewTemplate.extras"
                          >
                            {{ key }}: {{ value }}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div
                      v-if="idx !== mainStore.getDataStreamSinkList.length - 1"
                      class="w-full h-[1px] bg-gray-200 my-5"
                    ></div>
                  </div>
                  <p
                    class="text-lg font-medium mb-4 flex items-center"
                    v-if="mainStore.getDataStreamSinkList.length === 0"
                  >請新增串流資料目的(Sink)</p>
                </div>
              </div>

              <div v-if="sourceCode !== ''">
                <p class="text-lg font-medium text-gray-900 mb-5">程式碼樣板 (Python Code)</p>
                <div class="w-11/12 mx-auto flex flex-col my-8">
                  <div class="h-96 w-full border-2 border-black px-4 py-4">
                    <div class="h-full overflow-scroll">
                      <pre class="language-python line-numbers">
                      <code>
                        <div data-cy="code-snippet-display" class="text-xs" v-html="code"></div>
                      </code>
                    </pre>
                    </div>
                  </div>
                </div>
              </div>
            </DialogDescription>
            <div class="w-full flex justify-center">
              <button
                  v-if="authStore.hasUserDocFeature"
                  class="border border-gray-300 text-sm mx-3 py-4 w-1/4 shadow-sm rounded-md text-gray-700 bg-sky-400"
                  @click="$emit('triggerSave')">儲存</button>
              <button
                @click="cancel"
                class="border border-gray-300 py-2 w-[10.5rem] rounded-md mx-1.5"
              >取消</button>
              <button
                @click="download"
                class="py-2 rounded-md w-[10.5rem] text-white mx-1.5"
                :class="[canGenerate ? 'bg-indigo-600' : 'bg-gray-500 pointer-events-none']"
              >下載</button>
            </div>
          </DialogPanel>
        </TransitionChild>
      </div>
    </div>
  </Dialog>

</TransitionRoot>
</template>

<script lang="ts" setup>
import Prism from 'prismjs';
import 'prismjs/components/prism-python'
import 'prismjs/themes/prism-solarizedlight.css'
import { toRefs, onBeforeMount, computed } from 'vue'
import {
  Dialog,
  DialogPanel,
  DialogDescription,
  TransitionRoot,
  TransitionChild
} from '@headlessui/vue'

import { useWhaleStore } from '../store'
import { useAuthStore } from '../store/auth'
import { ExclamationTriangleIcon } from '@heroicons/vue/24/solid'

onBeforeMount(() => {
  Prism.manual = true;
})

const mainStore = useWhaleStore()
const authStore = useAuthStore()

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  canGenerate: {
    type: Boolean,
    required: true
  },
  dataStreamEventName: {
    type: String,
    required: true
  }
})

const { isOpen, canGenerate } = toRefs(props)

const emits = defineEmits(["download", "cancel", "triggerSave"])
const download = () => emits("download")
const cancel = () => emits("cancel")

const sourceCode = computed(() => mainStore.exampleCode)
const code = computed(() => {
  if (!sourceCode.value) return

  try {
    const formattedCode = Prism.highlight(sourceCode.value, Prism.languages.py, "python")
    return formattedCode
  } catch (e: any) {
    console.error("unable to resolve the incoming codes.")
    return sourceCode.value
  }
})

</script>