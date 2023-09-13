<template>
<div>
  <div class="w-full flex items-start flex-col">
    <div class="w-2/3">
      <div class="mb-6">
        <p class="font-medium text-xl mb-1">建立 新的Tumblebug 專案</p>
        <p class="font-normal	text-sm text-gray-500">歡迎使用 Tumblebug UI! 透過 UI 可以輕鬆直覺地產生程式碼，供您下載/貼上，省下您撰寫程式碼的時間</p>
      </div>
      <div class="w-full relative pr-4 mb-4">
        <p class="font-bold text-gray-700 text-l pb-1">
          <Required /> 您的專案名稱
        </p>

        <input type="text" v-model="tumblebug.projectName" @input="onNameChange"
          class="max-w-lg pl-2 h-10 outline-none border border-1 border-gray-500 
          text-left w-full focus:ring-product-500 shadow 
          focus:border-product-500 sm:max-w-xs sm:text-l border-gray-300 rounded-md"
          :class="{ 'border-red-500': tumblebug.errors.projectName.isError }" placeholder="專案名稱"
          data-cy="projectNameInput" />
        <div class="text-alert text-xs mt-0.5" v-if="tumblebug.errors.projectName.isError">
          <p class="w-full">此欄位必填。請輸入英文、中文、數字、底線符號(_)、連結符號(-)，長度限制3~100</p>
        </div>

      </div>
      <div class="pt-8">
        <p class="font-normal text-gray-700 text-sm pb-1">或上傳之前建立的 Python 原始碼 (*.py)</p>


        <div class="mt-1">
          <div @dragenter.prevent="onDragEnter" @dragover.prevent="onDragOver" @dragleave.prevent="onDragLeave"
            @drop.prevent="onDrop"
            class="max-w-lg flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md"
            v-bind:class="{ 'bg-product-300': isDragging }">
            <div class="space-y-1 text-center">
              <PhotographIcon class="mx-auto h-12 w-12 text-gray-400"></PhotographIcon>

              <div class="flex text-sm text-gray-600">
                <label for="file-upload"
                  class="relative cursor-pointer bg-white rounded-md font-medium text-product-600 hover:text-product-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-product-500">
                  <!-- <span>上傳檔案</span>
                  <input id="file-upload" name="file-upload" type="file" class="sr-only" /> -->
                  <SingleFileUpload ref="uploaderInstance" form-label="選擇之前的檔案" extensions="py"
                    :onInputFile="onFileInput" :onInputFilter="onFileFilter" :onTriggerUpload="onTriggerUpload">
                  </SingleFileUpload>


                </label>
                <p class="pl-2">或拖放檔案到這裡 </p>
              </div>
              <p class="text-xs text-gray-500">Python 檔案，最多 10 MB 大</p>
            </div>
          </div>
          <LoadingIndicator :is-visible="isUploading"></LoadingIndicator>
        </div>

      </div>
    </div>
  </div>

  <hr class="my-7" />

  <UserDataList
    v-if="authStore.hasUserDocFeature"
    :headerCols="tumblebug.lister.headerCols"
    :list="tumblebug.listerfilterItems"
    :searchVal="tumblebug.lister.searchVal"
    :sortedType="tumblebug.lister.sortedType"
    :productColor="'text-product-500'"
    @download="tumblebug.downloadListerItem"
    @copy="tumblebug.duplicateItem"
    @remove="onTryDeleting"
    @searchChanged="tumblebug.listerSearch"
    @sort="tumblebug.listerSort"
  />
  <ConfirmDeletingAction 
    :is-open="isConfirmActionVisible" 
    :is-in-progress="isDeletingInProgress"
    @close="isConfirmActionVisible = false"
    @confirm="onConfirmDeleting(confirmingItem)">
  </ConfirmDeletingAction>
</div>
</template>

<script lang="ts" setup>
import { PhotographIcon } from '@heroicons/vue/outline';
import { ref } from '@vue/reactivity';
import { SingleFileUpload } from '../../../../common/frontend/src/components';
import LoadingIndicator from '../../../../common/frontend/src/components/LoadingIndicator.vue';
import { useTumblebugStore } from '../store';
import { useAuthStore } from '../store';
import Required from './Required.vue';
import { UserDataList } from '../../../../common/frontend/src/components/userDataList'
import ConfirmDeletingAction from './ConfirmAction.vue'


const tumblebug = useTumblebugStore()
const authStore = useAuthStore()

const uploaderInstance = ref(null);

const isDragging = ref<boolean>(false);
const isUploading = ref<boolean>(false);
const isConfirmActionVisible = ref<boolean>(false)
let confirmingItem: unknown = null;
const isDeletingInProgress = ref<boolean>(false)

const onNameChange = (e: any): void => {
  tumblebug.setProjectName(e.target.value);
}

const onTriggerUpload = (files: any, instance: any): void => {
}

const onFileInput = async (newFile: any, oldFile: any) => {
  if (newFile && !oldFile) {
    // add
    console.log('add', newFile);
  }
  if (newFile && oldFile) {
    // update
    console.log('update', newFile)
  }
  if (!newFile && oldFile) {
    // remove
    console.log('remove', oldFile)
  }

  if (newFile) {
    isUploading.value = true;
    await handleFileUpload(newFile.file);
    isUploading.value = false;
  }


}

const onFileFilter = () => {

}

const handleFileUpload = async (file: unknown) => {
  try {
    tumblebug.displayNotification(false);
    const isOK = await tumblebug.uploadUserFile(file);
    if (isOK) {
      tumblebug.displayNotification(true, "normal", "檔案已經成功載入", true, 3000);
    } else {
      tumblebug.displayNotification(true, "alert", "很抱歉，無法載入這個檔案", true, 5000)
    }

  } catch (e: any) {
    tumblebug.displayNotification(true, "alert", "很抱歉，無法載入這個檔案", true)
  }
}


const onDragEnter = (e: Event) => {
  isDragging.value = true;
}

const onDragOver = (e: Event) => {
  console.debug('drag over ... ')
  isDragging.value = true;

}

const onDragLeave = (e: Event) => {
  isDragging.value = false;
  console.debug('drag leave ... ')

}

const onDrop = async (e: Event) => {
  isDragging.value = false;
  const files = (e as DragEvent).dataTransfer?.files;

  if (files && files.length > 0) {
    // we only upload ONE file.
    const file = files.item(0);
    isUploading.value = true;
    if (files.length > 1) {
      console.warn("We only accpet only file. Only the first file will upload.");
    }
    await handleFileUpload(file);
  }

  isUploading.value = false;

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
  await tumblebug.removeListerItem(value)
  confirmingItem = null;
  isConfirmActionVisible.value = false;
  isDeletingInProgress.value = false;

}

</script>

