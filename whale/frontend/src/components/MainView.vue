<template>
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

const whale = useWhaleStore()

const route = useRoute()
const getRoute = computed(() => route.name)

watch(getRoute, (val) => {
  if (val) {
    const tabIdx = whale.tabList.findIndex((item: any) => item.id === val)
    whale.updateCurTabIndex(tabIdx)
  }
})

</script>
