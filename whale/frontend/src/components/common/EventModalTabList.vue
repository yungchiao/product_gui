<template>
<TabGroup
  :selectedIndex="selectedIndex"
  @change="changed"
>
  <TabList class="flex justify-center mb-6">
    <Tab
      class="flex items-center"
      v-slot="{ selected }"
      as="template"
      v-for="tab in list"
    >
      <button
        class="py-2 px-3 rounded-md text-sm font-medium mx-4"
        :class="[selected ? 'bg-gray-100' : '']"
      >{{ tab.name }}</button>
    </Tab>
  </TabList>
</TabGroup>

</template>

<script lang="ts" setup>
import { toRefs } from 'vue'
import {
  TabGroup,
  TabList,
  Tab
} from '@headlessui/vue'
import { type SourceModalTabItem } from '../../store'

const props = defineProps({
  list: {
    type: Array<SourceModalTabItem>,
    required: true
  },
  selectedIndex: {
    type: Number,
    default: 0
  }
})

const { list, selectedIndex } = toRefs(props)

const emits = defineEmits(["changed"])
const changed = (idx: number) => emits("changed", idx)

</script>
