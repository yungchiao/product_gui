<template>
    <ConfigSet :isOpen="mainStore.isOpenConfigSet" @confirm="mainStore.getEditorViewData"
        @close="mainStore.isOpenConfigSet = false" />

    <div class="isolate bg-white">
        <div class="pointer-events-none absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]">
            <svg class="relative left-[calc(50%-11rem)] -z-10 h-[21.1875rem] max-w-none -translate-x-1/2 rotate-[30deg] sm:left-[calc(50%-30rem)] sm:h-[42.375rem]"
                viewBox="0 0 1155 678">
                <path fill="url(#9b2541ea-d39d-499b-bd42-aeea3e93f5ff)" fill-opacity=".3"
                    d="M317.219 518.975L203.852 678 0 438.341l317.219 80.634 204.172-286.402c1.307 132.337 45.083 346.658 209.733 145.248C936.936 126.058 882.053-94.234 1031.02 41.331c119.18 108.451 130.68 295.337 121.53 375.223L855 299l21.173 362.054-558.954-142.079z" />
                <defs>
                    <linearGradient id="9b2541ea-d39d-499b-bd42-aeea3e93f5ff" x1="1155.49" x2="-78.208" y1=".177"
                        y2="474.645" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#0BA7C7" /> <!-- #92b0b4 -->
                        <stop offset="1" stop-color="#FFF680" />
                    </linearGradient>
                </defs>
            </svg>
        </div>

        <main>
            <div class="relative py-24 sm:py-32 lg:pb-10">
                <div class="mx-auto max-w-7xl px-6 lg:px-8">
                    <div class="mx-auto max-w-2xl text-center">
                        <h3 class="text-2xl font-bold tracking-tight text-gray-500 sm:text-4xl">歡迎使用</h3>
                        <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">Beaver Config Editor
                        </h1>
                        <p class="mt-6 text-lg leading-8 text-gray-600">
                            Beaver Config Editor 源自 Beaver 2.0 的工作流程；目的是協助您編輯日益複雜的叢集設定，
                            對於各種服務和應用程式的相互關係，用視覺呈現讓您快速理解，避免錯誤，透過簡單的操作介面，讓您可以快速產生叢集設定包，也能分享給其他人使用。
                        </p>
                        <div class="mt-10 flex items-center justify-center gap-x-6">
                            <button @click="mainStore.getConfigurationRes"
                                class="shadow-sm inline-flex items-center rounded-md border border-transparent 
                                        gap-4 
                                        bg-gradient-to-r 
                                        from-yellow-500 to-orange-700
                                        px-5 py-5 text-base font-medium leading-4
                                        border-gray-600 
                                        text-white shadow-sm 
                                        hover:from-yellow-500 hover:to-product-300
                                        focus:outline-none focus:ring-2 focus:ring-product-500 focus:ring-offset-2 shadow-xl">
                                <DocumentPlusIcon class="w-5 h-5 ml-2 -mr-1" aria-hidden="true" />
                                建立新叢集設定
                            </button>


                            <div class="whitespace-nowrap relative text-center inline-flex flex-nowrap place-items-center gap-2
                                    box-border rounded-md border border-transparent border-gray-600
                                    rounded-mdtext-base font-medium flex-row 
                                    text-gray-600 bg-white px-4 py-4 text-sm font-medium leading-4
                                    hover:bg-product-200 
                                    focus:outline-none focus:ring-2 focus:ring-product-500 focus:ring-offset-2 shadow-md">
                                <DocumentArrowUpIcon class="w-5 h-5"></DocumentArrowUpIcon>
                                上傳叢集設定(zip 壓縮檔)
                                <SingleFileUpload
                                    class="w-full h-full !absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                                    form-label="" extensions="" :onInputFile="onFileInput" :onInputFilter="onFileFilter"
                                    :onTriggerUpload="onTriggerUpload" />
                            </div>
                        </div>
                        <div class="mt-16 flow-root sm:mt-24">
                            <a href="http://beaver.cfhlab.studio"
                                class="text-gray-400 underline decoration-dashed underline-offset-4" target="_blank">Beaver
                                2.0 - 彈指即成的資料叢集建立工具</a>
                        </div>
                    </div>

                </div>
                <div
                    class="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
                    <svg class="relative left-[calc(50%+3rem)] h-[21.1875rem] max-w-none -translate-x-1/2 sm:left-[calc(50%+36rem)] sm:h-[42.375rem]"
                        viewBox="0 0 1155 678">
                        <path fill="url(#b9e4a85f-ccd5-4151-8e84-ab55c66e5aa1)" fill-opacity=".3"
                            d="M317.219 518.975L203.852 678 0 438.341l317.219 80.634 204.172-286.402c1.307 132.337 45.083 346.658 209.733 145.248C936.936 126.058 882.053-94.234 1031.02 41.331c119.18 108.451 130.68 295.337 121.53 375.223L855 299l21.173 362.054-558.954-142.079z" />
                        <defs>
                            <linearGradient id="b9e4a85f-ccd5-4151-8e84-ab55c66e5aa1" x1="1155.49" x2="-78.208" y1=".177"
                                y2="474.645" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#43B6CE" />
                                <stop offset="1" stop-color="#FFF680" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>
            </div>
        </main>
    </div>
</template>
    
<script setup lang="ts">
import { ref } from 'vue'
import { useBeaverStore } from '../../store'
import ConfigSet from '../ConfigSet.vue'
import { SingleFileUpload } from '../../../../../common/frontend/src/components'
import { DocumentPlusIcon, DocumentArrowUpIcon } from '@heroicons/vue/24/outline'

const mainStore = useBeaverStore()
const isUploading = ref<boolean>(false)
const onFileInput = async (newFile: any, oldFile: any) => {
    if (newFile && !oldFile) {
        // add
        console.log("add", newFile)
    }
    if (newFile && oldFile) {
        // update
        console.log("update", newFile)
    }
    if (!newFile && oldFile) {
        // remove
        console.log("remove", oldFile)
    }
    if (newFile) {
        isUploading.value = true
        await handleFileUpload(newFile)
        isUploading.value = false
    }
}
const onFileFilter = () => { }
const onTriggerUpload = (): void => { }

const handleFileUpload = async (fd: unknown) => {
    try {
        mainStore.displayNotification(false)
        const isOK = await mainStore.uploadUserFile(fd)

        if (isOK) {
            mainStore.displayNotification(true, "normal", "檔案已經成功載入", true, 3000)
        } else {
            mainStore.displayNotification(true, "alert", "很抱歉，無法載入這個檔案", true, 5000)
        }
    } catch (e: any) {
        mainStore.displayNotification(true, "alert", "很抱歉，無法載入這個檔案", true)
    }
}

</script>
    
<style>
/** 改變upload元件的cursor屬性 **/
.file-uploads.file-uploads-html5 label {
    @apply cursor-pointer !important;
}
</style>
    