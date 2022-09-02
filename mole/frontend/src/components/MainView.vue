<template>
<div>
  <TabGroup>
    <header class="
      flex justify-start flex-col
      items-start pb-32 pt-4
      bg-gray-600"
    >
      <TabList
        class="
          max-w-7xl mx-auto w-full flex
          justify-start items-start
          pb-4 mb-10 border-b border-white"
      >
        <img class="w-8 h-8 mr-6" src="../assets/logo.png" alt="mole logo">
        <Tab
          v-slot="{ selected }"
          as="template"
          v-for="tab in tabList"
          :key="tab"
        >
          <button
            v-html="tab"
            class="
              outline-none leading-4 text-white mr-4
              last-of-type:mr-0 text-sm font-medium
              py-2 px-3 rounded-md"
            :class="[selected ? 'bg-red-700' : '']"
          ></button>
        </Tab>
      </TabList>
    </header>

    <TabPanels class="max-w-7xl mx-auto">
      <TabPanel v-for="n in 8">
        <template v-if="n === 1"><ProjectView /></template>
        <template v-if="n === 2"></template>
        <template v-if="n === 3"></template>
        <template v-if="n === 4"></template>
        <template v-if="n === 5"></template>
        <template v-if="n === 6"></template>
        <template v-if="n === 7"></template>
        <template v-if="n === 8"></template>
      </TabPanel>
    </TabPanels>
  </TabGroup>
</div>

</template>
  
<script setup lang="ts">
import { reactive } from 'vue'
import {
  TabGroup,
  TabList,
  Tab,
  TabPanels,
  TabPanel
} from '@headlessui/vue'
import { ProjectView } from './tabSlot'

const tabList = reactive(
  [
    "Start",
    "Source",
    "Source Checker<br /><選填>",
    "Transform",
    "Transform Checker<br /><選填>",
    "Sink",
    "Postwork<br /><選填>",
    "Export"
  ]
)

</script>
