<template>
  <div class="w-full px-0 pt-0">
    <h3 class="text-l text-product-900">模型程式碼</h3>
    <p class="text-grey-400 text-sm pt-2 pl-2">
      建立資料模型免不了撰寫 Python 程式，Tumblebug 是個 Python 撰寫而成的程式庫，您可以透過
      Lab 團隊取得程式碼，或是在企業內資料分析環境內使用。

    <p>
      Tumblebug UI 在這裡會根據您的輸出資料，自動地產生程式碼，供您下載使用。
    </p>
    </p>

    <p class="text-xl product-color-500">您儲存的 code </p>
    <div v-for="item in remoteStorage.snippets">
      {{item}}
    </div>

    <dl class="mt-10 space-y-10">
      <div v-for="item in features" :key="item.id" class="relative">
        <dt>
          <div class="absolute flex items-center justify-center h-8 w-8 rounded-md bg-product-500 text-white">
            <component :is="item.icon" class="h-6 w-6" />
          </div>
        </dt>
        <dd class="mt-2 ml-12 text-sm text-gray-500">
          {{ item.description }}
        </dd>
      </div>
    </dl>

  
  </div>
</template>

<script setup>


import { DocumentDownloadIcon, DocumentDuplicateIcon } from '@heroicons/vue/outline'
import { useRemoteStorage } from '../../store/storage';
const remoteStorage = useRemoteStorage()


const features = [
  {
    description: '可以下載自動產生好的 Python 原始檔',
    icon: DocumentDownloadIcon,
  },
  {
    description:
      '複製程式碼到您的編輯器，優化您的專案程式',
    icon: DocumentDuplicateIcon,
  },

]
</script>