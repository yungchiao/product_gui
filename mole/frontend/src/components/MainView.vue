<template>
<div>
  <TabGroup>
    <header class="
      flex justify-start flex-col
      items-start pb-52 pt-4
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
          v-for="tab in mole.tabList"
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

    <TabPanels class="max-w-7xl mx-auto -mt-52">
      <TabPanel v-for="(_, idx) in mole.tabList">
        <template v-if="idx === 0"><ProjectView /></template>
        <template v-if="idx === 1"><Source /></template>
        <template v-if="idx === 2"><TransformChecker /></template>
        <template v-if="idx === 3"><Transform /></template>
        <template v-if="idx === 4"><SinkChecker /></template>
        <template v-if="idx === 5"><Sink /></template>
        <template v-if="idx === 6"><Postwork /></template>
        <template v-if="idx === 7"><Export /></template>
      </TabPanel>
    </TabPanels>
  </TabGroup>
</div>

</template>
  
<script setup lang="ts">
import { onMounted } from 'vue'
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

import { useMoleStore } from '../store'

const mole = useMoleStore()

onMounted(() => {
  mole.setProjectName("")
  mole.setSourceViewData()
})

</script>
