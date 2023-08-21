<template>
<SimpleNotification
  :isShow="isNotificationVisible"
  :message="notificationMessage"
  :notificationType="notificationType"
  :onClickClosed="onClickClosed"
/>

<div>
  <TabGroup
    :selectedIndex="mole.tabSelectedIndex"
    @change="mole.updateTabIndex"
  >
    <header class="
      flex justify-start flex-col
      items-start pb-52 pt-4
      bg-gray-600"
    >
      <TabList
        class="
          max-w-7xl mx-auto w-full flex
          justify-start items-start
          pb-4 mb-6 border-b border-white"
      >
        <img class="w-8 h-8 mr-6" src="../assets/logo.png" alt="mole logo">
        <Tab
          v-slot="{ selected }"
          as="template"
          v-for="tab in mole.tabList"
          :key="tab.id"
        >
          <button
            class="
              outline-none leading-4 mr-4
              last-of-type:mr-0 text-sm font-medium
              py-2 px-3 rounded-md flex"
            :class="[selected ? 'bg-indigo-300 text-gray-700' : 'text-white']"
          >
            <ExclamationCircleIcon
              v-if="isShowErrorIcon(tab.id)"
              class="text-red-500 w-5 h-5"
            />
            <p class="leading-snug" v-html="tab.name"></p>
          </button>
        </Tab>
      </TabList>
    </header>

    <TabPanels class="max-w-7xl mx-auto -mt-52">
      <TabPanel v-for="(_, idx) in mole.tabList">
        <template v-if="idx === 0">
          <ProjectView>
            <template #forwardBackwardButtonGroup>
              <ForwardBackwardButtonGroup
                class="absolute right-0"
                :isBackwardEnabled="mole.canBackward"
                :isForwardEnabled="mole.canForward"
                :btnBgColor="'bg-indigo-700'"
                @backwardTriggered="mole.tabBackwardTriggered"
                @fowardTriggered="mole.tabFowardTriggered"
              />
            </template>
          </ProjectView>
        </template>

        <template v-if="idx === 1">
          <Source>
            <template #forwardBackwardButtonGroup>
              <ForwardBackwardButtonGroup
                class="absolute right-0"
                :isBackwardEnabled="mole.canBackward"
                :isForwardEnabled="mole.canForward"
                :btnBgColor="'bg-indigo-700'"
                @backwardTriggered="mole.tabBackwardTriggered"
                @fowardTriggered="mole.tabFowardTriggered"
              />
            </template>
          </Source>
        </template>

        <template v-if="idx === 2">
          <TransformChecker>
            <template #forwardBackwardButtonGroup>
              <ForwardBackwardButtonGroup
                class="absolute right-0"
                :isBackwardEnabled="mole.canBackward"
                :isForwardEnabled="mole.canForward"
                :btnBgColor="'bg-indigo-700'"
                @backwardTriggered="mole.tabBackwardTriggered"
                @fowardTriggered="mole.tabFowardTriggered"
              />
            </template>
          </TransformChecker>
        </template>

        <template v-if="idx === 3">
          <Transform>
            <template #forwardBackwardButtonGroup>
              <ForwardBackwardButtonGroup
                class="absolute right-0"
                :isBackwardEnabled="mole.canBackward"
                :isForwardEnabled="mole.canForward"
                :btnBgColor="'bg-indigo-700'"
                @backwardTriggered="mole.tabBackwardTriggered"
                @fowardTriggered="mole.tabFowardTriggered"
              />
            </template>
          </Transform>
        </template>

        <template v-if="idx === 4">
          <SinkChecker>
            <template #forwardBackwardButtonGroup>
              <ForwardBackwardButtonGroup
                class="absolute right-0"
                :isBackwardEnabled="mole.canBackward"
                :isForwardEnabled="mole.canForward"
                :btnBgColor="'bg-indigo-700'"
                @backwardTriggered="mole.tabBackwardTriggered"
                @fowardTriggered="mole.tabFowardTriggered"
              />
            </template>
          </SinkChecker>
        </template>

        <template v-if="idx === 5">
          <Sink>
            <template #forwardBackwardButtonGroup>
              <ForwardBackwardButtonGroup
                class="absolute right-0"
                :isBackwardEnabled="mole.canBackward"
                :isForwardEnabled="mole.canForward"
                :btnBgColor="'bg-indigo-700'"
                @backwardTriggered="mole.tabBackwardTriggered"
                @fowardTriggered="mole.tabFowardTriggered"
              />
            </template>
          </Sink>
        </template>

        <template v-if="idx === 6">
          <Postwork>
            <template #forwardBackwardButtonGroup>
              <ForwardBackwardButtonGroup
                class="absolute right-0"
                :isBackwardEnabled="mole.canBackward"
                :isForwardEnabled="mole.canForward"
                :btnBgColor="'bg-indigo-700'"
                @backwardTriggered="mole.tabBackwardTriggered"
                @fowardTriggered="mole.tabFowardTriggered"
              />
            </template>
          </Postwork>
        </template>

        <template v-if="idx === 7">
          <Export>
            <template #forwardBackwardButtonGroup>
              <ForwardBackwardButtonGroup
                class="self-end mb-4"
                :isBackwardEnabled="mole.canBackward"
                :isForwardEnabled="mole.canForward"
                :btnBgColor="'bg-indigo-700'"
                @backwardTriggered="mole.tabBackwardTriggered"
                @fowardTriggered="mole.tabFowardTriggered"
              />
            </template>
          </Export>
        </template>
      </TabPanel>
    </TabPanels>
  </TabGroup>
