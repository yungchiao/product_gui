<template>
  <SimpleNotification class="z-50" :isShow="isNotificationVisible" :message="notificationMessage"
    :notificationType="notificationType" :onClickClosed="onClickClosed" />

  <ErrorMessageModal :isOpen="mainStore.isOpenErrorMessageModal" :errorMsg="mainStore.resErrorMsg"
    @confirm="mainStore.isOpenErrorMessageModal = false" />

  <div>
    <TabGroup :selectedIndex="mainStore.tabSelectedIndex" @change="mainStore.updateCurTabIndex">
      <header class="
      flex justify-start flex-col
      items-start pb-32 pt-0
      bg-product-700">
        <TabList class="
          px-0
          max-w-7xl mx-auto w-full flex
          justify-start items-start
          py-4 mb-6 border-b border-white
        ">


          <div class="flex flex-1">
            <router-link to="startView">
              <img class="w-12 h-12 mr-6" src="../assets/logo.png" alt="whale logo">
            </router-link>
            <Tab class="flex items-center" v-slot="{ selected }" as="template" v-for="tab in mainStore.tabList"
              :key="tab.id">
              <button class="
                outline-none leading-4 mr-4
                last-of-type:mr-0 text-sm font-medium
                py-2 px-3 rounded-md flex
              " :class="[
                [selected ? 'bg-product-900' : ''],
                [tab.isEnabled ? 'text-gray-300' : 'text-gray-500 pointer-events-none']
              ]">
                <p class="leading-sung">{{ tab.name }}</p>
              </button>
            </Tab>
            <div class="flex">

            </div>
          </div>
          <button v-if="getRoute === 'dataStreamView'"
            class="rounded-md text-base font-medium px-6 py-4 text-white duration-150"
            :class="[mainStore.canDownload ? 'bg-sky-700 border-white border-2 hover:bg-product-400' : 'bg-gray-500 pointer-events-none']"
            @click="mainStore.openSettingReview">下載Whale設定包</button>
        </TabList>
      </header>
      <TabPanels class="max-w-7xl mx-auto -mt-32">
        <TabPanel>
            <StartView></StartView>
        </TabPanel>
        <TabPanel>
            <DataStreamView></DataStreamView>
        </TabPanel>
      </TabPanels>
    </TabGroup>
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
  Tab,
  TabPanel,
  TabPanels
} from '@headlessui/vue'

import { SimpleNotification } from '../../../../common/frontend/src/components'
import ErrorMessageModal from '../components/ErrorMessageModal.vue'
import StartView from './tabSlot/StartView.vue'
import DataStreamView from './tabSlot/DataStreamView.vue'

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
