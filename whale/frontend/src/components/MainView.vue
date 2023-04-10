<template>
<ItemCreator
  :isOpen="whale.isOpenCreateDataStreamModal"
  :title="whale.getCurDataStreamModalTypeOb.title"
  :des="whale.getCurDataStreamModalTypeOb.des"
  :dataStreamName="whale.getCurDataStreamModalTypeOb.name"
  :dataStreamNameIsError="whale.getCurDataStreamModalTypeOb.isError"
  :dataStreamNameErrorRes="whale.getCurDataStreamModalTypeOb.errorRes"
  :dataStreamList="whale.getCurDataStreamModalTypeOb.list"
  :dataStreamListActiveIdx="whale.getCurDataStreamModalTypeOb.listActiveIdx"
  :updateDataStreamName="getCurDataStreamModalTypeActions?.updateName"
  :updateDataStreamListKind="getCurDataStreamModalTypeActions?.updateKind"
  @close="whale.isOpenCreateDataStreamModal = false"
  @confirm="whale.createNewDataStreamItem"
/>

<div>
  <TabGroup
    :selectedIndex="whale.tabSelectedIndex"
    @change="whale.updateCurTabIndex"
  >
    <TabList
      class="
      bg-gray-800 px-14
        mx-auto w-full flex
        items-center py-2
      "
    >
      <router-link to="startView">
        <img class="w-12 h-12 mr-6" src="../assets/logo.png" alt="whale logo">
      </router-link>
      <div class="flex">
        <Tab
          class="flex items-center"
          v-slot="{ selected }"
          as="template"
          v-for="tab in whale.tabList"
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
    </TabList>
  </TabGroup>
  <router-view></router-view>
</div>
</template>

<script lang="ts" setup>
import { watch, computed } from 'vue'
import { useWhaleStore } from '../store'
import { useRoute } from 'vue-router'
import {
  TabGroup,
  TabList,
  Tab
} from '@headlessui/vue'

import { ItemCreator } from './common'

const whale = useWhaleStore()

const route = useRoute()
const getRoute = computed(() => route.name)

watch(getRoute, (val) => {
  if (val) {
    const tabIdx = whale.tabList.findIndex((item: any) => item.id === val)
    whale.updateCurTabIndex(tabIdx)
  }
})

const dataStreamTypeActionMap = {
  "Source": {
    updateName: whale.setDataStreamSourceName,
    updateKind: whale.setDataStreamSourceKind
  },
  "Sink": {
    updateName: whale.setDataStreamSinkName,
    updateKind: whale.setDataStreamSinkKind
  }
}

const getCurDataStreamModalTypeActions = computed(() => {
  for (const [k, v] of Object.entries(dataStreamTypeActionMap)) {
    if (k === whale.dataStreamType) {
      return v
    }
  }
})

</script>
