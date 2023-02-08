<template>
<SimpleNotification
  :isShow="isNotificationVisible"
  :message="notificationMessage"
  :notificationType="notificationType"
  :onClickClosed="onClickClosed"
/>

<LoadingIndicator :isVisible="beaver.isLoadingIndicator" />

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
        <div class="flex">
          <img class="w-12 h-12 mr-2" src="../assets/logo.png" alt="beaver logo">
          <p class="mr-4 text-base text-white">Beaver Config<br />Editor</p>
        </div>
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
      <div class="flex items-center">
        <svg
          class="mr-2"
          width="30"
          height="22"
          viewBox="0 0 30 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            class="duration-700"
            :class="[beaver.isK8sConnected ? 'fill-green-500' : 'fill-gray-400']"
            d="M6.9001 21.7999C3.4207 21.7999 0.600098 18.9793 0.600098 15.4999C0.600098 12.2449 3.06873 9.56639 6.23593 9.23454C6.08205 8.64883 6.0001 8.03396 6.0001 7.39995C6.0001 3.4235 9.22365 0.199951 13.2001 0.199951C16.582 0.199951 19.4193 2.53163 20.1922 5.67509C20.5544 5.62555 20.9243 5.59995 21.3001 5.59995C25.7736 5.59995 29.4001 9.22644 29.4001 13.7C29.4001 18.1735 25.7736 21.7999 21.3001 21.7999H6.9001Z"
          />
        </svg>
        <p class="text-white text-xs">K8S {{ beaver.isK8sConnected ? "connected" : "disconnected" }}</p>
      </div>
    </TabList>

    <TabPanels>
      <TabPanel v-for="(_, idx) in beaver.tabList">
        <template v-if="idx === 0">
          <StartView />
        </template>
        <template v-if="idx === 1">
          <Overview />
        </template>
        <template v-if="idx === 2">
          <EditorView />
        </template>
      </TabPanel>
    </TabPanels>
  </TabGroup>
</div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useBeaverStore } from '../store'
import {
  TabGroup,
  TabList,
  Tab,
  TabPanels,
  TabPanel
} from '@headlessui/vue'
import { SimpleNotification, LoadingIndicator } from '../../../../common/frontend/src/components'

import {
  StartView,
  Overview,
  EditorView
} from './tabSlot'

const beaver = useBeaverStore()
beaver.getK8sConnectedStatus()

const { notificationMessage, notificationType, isNotificationVisible } = storeToRefs(beaver)
const onClickClosed = (e: any): void => beaver.displayNotification(false)

</script>