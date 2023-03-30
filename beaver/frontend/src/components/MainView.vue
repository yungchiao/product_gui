<template>
<LoadingIndicator :isVisible="beaver.isLoadingIndicator" />

<SimpleNotification
  class="z-50"
  :isShow="isNotificationVisible"
  :message="notificationMessage"
  :notificationType="notificationType"
  :onClickClosed="onClickClosed"
/>

<SharableLinkWindow
  :is-open="isSharableWindowOpen"
  :url="beaver.generatedUrl"
  :snippet="beaver.generatedSnippet"
  @close="isSharableWindowOpen = false"
/>

<ServiceSettingReview
  :isOpen="beaver.isOpenServiceSettingReview"
  @download="beaver.getDownloadFile"
  @cancel="beaver.isOpenServiceSettingReview = false"
/>

<div>
  <TabGroup
    :selectedIndex="beaver.tabSelectedIndex"
    @change="beaver.updateCurTabIndex"
  >
    <TabList
      class="
        bg-gray-800 px-14
        mx-auto w-full flex
        justify-between items-center
        py-2 border-b border-white"
    >
      <div class="flex">
        <router-link to="startView" class="flex">
          <img class="w-12 h-12 mr-2" src="../assets/logo.png" alt="beaver logo">
          <p class="mr-4 text-base text-white">Beaver Config<br />Editor</p>
        </router-link>
        <div class="flex">
          <Tab
            class="flex items-center"
            v-slot="{ selected }"
            as="template"
            v-for="tab in beaver.tabList"
            :key="tab.id"
          >
            <button
              class="
                outline-none leading-4 mr-4
                last-of-type:mr-0 text-sm font-medium
                py-2 px-3 rounded-md flex"
              :class="[
                [selected ? 'bg-gray-900' : ''],
                [tab.isEnabled ? 'text-white' : 'text-gray-500 pointer-events-none']
              ]"
            >
              <p class="leading-snug">{{ tab.name }}</p>
            </button>
          </Tab>
        </div>
      </div>
      <div
        v-if="beaver.getCurRoute === 'serviceSetting' || beaver.getCurRoute === 'editorView'"
        class="flex items-center"
      >
        <button
          type="button"
          class="
            mr-4 grow-0 px-8 py-3 inline-flex items-center rounded-md border
            border-transparent bg-yellow-200 text-sm font-medium leading-4
            text-gray-600 hover:bg-product-500 focus:outline-none
            focus:ring-2 focus:ring-product-500 focus:ring-offset-0
          "
          @click="triggerGetSharableLink"
        >
          <ShareIcon class="-ml-0.5 mr-2 h-4 w-4" />
          <p>分享叢集設定包</p>
        </button>
          <button
            type="button"
            class="
              grow-0 inline-flex items-center
              bg-yellow-700 text-sm font-medium
              text-white px-8 py-3 rounded-md
              border border-gray-700
              hover:bg-yellow-900 leading-4
            "
            @click="beaver.isOpenServiceSettingReview = true"
          >
            <ArrowDownTrayIcon class="text-gray-50 -ml-0.5 w-4 h-4 mr-2" />
            <p>下載叢集設定包</p>
          </button>
      </div>
    </TabList>
  </TabGroup>

  <router-view></router-view>
</div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { watch, computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useBeaverStore } from '../store'
import {
  TabGroup,
  TabList,
  Tab
} from '@headlessui/vue'
import SharableLinkWindow from './SharableLinkWindow.vue'
import ServiceSettingReview from './ServiceSettingReview.vue'
import { SimpleNotification, LoadingIndicator } from '../../../../common/frontend/src/components'
import { ArrowDownTrayIcon, ShareIcon } from '@heroicons/vue/20/solid'

const beaver = useBeaverStore()

const { notificationMessage, notificationType, isNotificationVisible } = storeToRefs(beaver)
const onClickClosed = (e: any): void => beaver.displayNotification(false)

const route = useRoute()
const getRoute = computed(() => route.name)

watch(getRoute, (val) => {
  if (val) {
    const editorTabIdx = beaver.tabList.findIndex((item: any) => item.id === val)
    beaver.updateCurTabIndex(editorTabIdx)

    if (val === "serviceSetting") {
      beaver.updateCurEditFile(beaver.originalData)
      beaver.getInitSettingViewResult(beaver.originalData)
    }
  }
})

const isSharableWindowOpen = ref<boolean>(false)
const triggerGetSharableLink = async () => {
  const isSuccess = await beaver.getSharedLink()
  if (isSuccess)
    isSharableWindowOpen.value = true
  else
    beaver.displayNotification(true, 'alert', '無法取得分享連結', true, 5000)
}

</script>
