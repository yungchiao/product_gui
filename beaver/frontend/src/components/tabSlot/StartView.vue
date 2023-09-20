<template>
<ConfigSet
  :isOpen="mainStore.isOpenConfigSet"
  @confirm="mainStore.getEditorViewData"
  @close="mainStore.isOpenConfigSet = false"
/>

<div class="px-28 py-28 flex overflow-auto h-[86vh]">
  <div class="flex justify-between">
    <div>
      <button
        @click="mainStore.getConfigurationRes"
        class="
          box-border border border-gray-700
          rounded-md text-base font-medium text-white
          bg-yellow-700 px-5 py-3 mb-[14rem]"
        >
          建立新叢集設定
      </button>

      <div
        class="
          whitespace-nowrap relative text-center
          box-border border border-yellow-900
          rounded-md	text-base font-medium
          text-blue-800 bg-blue-50 px-5 py-3"
      >
        上傳叢集設定<br />(zip 壓縮檔)
        <SingleFileUpload
          class="w-full h-full !absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          form-label=""
          extensions=""
          :onInputFile="onFileInput"
          :onInputFilter="onFileFilter"
          :onTriggerUpload="onTriggerUpload"
        />
      </div>
    </div>

    <div class="flex flex-col w-[85%]">
      <div class="flex justify-between w-full mb-8">
        <div class="w-[45%]">
          <div class="mb-20 flex items-start">
            <div>
              <p class="mb-2 text-lg font-medium text-gray-900">關於叢集設定</p>
              <div class="text-sm text-gray-500">
                <p class="mb-5">
                  設計您在 K8S 叢集需要的各項服務的版本，網路設定，和各項應用程式的細節環境定義，例如：需要的
                  實體數量，敏感資料的儲存等等。
                </p>
                <p>
                  Beaver 會讀取您的設定，部署需要的服務並且串連好之間的網路關係，讓您輕鬆地建構和關閉一個資料叢集
                </p>
              </div>
              <div class="w-full border border-gray-200 mt-12"></div>
            </div>
          </div>
          <div>
            <div class="flex items-start">
              <div>
                <p class="mb-2 text-lg font-medium text-gray-900">編輯既有的叢集設定</p>
                <p class="text-sm text-gray-500">您可以上傳之前 Beaver 的設定檔案集合，讓 GUI 協助您編輯</p>
                <div class="w-full border border-gray-200 mt-12"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="w-[1px] h-full bg-black"></div>

        <div class="w-[45%]">
          <div>
            <p class="mb-2 text-lg font-medium text-gray-900">歡迎來到 Beaver GUI</p>
            <div class="text-sm text-gray-500">
              <p class="mb-5">
                Beaver (http://beaver.cfhlab.studio)是一個簡單好用的叢集建置工具，為了讓系統工程師能夠輕鬆地架設複雜、彈性的資料叢集。
              </p>
              <p>
                Beaver GUI 協助您了解 Beaver 的設計概念，與設定檔的編輯和下載，方便您查找複雜的設定文件和定義， 能快速上手 Beaver 工具
              </p>
            </div>
            <div class="w-full border border-gray-200 mt-12 mb-7"></div>
          </div>
        </div>
      </div>

      <div class="-ml-[4rem]">
        <img src="../../assets/beaver-pic-gui-overview.png" alt="beaver-pic-gui">
      </div>
    </div>
  </div>
</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useBeaverStore } from '../../store'
import ConfigSet from '../ConfigSet.vue'
import { SingleFileUpload } from '../../../../../common/frontend/src/components'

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
const onFileFilter = () => {}
const onTriggerUpload = (): void => {}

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
