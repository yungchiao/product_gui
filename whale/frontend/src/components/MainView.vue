<template>
<SimpleNotification
  class="z-50"
  :isShow="isNotificationVisible"
  :message="notificationMessage"
  :notificationType="notificationType"
  :onClickClosed="onClickClosed"
/>

<ErrorMessageModal
  :isOpen="mainStore.isOpenErrorMessageModal"
  :errorMsg="mainStore.resErrorMsg"
  @confirm="mainStore.isOpenErrorMessageModal = false"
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
        items-center py-2 justify-between
      "
    >
      <div class="flex">
        <router-link to="startView">
          <img class="w-12 h-12 mr-6" src="../assets/logo.png" alt="whale logo">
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
                py-2 px-3 rounded-md flex
              "
              :class="[
                [selected ? 'bg-gray-900' : ''],
                [tab.isEnabled ? 'text-gray-300' : 'text-gray-500 pointer-events-none']
              ]"
            >
              <p class="leading-sung">{{ tab.name }}</p>
            </button>
          </Tab>
        </div>
      </div>
      <button
        v-if="getRoute === 'dataStreamView'"
        class="rounded-md text-base font-medium px-6 py-2 text-white duration-150"
        :class="[mainStore.canDownload ? 'bg-blue-700' : 'bg-gray-500 pointer-events-none']"
        @click="mainStore.openSettingReview"
      >下載Whale設定包</button>
    </TabList>
  </TabGroup>
  <router-view></router-view>
</div>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { watch, computed } from 'vue'
import { useWhaleStore } from '../store'
import { useRoute } from 'vue-router'
import {
  TabGroup,
  TabList,
  Tab
} from '@headlessui/vue'

import { SimpleNotification } from '../../../../common/frontend/src/components'
import ErrorMessageModal from '../components/ErrorMessageModal.vue'

const mainStore = useWhaleStore()
mainStore.initListerSorters()

const route = useRoute()
const getRoute = computed(() => route.name)

watch(getRoute, (val) => {
  if (val) {
    const tabIdx = mainStore.tabList.findIndex((item: any) => item.id === val)
    mainStore.updateCurTabIndex(tabIdx)
  }
})

const { notificationMessage, notificationType, isNotificationVisible } = storeToRefs(mainStore)
const onClickClosed = (e: any): void => mainStore.displayNotification(false)

</script>
