<template>
<LoadingIndicator :isVisible="mainStore.isLoadingIndicator" />

<SimpleNotification
  class="z-50"
  :isShow="isNotificationVisible"
  :message="notificationMessage"
  :notificationType="notificationType"
  :onClickClosed="onClickClosed"
/>

<SharableLinkWindow
  :is-open="isSharableWindowOpen"
  :url="mainStore.generatedUrl"
  :snippet="mainStore.generatedSnippet"
  @close="isSharableWindowOpen = false"
/>

<ServiceSettingReview
  :isOpen="mainStore.isOpenServiceSettingReview"
  @download="mainStore.getDownloadFile"
  @cancel="mainStore.isOpenServiceSettingReview = false"
/>

<div>
  <TabGroup
    :selectedIndex="mainStore.tabSelectedIndex"
    @change="mainStore.updateCurTabIndex"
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
            v-for="tab in mainStore.tabList"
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
        v-if="mainStore.getCurRoute === 'serviceSetting' || mainStore.getCurRoute === 'editorView'"
        class="flex items-center"
      >
        
          <button
            type="button"
            class="
              grow-0 inline-flex items-center
              bg-yellow-700 text-sm font-medium
              text-white px-8 py-3 rounded-md
              border border-gray-700
              hover:bg-yellow-900 leading-4
            "
            @click="mainStore.isOpenServiceSettingReview = true"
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

const mainStore = useBeaverStore()

const { notificationMessage, notificationType, isNotificationVisible } = storeToRefs(mainStore)
const onClickClosed = (e: any): void => mainStore.displayNotification(false)

const route = useRoute()
const getRoute = computed(() => route.name)

watch(getRoute, (val) => {
  if (val) {
    const editorTabIdx = mainStore.tabList.findIndex((item: any) => item.id === val)
    mainStore.updateCurTabIndex(editorTabIdx)

    if (val === "serviceSetting") {
      mainStore.updateCurEditFile(mainStore.originalData)
      mainStore.getInitSettingViewResult(mainStore.originalData)
    }
  }
})

const isSharableWindowOpen = ref<boolean>(false)
const triggerGetSharableLink = async () => {
  const isSuccess = await mainStore.getSharedLink()
  if (isSuccess)
    isSharableWindowOpen.value = true
  else
    mainStore.displayNotification(true, 'alert', '無法取得分享連結', true, 5000)
}

</script>
