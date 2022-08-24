<template>
<div>
  <TabGroup :selectedIndex="getSelected" @change="updateActiveTab">
    <TabList class="tabList">
      <Tab
        v-slot="{ selected }"
        as="template"
        class="tab" v-for="(tab, idx) in tabList"
      >
        <button
          class="tabButton"
          :class="[selected ? 'isTabSelected' : 'tabNotSeleted']"
        >
          <ExclamationIcon class="errorIcon" v-if="checkIsError(idx)" />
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

<style scoped>
.errorIcon {
  @apply h-5 w-5 text-alert absolute -top-3.5;
}

.tabList {
  @apply flex;
}

.tab {
  @apply px-2.5 py-1;
}

.tabButton {
  @apply
    mx-px outline-0 transition-colors
    flex flex-col items-center justify-center
    relative;
}

.isTabSelected {
  @apply text-primary border-b border-primary;
}

.tabNotSeleted {
  @apply border-white;
}

</style>