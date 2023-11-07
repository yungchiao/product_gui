<template>
<div
  class="w-screen h-[92.7vh] bg-cover pl-[10vw] pt-[18vh]"
  :style="{ 'backgroundImage': `url(${whaleImg})` }"
>
  <div>
    <div class="text-white mb-8">
      <p class="text-6xl mb-4">Whale UI</p>
      <p class="text-3xl">協助您輕鬆設定 Whale 串流資料</p>
    </div>

    <div class="flex mb-16">
      <router-link
        to="/main/dataStreamView"
        class="bg-blue-700 flex items-center justify-center rounded-md shadow-xl text-white py-3 px-12 text-base font-medium mr-8"
        @click="mainStore.createNewSettings"
      >
        <DocumentPlusIcon class="w-5 mr-2" />
        <p>建立新 Whale 設定包</p>
      </router-link>
      <button
        @click="(e:any) => mainStore.uploadUserFile(e.file)"
        class="relative bg-gray-50 flex items-center justify-center rounded-md shadow-xl text-gray-700 py-3 px-5 text-base font-medium">
        <ArrowUpTrayIcon class="w-5 mr-2" />
        <p>編輯既有 Whale 設定包</p>
        <SingleFileUpload
          class="w-full h-full !absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          form-label=""
          extensions=""
          :onInputFile="onFileInput"
          :onInputFilter="onFileFilter"
          :onTriggerUpload="onTriggerUpload"
        />
      </button>
    </div>

    <div class="text-neutral-200 border-t border-t-white inline-block pt-4 mb-6">
      Whale 是 Lab 開發的串流資料處理框架，透過框架設計，您可以用<br />
      Spark DataFrame 撰寫資料邏輯，而不需擔心實際串流資料的流程。<br />
      透過 Whale UI，您可以使用視覺化介面設定：資料來源與目標，讓您專<br />
      注在資料商業邏輯
    </div>
    <div class="w-3/4">
      <UserDataList
        v-if="authStore.hasUserDocFeature"
        :headerCols="mainStore.lister.headerCols"
        :list="mainStore.listerfilterItems"
        :searchVal="mainStore.lister.searchVal"
        :sortedType="mainStore.lister.sortedType"
        :productColor="'text-blue-500'"
        @download="mainStore.downloadListerItem"
        @copy="mainStore.duplicateItem"
        @remove="onTryDeleting"
        @delete="mainStore.removeListerItem"
        @searchChanged="mainStore.listerSearch"
        @sort="mainStore.listerSort"
      />
      <ConfirmDeletingAction 
        :is-open="isConfirmActionVisible" 
        :is-in-progress="isDeletingInProgress"
        @close="isConfirmActionVisible = false"
        @confirm="onConfirmDeleting(confirmingItem)">
      </ConfirmDeletingAction>
    </div>
  </div>
</div>

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import whaleImg from '../../assets/whale.jpg'
import { DocumentPlusIcon, ArrowUpTrayIcon } from '@heroicons/vue/24/outline'
import { SingleFileUpload } from '../../../../../common/frontend/src/components'
import { UserDataList } from '../../../../../common/frontend/src/components/userDataList'
import ConfirmDeletingAction from '../ConfirmAction.vue'
import { useWhaleStore } from '../../store'
import { useAuthStore } from '../../store/auth'

const authStore = useAuthStore()
const mainStore = useWhaleStore()
const isUploading = ref<boolean>(false)
const isConfirmActionVisible = ref<boolean>(false)
let confirmingItem: unknown = null;
const isDeletingInProgress = ref<boolean>(false)

const onFileInput = async (newFile: any, oldFile: any) => {
  if (newFile && oldFile) {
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
    await handleFileUpload(newFile.file)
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

const onTryDeleting = (value: any) => {
  isConfirmActionVisible.value = true;
  confirmingItem = value;
}

const onConfirmDeleting = async (value: any) => {
  if(value == null ){
    throw new Error("item can not be null")
  }
  isDeletingInProgress.value = true;
  await mainStore.removeListerItem(value);
  confirmingItem = null;
  isConfirmActionVisible.value = false;
  isDeletingInProgress.value = false;

}
</script>

<style>
/** 改變upload元件的cursor屬性 **/
.file-uploads.file-uploads-html5 label {
    @apply cursor-pointer !important;
}
</style>
