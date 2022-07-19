<template>
<div>
  <TabGroup :selectedIndex="selectedIndex">
    <TabList>
      <Tab
        v-slot="{ selected }"
        as="template"
        class="tab" v-for="tab in tabList"
      >
        <button
          class="tabButton"
          :class="[selected ? 'isTabSelected' : 'tabNotSeleted']"
        >
          {{ tab }}
        </button>
      </Tab>
    </TabList>

    <TabPanels>
      <TabPanel v-for="(tab, idx) in tabList">
        <slot :name="idx + 1"></slot>
      </TabPanel>
    </TabPanels>
  </TabGroup>
</div>

</template>

<script lang="ts" setup>
import { toRefs } from 'vue'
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
  selectedIndex: {
    type: Number,
    default: 0
  }
})

const { tabList, selectedIndex } = toRefs(props)

</script>

<style scoped>
.tab {
  @apply px-3 py-1
}

.tabButton {
  @apply mx-px outline-0 transition-colors
}

.isTabSelected {
  @apply text-primary border-b border-primary
}

.tabNotSeleted {
  @apply border-white
}

</style>