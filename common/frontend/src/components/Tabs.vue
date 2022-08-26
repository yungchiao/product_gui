<template>
<div>
  <TabGroup :selectedIndex="getSelected" @change="updateActiveTab">
    <TabList class="flex">
      <Tab
        v-slot="{ selected }"
        as="template"
        class="px-2.5 py-1" v-for="(tab, idx) in tabList"
      >
        <button
          class="
            mx-px outline-0 transition-colors
            flex flex-col items-center justify-center
            relative"
          :class="[selected ? 'text-primary border-b border-primary' : 'border-white']"
        >
          <ExclamationIcon class="h-5 w-5 text-alert absolute -top-3.5" v-if="checkIsError(idx)" />
          {{ tab }}
        </button>
      </Tab>
    </TabList>

    <TabPanels>
      <TabPanel v-for="(_, idx) in tabList" :unmount="false">
        <slot :name="idx + 1"></slot>
      </TabPanel>
    </TabPanels>
  </TabGroup>
</div>

</template>

<script lang="ts" setup>
import { toRefs, computed, watch } from 'vue'
import { ExclamationIcon } from '@heroicons/vue/solid'

import {
  TabGroup,
  TabList,
  Tab,
  TabPanels,
  TabPanel
} from '@headlessui/vue'

const props = defineProps({
  tabList: {
    type: Array,
    default: () => ([])
  },
  errorTabIdxs: {
    type: Array,
    default: () => ([])
  },
  selectedIndex: {
    type: Number,
    default: 0
  }
})
const emits = defineEmits(["curTabIdx"])

const { tabList, selectedIndex, errorTabIdxs } = toRefs(props)

const checkIsError = (idx: number) => {
  return errorTabIdxs.value.includes(idx)
}

const getSelected = computed(() => {
  const result =
    (selectedIndex.value > tabList.value.length - 1) ||
    (selectedIndex.value < 0) ?
      undefined : selectedIndex.value

  return result 
})

const updateActiveTab = (index: number) => {
  emits("curTabIdx", index)
}

</script>
