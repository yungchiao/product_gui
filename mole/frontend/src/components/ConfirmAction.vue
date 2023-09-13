<template>
    <TransitionRoot appear :show="props.isOpen" as="template">
        <Dialog as="div" @close="emits('close')" class="relative z-10">
            <TransitionChild as="template" enter="duration-300 ease-out" enter-from="opacity-0" enter-to="opacity-100"
                leave="duration-200 ease-in" leave-from="opacity-100" leave-to="opacity-0">
                <div class="fixed inset-0 bg-black bg-opacity-25" />
            </TransitionChild>

            <div class="fixed inset-0 overflow-y-auto">
                <div class="flex min-h-full items-center justify-center p-4 text-center">
                    <TransitionChild as="template" enter="duration-300 ease-out" enter-from="opacity-0 scale-95"
                        enter-to="opacity-100 scale-100" leave="duration-200 ease-in" leave-from="opacity-100 scale-100"
                        leave-to="opacity-0 scale-95">
                        <DialogPanel
                            class="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                            <ExclamationCircleIcon class="w-8 text-red-600"></ExclamationCircleIcon>
                            <DialogTitle as="h3" class="text-lg font-medium leading-6 text-gray-900">
                                 確認刪除文件
                            </DialogTitle>
                            <div class="mt-2 mb-10">
                                <p class="text-sm text-gray-500">
                                    確認要刪除嗎? 這個動作無法回覆
                                </p>
                            </div>

                            <!-- <div class="mt-2">
                                <label for="description" class="block text-sm font-medium leading-6 text-gray-500"></label>
                                
                            </div> -->

                            <div class="mt-4 flex flex-row justify-end">
                                <button type="button" v-bind:disabled="props.isInProgress"
                                class="disabled:opacity-25 border border-gray-300 text-sm mx-3 py-1 w-1/4 shadow-sm rounded-md text-white bg-red-700 hover:bg-red-900"
                                @click="emits('confirm')">確認刪除</button>
                                <button type="button"
                                    class="disabled:opacity-10 mr-2 border border-gray-300 text-sm py-2 w-1/4 shadow-sm rounded-md text-gray-700 bg-white hover:bg-gray-200"
                                    v-bind:disabled="props.isInProgress"
                                    @click="emits('close')">
                                    取消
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
import {
    TransitionRoot,
    TransitionChild,
    Dialog,
    DialogPanel,
    DialogTitle,
} from '@headlessui/vue'
import { ExclamationCircleIcon } from '@heroicons/vue/24/solid';


type Props = {
    isOpen: boolean,
    isInProgress: boolean
}
const emits = defineEmits( ['close', 'confirm'])
const props = withDefaults( defineProps<Props>(), {
    isOpen: false,
    isInProgress: false
} );


</script>