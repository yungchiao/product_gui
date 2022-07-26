<template>
<div>
  <TabGroup :selectedIndex="getSelected" @change="updateActiveTab">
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
      <TabPanel v-for="(_, idx) in tabList">
        <slot :name="idx + 1"></slot>
      </TabPanel>
    </TabPanels>
  </TabGroup>
</div>

</template>

<script lang="ts" setup>
import { toRefs, computed } from 'vue'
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
const emits = defineEmits(["curTabIdx"])

const { tabList, selectedIndex } = toRefs(props)

const getSelected = computed(() => {
  const result =
    (selectedIndex.value > tabList.value.length - 1) ||
    (selectedIndex.value < 1) ?
      undefined : selectedIndex.value

  return result 
})

const updateActiveTab = (index: number) => {
  emits("curTabIdx", index)
}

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