<template>
<ConfigSet
  :isOpen="isOpenConfigSet"
  @confirm="getConfig"
  @close="isOpenConfigSet = false"
/>

<div class="px-28 py-28 flex h-[90vh] overflow-auto">
  <div class="flex">
    <div>
      <div class="mb-20 flex items-start">
        <button @click="isOpenConfigSet = true" class="mr-16 box-border border border-gray-700 rounded-md	text-base font-medium text-white bg-yellow-700 px-5 py-3">Create Configuration Set</button>
        <div class="w-1/2">
          <p class="mb-2 text-lg font-medium text-gray-900">What is configuration set</p>
          <p class="text-sm text-gray-500">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam id elit et felis vehicula fermentum. In suscipit arcu ac nunc faucibus finibus. Praesent pulvinar lorem augue. Integer sit amet eros congue orci porta suscipit a eget dui. Mauris fringilla, massa auctor congue posuere, augue sapien suscipit est, ac facilisis elit mauris vel odio. Nulla auctor quam at molestie consectetur. Suspendisse consequat dolor ipsum, et lacinia neque gravida ut. Duis convallis tellus id erat aliquet tincidunt. Vivamus et est metus.</p>
          <div class="w-full border border-gray-200 mt-12"></div>
        </div>
      </div>
      <div>
        <div class="flex items-start">
          <div
            class="
              mr-16 whitespace-nowrap text-left relative
              box-border border border-yellow-900
              rounded-md	text-base font-medium
              text-blue-800 bg-blue-50 px-5 py-3"
          >
            Upload Configuration Set<br />(Choose a folder)
            <SingleFileUpload
              class="w-full h-full absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              form-label=""
              extensions=""
              :onInputFile="onFileInput"
              :onInputFilter="onFileFilter"
              :onTriggerUpload="onTriggerUpload"
            />
          </div>
          <div class="w-1/2">
            <p class="mb-2 text-lg font-medium text-gray-900">Edit your existed configurations</p>
            <p class="text-sm text-gray-500">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam id elit et felis vehicula fermentum. In suscipit arcu ac nunc faucibus finibus. Praesent pulvinar lorem augue. Integer sit amet eros congue orci porta suscipit a eget dui. Mauris fringilla, massa auctor congue posuere, augue sapien suscipit est, ac facilisis elit mauris vel odio. Nulla auctor quam at molestie consectetur. Suspendisse consequat dolor ipsum, et lacinia neque gravida ut. Duis convallis tellus id erat aliquet tincidunt. Vivamus et est metus.</p>
            <div class="w-full border border-gray-200 mt-12"></div>
          </div>
        </div>
      </div>
    </div>

    <div class="border border-black h-full mx-14"></div>

    <div>
      <div>
        <p class="mb-2 text-lg font-medium text-gray-900">Welcome to Beaver GUI!</p>
        <p class="text-sm text-gray-500">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam id elit et felis vehicula fermentum. In suscipit arcu ac nunc faucibus finibus. Praesent pulvinar lorem augue. Integer sit amet eros congue orci porta suscipit a eget dui. Mauris fringilla, massa auctor congue posuere, augue sapien suscipit est, ac facilisis elit mauris vel odio. Nulla auctor quam at molestie consectetur. Suspendisse consequat dolor ipsum, et lacinia neque gravida ut. Duis convallis tellus id erat aliquet tincidunt. Vivamus et est metus.</p>
        <div class="w-full border border-gray-200 mt-12 mb-7"></div>
      </div>
      <img src="../../assets/icons.png" alt="">
    </div>
  </div>
</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useBeaverStore } from '../../store'
import ConfigSet from '../ConfigSet.vue'
import { SingleFileUpload } from '../../../../../common/frontend/src/components'

const beaver = useBeaverStore()

const isOpenConfigSet = ref<boolean>(false)
const getConfig = (val: object) => {
  console.log("val", val)
  isOpenConfigSet.value = false
}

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
    beaver.displayNotification(false)
    const isOK = await beaver.uploadUserFile(fd)

    if (isOK) {
      beaver.displayNotification(true, "normal", "檔案已經成功載入", true, 3000)
    } else {
      beaver.displayNotification(true, "alert", "很抱歉，無法載入這個檔案", true, 5000)
    }
  } catch (e: any) {
    beaver.displayNotification(true, "alert", "很抱歉，無法載入這個檔案", true)
  }
}

</script>