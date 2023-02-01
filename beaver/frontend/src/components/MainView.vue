<template>
<SimpleNotification
  :isShow="isNotificationVisible"
  :message="notificationMessage"
  :notificationType="notificationType"
  :onClickClosed="onClickClosed"
/>

<div>
  <TabGroup>
    <TabList
      class="
        bg-gray-800 px-14
        mx-auto w-full flex
        justify-start items-center
        py-2 border-b border-white"
    >
      <div class="flex">
        <img class="w-12 h-12 mr-2" src="../assets/logo.png" alt="beaver logo">
        <p class="mr-4 text-base text-white">Beaver Config<br />Editor</p>
      </div>
      <Tab
        v-slot="{ selected }"
        as="template"
        v-for="tab in beaver.tabList"
        :key="tab.id"
      >
        <button
          class="
            outline-none leading-4 text-white mr-4
            last-of-type:mr-0 text-sm font-medium
            py-2 px-3 rounded-md flex"
          :class="[selected ? 'bg-gray-900' : '']"
        >
          <p class="leading-snug">{{ tab.name }}</p>
        </button>
      </Tab>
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
import { SimpleNotification } from '../../../../common/frontend/src/components'

import {
  StartView,
  Overview,
  EditorView
} from './tabSlot'

const beaver = useBeaverStore()
const { notificationMessage, notificationType, isNotificationVisible } = storeToRefs(beaver)
const onClickClosed = (e: any): void => beaver.displayNotification(false)

</script>