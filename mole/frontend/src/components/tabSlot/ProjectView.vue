<template>
<div>
  <p class="text-3xl font-bold text-product-300 mb-10">歡迎使用 Mole GUI</p>
  <div class="bg-white py-14 px-14 rounded-lg">
    <div class="grid grid-cols-1 gap-4 items-start lg:grid-cols-2 lg:gap-8">
      <div class="grid grid-cols-1 gap-4 lg:col-span-1">
        <div class="mb-20">
          <p class="mb-1 text-sm font-medium text-product-700">專案名稱</p>
          <TextInput
            class="w-full"
            :config="projectNameConfig"
            :defVal="mole.startView.projectName"
            :isError="mole.startView.errors.projectName?.isError"
            @changed="mole.setProjectName"
            data-cy="projectNameInput"
          />
          <p
            v-if="mole.startView.errors.projectName?.isError"
            class="text-alert text-xs mt-0.5"
          >此欄位必填。請輸入英文、中文、數字、底線符號(_)、連結符號(-)，長度限制3~100</p>
        </div>
        <div>
          <p class="mb-1 text-sm font-medium text-product-700">或者，上傳之前的檔案</p>
          <div
            class="
              max-w-lg flex justify-center px-6 pt-5 pb-6
              border-2 border-product-300 border-dashed
              rounded-md"
            @dragenter.prevent="onDragEnter"
            @dragover.prevent="onDragOver"
            @dragleave.prevent="onDragLeave"
            @drop.prevent="onDrop"
          >
            <div class="space-y-1 text-center">
              <PhotoIcon class="mx-auto w-12 h-12 text-product-400" />
              <div class="flex text-sm text-product-600">
                <label
                  class="
                    relative cursor-pointer bg-white
                    rounded-md font-medium hover:text-product-400"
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
                <p class="ml-2">或拖放檔案到這裡 </p>
              </div>
              <p class="text-xs text-product-500">檔案格式為 conf 或 txt，最多 10 MB大</p>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 h-full border-b border-b-product-200 relative">
        <slot name="forwardBackwardButtonGroup"></slot>
        <p class="text-lg font-medium text-product-900">為什麼使用 Mole</p>
        <p class="text-sm font-normal text-product-500">
          隨著資訊和數據量爆發的年代，每天都有數以萬計的資料不斷生成。為了因應資料大量的產生，巨量資料的處理已成為熱門的議題。
          傳統的資料處理工具根據資料庫系統以及資料倉儲的不同而有所區別，但都面臨相同問題，如資料存取效率、系統運算能力等等……。
          近幾年隨著 Open Source 的討論度不斷增高，其中 Apache Hadoop 和 Apache Spark 在巨量資料領域為熱門討論之一，主要可彌補
          在金融業場景中，每天都有龐大的資料不斷產生（包含顧客購買的金融產品、應用服務過程等等），大量資料的處理變成共同課題之一。近幾年，
          國泰開始結合 Hadoop 生態系作為巨量資料儲存與處理基礎，並整合子公司資料格式，卻在其中面臨幾項問題。首先，各家子公司選用的資料庫和倉儲不同，
          對應到的資料處理工具不一致；第二，資料處理流程較為制式和固定，或僅單純做資料抄寫或傳送，無法因應案例彈性設計 data pipeline；第三，工具的功能受限，
          難以根據變化進行功能擴充；第四，金融業對於個資保護有嚴格控管，因此工具需具備資料加解密的功能。為了解決上述限制，國泰金控的資料科學實驗室 (LAB) 開發了便利的 ETL 工具 - mole。
        </p>
      </div>
    </div>
  </div>
</div>

</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { TextInput, SingleFileUpload } from '../../../../../common/frontend/src/components'
import { PhotoIcon } from '@heroicons/vue/24/outline'
import { useMoleStore } from '../../store'

const mole = useMoleStore()

const projectNameConfig = reactive({
  errorText: "此欄位必填。請輸入英文、中文、數字、底線符號(_)、連結符號(-)，長度限制3~100",
  placeholder: "專案名稱",
  isRequired: false
})

const isDragging = ref<boolean>(false)
const isUploading = ref<boolean>(false)

const onDragEnter = () => {
  isDragging.value = true
}
const onDragOver = () => {
  isDragging.value = true
}
const onDragLeave = () => {
  isDragging.value = false
}
const onDrop = async (e: Event) => {
  isDragging.value = false
  const files = (e as DragEvent).dataTransfer?.files

  if (files && files.length > 0) {
    // we only upload ONE file.
    const file = files.item(0)
    let fd = new FormData()
    fd.append("file", file as Blob)
    isUploading.value = true
    
    if (files.length > 1) {
      console.warn("We only accept only file. Only the first file will upload.")
    }
    await handleFileUpload(fd)
  }
  isUploading.value = false
}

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

// TODO: 加上 notification UI ; 比照 tumblebug 作法
const handleFileUpload = async (fd: unknown) => {
  try {

    mole.displayNotification(false);
    const isOK = await mole.uploadUserFile(fd);
    if (isOK) {
      mole.displayNotification(true, "normal", "檔案已經成功載入", true, 3000);
    } else {
      mole.displayNotification(true, "alert", "很抱歉，無法載入這個檔案", true, 5000)
    }

  } catch (e: any) {
    mole.displayNotification(true, "alert", "很抱歉，無法載入這個檔案", true)
  }
}

</script>
