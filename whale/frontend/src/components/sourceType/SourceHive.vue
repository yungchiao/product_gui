<template>
<div>
  <EventModalTabList
    :list="mainStore.sourceHiveTabList"
    :selectedIndex="mainStore.sourceHiveTabListActiveIdx"
    @changed="mainStore.updateSourceHiveTabListActiveIdx"
  />
  <template v-if="getCurTabName === 'main'">
    <Hive :data="main" :errors="mainStore.curEditItemData.errors" />
  </template>
</div>
  
</template>
  
<script lang="ts" setup>
import { computed, toRefs, PropType } from 'vue'
import { EventModalTabList } from '../common'
import Hive from './Hive.vue'
import { useWhaleStore, type SourceHive } from '../../store'

const mainStore = useWhaleStore()

const getCurTabName = computed(() => mainStore.sourceHiveTabList[mainStore.sourceHiveTabListActiveIdx].id)

const props = defineProps({
  data: {
    type: Object as PropType<SourceHive>,
    required: true
  }
})

const { main } = toRefs(props.data)

</script>
