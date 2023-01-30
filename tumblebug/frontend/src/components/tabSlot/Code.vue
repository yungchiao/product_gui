<template>
  <TransitionRoot :show="isOpen" as="template">
    <Dialog as="div">
      <TransitionChild as="template" enter="duration-300 ease-out" enter-from="opacity-0" enter-to="opacity-100"
        leave="duration-200 ease-in" leave-from="opacity-100" leave-to="opacity-0">
        <div class="fixed inset-0 bg-black bg-opacity-25" />
      </TransitionChild>

      <div class="fixed inset-0">
        <div class="flex h-screen items-center justify-center text-center">
          <TransitionChild as="template" enter="duration-300 ease-out" enter-from="opacity-0" enter-to="opacity-100"
            leave="duration-200 ease-in" leave-from="opacity-100" leave-to="opacity-0">
            <DialogPanel
              class="max-h-[720px] overflow-y-auto h-3/4 w-1/2 relative flex flex-col rounded-lg bg-white shadow-lg p-6">
              <DialogTitle class="flex flex-col items-center">
                <div class="mb-5 flex justify-center items-center w-12 h-12 bg-product-100 rounded-full">
                  <CheckIcon class="w-6 h-5 text-product-600" />
                </div>
                <p class="text-lg font-medium leading-6 text-gray-900">產生成功</p>
              </DialogTitle>

              <DialogDescription>
                <div class="w-11/12 mx-auto flex flex-col my-8">
                  <div class="h-96 w-full border-2 border-black px-4 py-4" v-if="sourceCode !== ''">
                    <div class="h-full overflow-scroll">
                      <pre class="language-python line-numbers">
                      <code>
                        <div data-cy="code-snippet-display" class="text-xs" v-html="code"></div>
                      </code>
                    </pre>
                    </div>
                  </div>
                </div>
              </DialogDescription>

              <div class="flex w-full" v-if="sourceCode !== ''">
                <button class="border border-gray-300 text-sm py-4 w-1/3 shadow-sm rounded-md text-gray-700 bg-white"
                  @click="closeDailog">關閉</button>
                <button v-if="isGitEnabled"
                  class="border border-gray-300 text-sm mx-3 py-4 w-1/3 shadow-sm rounded-md text-gray-700 bg-lime-400"
                  @click="saveCode">儲存</button>
                <button
                  class="border border-gray-300 text-sm mx-3 py-4 w-1/3 shadow-sm rounded-md text-gray-700 bg-lime-400"
                  @click="downloadCode">下載</button>
                <button class="border border-gray-300 text-sm py-4 w-1/3 shadow-sm rounded-md bg-emerald-800 text-white"
                  :class="{ 'text-lime-400': isCopySuccess }" @click="copyCode">
                  <p v-if="!isCopySuccess">複製到剪貼簿</p>
                  <p v-else>複製成功</p>
                </button>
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
import { computed, ref, onBeforeMount, toRefs, onMounted } from 'vue'
import { useTumblebugStore } from '../../store'
import { useRemoteStorage } from '../../store/storage'
import { useAuthStore } from '../../store';
import useClipboard from 'vue-clipboard3'
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  DialogDescription,
  TransitionRoot,
  TransitionChild
} from '@headlessui/vue'
import { CheckIcon } from '@heroicons/vue/solid'
import { storeToRefs } from 'pinia';

onBeforeMount(() => {
  Prism.manual = true;
})

onMounted(() => {
  remoteStorage.getCodeSnippets()
})

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emits = defineEmits(["isOpen"])

const { isOpen } = toRefs(props)
const tumblebug = useTumblebugStore()
const remoteStorage = useRemoteStorage()
const authStore = useAuthStore()
const { features } = storeToRefs(authStore)
const isGitEnabled = computed(() => features.value.includes('git'))
const { toClipboard } = useClipboard()

const sourceCode = computed(() => tumblebug.sourceCode)
const sourceCodeId = computed(() => tumblebug.sourceCodeId)
const closeDailog = () => emits("isOpen", false)

const code = computed(() => {
  if (!sourceCode.value) return

  try {
    const formattedCode = Prism.highlight(tumblebug.sourceCode, Prism.languages.py, 'python')
    return formattedCode;
  } catch (e: any) {
    console.error("unable to resolve the incoming codes.")
    return sourceCode.value;
  }
})

const downloadCode = async () => {
  await tumblebug.getDownloadFile(sourceCodeId.value)
}

const isCopySuccess = ref<boolean>(false)
const copyCode = async () => {
  try {
    await toClipboard(sourceCode.value)
    isCopySuccess.value = true
  } catch (e) {
    console.error("copy error", e)
  }

  setTimeout(() => {
    isCopySuccess.value = false
  }, 1000)
}

const saveCode = async () => {
  tumblebug.displayNotification(true, "normal", "正在儲存...")
  await remoteStorage.saveCodeSnippet(sourceCodeId.value)
  setTimeout(() => {
    tumblebug.displayNotification(false, "normal", "儲存完成")
  }, 2000)
  remoteStorage.getCodeSnippets()
}

</script>
