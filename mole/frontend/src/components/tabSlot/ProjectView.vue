<template>
<div class="bg-white py-14 px-14">
  <p class="text-3xl font-bold text-gray-300 mb-10">歡迎使用 Mole GUI</p>
  <div class="grid grid-cols-1 gap-4 items-start lg:grid-cols-3 lg:gap-8">
    <div class="grid grid-cols-1 gap-4 lg:col-span-2">
      <div class="mb-20">
        <p class="mb-1 text-sm font-medium text-gray-700">新專案名稱</p>
        <TextInput :config="config" />
      </div>
      <div>
        <p class="mb-1 text-sm font-medium text-gray-700">或者，上傳之前的檔案</p>
        <div
          class="
            max-w-lg flex justify-center px-6 pt-5 pb-6
            border-2 border-gray-300 border-dashed
            rounded-md"
          @dragenter.prevent="onDragEnter"
          @dragover.prevent="onDragOver"
          @dragleave.prevent="onDragLeave"
          @drop.prevent="onDrop"
        >
          <div class="space-y-1 text-center">
            <PhotographIcon class="mx-auto w-12 h-12 text-gray-400" />
            <div class="flex text-sm text-gray-600">
              <label
                class="
                  relative cursor-pointer bg-white
                  rounded-md font-medium"
                for="file-upload"
              >
                <SingleFileUpload
                  form-label="選擇之前的檔案"
                  extensions=""
                  :onInputFile="onFileInput"
                  :onInputFilter="onFileFilter"
                  :onTriggerUpload="onTriggerUpload"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4">
      
    </div>
  </div>
</div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { TextInput, SingleFileUpload } from '../../../../../common/frontend/src/components'
import { PhotographIcon } from '@heroicons/vue/24/outline'

const config = reactive({
  errorText: "此欄位必填。請輸入英文、中文、數字、底線符號(_)、連結符號(-)，長度限制3~100",
  placeholder: "專案名稱",
  isRequired: false
})

const onDragEnter = () => {}
const onDragOver = () => {}
const onDragLeave = () => {}
const onDrop = () => {}
const onFileInput = () => {}
const onFileFilter = () => {}
const onTriggerUpload = () => {}

</script>