</div>

</template>
  
<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { onMounted, watch, computed } from 'vue'
import {
  TabGroup,
  TabList,
  Tab,
  TabPanels,
  TabPanel
} from '@headlessui/vue'

import {
  ProjectView,
  Source,
  Transform,
  Sink,
  TransformChecker,
  SinkChecker,
  Postwork,
  Export
} from './tabSlot'

import { ForwardBackwardButtonGroup, SimpleNotification } from '../../../../common/frontend/src/components'

import { useMoleStore } from '../store'
import { ExclamationCircleIcon } from '@heroicons/vue/24/solid'

const mole = useMoleStore()
mole.initListerSorters()

/** 監聽Source Hive Jdbc type中authenticationMode狀態的變化來切換目前authentication的類別 **/
const getSourceHiveJbdcAuthMode = computed(() => mole.sourceView.hiveJdbc.authenticationMode)
watch(getSourceHiveJbdcAuthMode, (val) => {
  if (val) {
    mole.setSourceViewHiveJdbcAuthenticationErrorState()
  }
}, { immediate: true })

/** 監聽目前選中的Sink Remote Hive type中authenticationMode狀態的變化來切換目前authentication的類別 **/
const getSinkRemoteHiveAuthMode = computed(() => mole.getSinkCurTargetItem?.authenticationMode)
watch(getSinkRemoteHiveAuthMode, (val) => {
  if (val) {
    mole.setSinkRemoteHiveAuthenticationErrorState()
  }
}, { immediate: true })

const isShowErrorIcon = (id: string) => {
  switch(id) {
    case "start":
      return mole.startView.errors.projectName?.isError
    case "source":
      return mole.hasErrorsInSourceTab
    case "transformChecker":
      return mole.hasErrorsInTransformCheckerTab
    case "transform":
      return mole.hasErrorsInTransformTab
    case "sinkChecker":
      return mole.hasErrorsInSinkCheckerTab
    case "sink":
      return mole.hasErrorsInSinkTab
    case "postwork":
      break
    case "export":
      return mole.hasErrorsInExportTab
    default:
      break
  }
}

onMounted(() => {
  mole.setProjectName("")
  mole.setSourceViewData()
})

const onClickClosed = (e: any): void => mole.displayNotification(false)

const { notificationMessage, notificationType, isNotificationVisible } = storeToRefs(mole)

</script>
