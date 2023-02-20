<template>
    <TransitionRoot as="template" :show="props.isOpen">
        <Dialog as="div" class="relative z-10" @close="emits('close')">
            <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0" enter-to="opacity-100"
                leave="ease-in duration-200" leave-from="opacity-100" leave-to="opacity-0">
                <div class="fixed inset-0 bg-gray-700 bg-opacity-90 transition-opacity" />
            </TransitionChild>

            <div class="fixed inset-0 z-100 overflow-y-auto">
                <div class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                    <TransitionChild as="template" enter="ease-out duration-300"
                        enter-from="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                        enter-to="opacity-100 translate-y-0 sm:scale-100" leave="ease-in duration-200"
                        leave-from="opacity-100 translate-y-0 sm:scale-100"
                        leave-to="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95">
                        <DialogPanel
                            class="relative transform overflow-hidden rounded-lg bg-white px-4 pt-5 pb-4 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-sm sm:p-6">
                            <div>
                                <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                                    <CheckIcon class="h-6 w-6 text-green-600" aria-hidden="true" />
                                </div>
                                <div class="mt-3 text-center sm:mt-5">
                                    <DialogTitle as="h3" class="text-base font-medium leading-6 text-gray-900">檔案下載網址 (zip)
                                    </DialogTitle>
                                    <div class="mt-2 flex flex-row gap-2">
                                        <p
                                            class="w-full text-sm p-2 bg-gray-100 text-gray-500 flex-1 border rounded-md border-gray-200 shadow-sm truncate">
                                            {{ props.url }}</p>
                                        <button type="button"
                                            class="inline-flex items-center rounded-md border border-transparent bg-yellow-200 px-3 py-2 text-sm font-medium leading-4 text-gray shadow-sm hover:bg-product-500 focus:outline-none focus:ring-2 focus:ring-product-500 focus:ring-offset-2"
                                            @click="urlCopier.copy(url)">
                                            <DocumentDuplicateIcon class="-ml-0.5 mr-2 h-4 w-4" aria-hidden="true" />
                                            {{ isUrlCopied ? "Copied" : "Copy" }}
                                        </button>
                                    </div>
                                </div>
                                <div class="mt-3 text-center sm:mt-5">
                                    <DialogTitle as="h3" class="text-base font-medium leading-6 text-gray-900">下載檔案 (zip) 並解壓縮的指令
                                    </DialogTitle>
                                    <div class="mt-2 flex flex-row gap-2">
                                        <p
                                            class="w-full text-sm p-2 bg-gray-100 text-gray-500 flex-1 border rounded-md border-gray-200 shadow-sm truncate">
                                            {{ props.snippet }}</p>
                                        <button type="button"
                                            class="inline-flex items-center rounded-md border border-transparent bg-yellow-200 px-3 py-2 text-sm font-medium leading-4 text-gray shadow-sm hover:bg-product-500 focus:outline-none focus:ring-2 focus:ring-product-500 focus:ring-offset-2"
                                            @click="snippetCopier.copy(snippet)">
                                            <DocumentDuplicateIcon class="-ml-0.5 mr-2 h-4 w-4" aria-hidden="true" />
                                            {{ isSnippetCopied ? "Copied" : "Copy" }}
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div class="mt-5 sm:mt-6">
                                <button type="button"
                                    class="inline-flex w-full justify-center rounded-md border border-transparent bg-product-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-product-700 focus:outline-none focus:ring-2 focus:ring-product-500 focus:ring-offset-2 sm:text-sm"
                                    @click="emits('close')">關閉</button>
                            </div>
                        </DialogPanel>
                    </TransitionChild>
                </div>
            </div>
        </Dialog>
</TransitionRoot>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from '@headlessui/vue'
import { DocumentDuplicateIcon, CheckIcon } from '@heroicons/vue/24/outline'
import { useClipboard } from '@vueuse/core'
const url = computed(() => props.url)

const snippet = computed(() => props.snippet)
const urlCopier = useClipboard({ source: url, read: true })
const snippetCopier = useClipboard({ source: snippet })
const isUrlCopied = computed(() => urlCopier.copied.value)
const isSnippetCopied = computed(() => snippetCopier.copied.value)


const props = defineProps({
    isOpen: {
        type: Boolean,
        default: false
    },
    url: {
        type: String,
        default: ''
    },
    snippet: {
        type: String,
        default: ""
    }
})

const emits = defineEmits(['close'])

</script>