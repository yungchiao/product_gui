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
      >
        <DocumentPlusIcon class="w-5 mr-2" />
        <p>建立新 Whale 設定包</p>
      </router-link>
      <button
        @click="whale.isOpenCreateDataStreamModal = true"
        class="bg-gray-50 flex items-center justify-center rounded-md shadow-xl text-gray-700 py-3 px-5 text-base font-medium">
        <ArrowUpTrayIcon class="w-5 mr-2" />
        <p>編輯既有 Whale 設定包</p>
      </button>
    </div>

    <div class="text-neutral-200 border-t border-t-white inline-block pt-4">
      Whale 是 Lab 開發的串流資料處理框架，透過框架設計，您可以用<br />
      Spark DataFrame 撰寫資料邏輯，而不需擔心實際串流資料的流程。<br />
      透過 Whale UI，您可以使用視覺化介面設定：資料來源與目標，讓您專<br />
      注在資料商業邏輯
    </div>

    <!-- <div class="text-white text-lg">
      <button @click="whale.isOpenCreateDataStreamModal = true; whale.dataStreamType = 'Source'" class="px-4 py-2 border-white border">Source</button>
      <button @click="whale.isOpenCreateDataStreamModal = true; whale.dataStreamType = 'Sink'" class="px-4 py-2 border-white border">Sink</button>
    </div>

    <div class="text-white">
      <p>Source Item: {{ whale.getDataStreamSourceListNames }}</p>
      <p>Sink Item: {{ whale.getDataStreamSinkListNames }}</p>
    </div> -->
  </div>
</div>

</template>

<script lang="ts" setup>
import whaleImg from '../../assets/whale.png'
import { DocumentPlusIcon, ArrowUpTrayIcon } from '@heroicons/vue/24/outline'

import { useWhaleStore } from '../../store'

const whale = useWhaleStore()

</script>
