<template>
    <TransitionRoot appear :show="props.isOpen" as="template">
        <Dialog as="div" @close="closeModal" class="relative z-10">
            <TransitionChild as="template" enter="duration-300 ease-out" enter-from="opacity-0" enter-to="opacity-100"
                leave="" leave-from="opacity-100" leave-to="opacity-0">
                <div class="fixed inset-0 bg-black bg-opacity-25" />
            </TransitionChild>

            <div class="fixed inset-0 overflow-y-auto">
                <div class="flex min-h-full items-center justify-center p-4 text-center">
                    <TransitionChild as="template" enter="duration-300 ease-out" enter-from="opacity-0 scale-95"
                        enter-to="opacity-100 scale-100" leave="duration-200 ease-in" leave-from="opacity-100 scale-100"
                        leave-to="opacity-0 scale-95">
                        <DialogPanel
                            class="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                            <CheckCircleIcon class="w-8 text-green-600"></CheckCircleIcon>
                            <DialogTitle as="h3" class="text-lg font-medium leading-6 text-gray-900">
                                {{ isSaveCompleted ? "儲存成功" : "儲存文件到 Data Studio" }}
                            </DialogTitle>
                            <div class="w-full h-full" v-if="!isSaveCompleted">
                                <div class="mt-2">
                                    <p class="text-sm text-gray-500">
                                        之後可以在 Jupyte Notebook 之中使用
                                    </p>
                                    <p class="text-xs text-gray-400">
                                       ( {{ props.docId }} )
                                    </p>
                                </div>
    
                                <div class="mt-2">
                                    <label for="description" class="block text-sm font-medium leading-6 text-gray-500">註解 (最多 {{
                                        MAX_NUM_CHAR }} 個文字)</label>
                                    <div class="mt-2">
                                        <textarea v-model="docDescription" v-bind:disabled="isSaving" rows="1" name="description" id="description" v-bind:maxlength="MAX_NUM_CHAR"
                                            class="disabled:opacity-50 text-3xl block w-full rounded-md border-0 px-2 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                                    </div>
                                </div>
    
                                <div class="mt-4 flex flex-row justify-end">
                                    <button type="button"
                                        class="disabled:opacity-10 mr-2 border border-gray-300 text-sm py-2 w-1/4 shadow-sm rounded-md text-gray-700 bg-white"
                                        v-bind:disabled="isSaving"
                                        @click="closeModal">
                                        取消
                                    </button>
                                    <button type="button" v-bind:disabled="isSaving"
                                        class="disabled:opacity-25 border border-gray-300 text-sm mx-3 py-2 w-1/4 shadow-sm rounded-md text-gray-700 bg-sky-400"
                                        @click="triggerSave">
                                        {{ saveButtonLabel }}
                                    </button>
                                </div>
                            </div>

                            <div class="w-full h-full" v-if="isSaveCompleted">
                                <p class="text-sm text-gray-500 mb-12">您現在可以到專案紀錄的列表, 查看結果</p>

                                <div class="mt-4 flex flex-row justify-end">
                                    <button type="button" v-bind:disabled="isSaving"
                                        class="disabled:opacity-25 border border-gray-300 text-sm mx-3 py-2 w-1/4 shadow-sm rounded-md text-gray-700 bg-sky-400"
                                        @click="navigateToDocList">
                                        前往列表
                                    </button>
                                    <button type="button"
                                        class="disabled:opacity-10 mr-2 border border-gray-300 text-sm py-2 w-1/4 shadow-sm rounded-md text-gray-700 bg-white"
                                        v-bind:disabled="isSaving"
                                        @click="closeModal">
                                        關閉
                                    </button>
                                    
                                </div>
                            </div>
                        </DialogPanel>
                    </TransitionChild>
                </div>
            </div>
        </Dialog>
    </TransitionRoot>
</template>
  
<script setup lang="ts">
import { computed, ref, toRefs } from 'vue'
import {
    TransitionRoot,
    TransitionChild,
    Dialog,
    DialogPanel,
    DialogTitle,
} from '@headlessui/vue'

import { CheckCircleIcon } from '@heroicons/vue/outline';

import { useAuthStore } from '../../store/auth'
import { useTumblebugStore } from '../../store/index';

type Props = {
    isOpen: boolean,
    docId: string
}

const props = defineProps<Props>()
const emits = defineEmits(['close', 'open', 'navigateToList'])
const userStore = useAuthStore()
const mainStore = useTumblebugStore()
const MAX_NUM_CHAR: number = 20
const isSaving = ref<boolean>(false)
const docDescription = ref<string>("")
const isSaveCompleted = ref<boolean>(false)
const saveButtonLabel = computed(() => isSaving.value ? "儲存中..." : "確認儲存")

async function closeModal() {
    emits('close')
    isSaveCompleted.value = isSaving.value = false;
}

function navigateToDocList() {
    emits('close')
    emits('navigateToList')
    isSaveCompleted.value = isSaving.value = false;
}

async function triggerSave() {
    isSaving.value = true;
    const result = await userStore.saveUserDoc(props.docId, docDescription.value)
    if(!result){
        mainStore.displayNotification(true, "alert", "儲存失敗了", true, 3000);
        isSaving.value = false;
        return;
    }
    mainStore.displayNotification(true, "normal", "儲存成功", true, 5000);
    mainStore.refreshUserDocs()
    isSaving.value = false;
    isSaveCompleted.value = true
    docDescription.value = ""
}
</script>
  