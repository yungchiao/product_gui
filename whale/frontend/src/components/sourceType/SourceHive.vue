<template>
<div>
  <EventModalTabList
    :list="whale.sourceHiveTabList"
    :selectedIndex="whale.sourceHiveTabListActiveIdx"
    @changed="whale.updateSourceHiveTabListActiveIdx"
  />
  <template v-if="getCurTabName === 'main'">
    <Hive :data="main" :errors="whale.curEditItemData.errors" />
  </template>
</div>
  
</template>
  
<script lang="ts" setup>
import { computed, toRefs, PropType } from 'vue'
import { EventModalTabList } from '../common'
import Hive from './Hive.vue'
import { useWhaleStore, type SourceHive } from '../../store'

const whale = useWhaleStore()

const getCurTabName = computed(() => whale.sourceHiveTabList[whale.sourceHiveTabListActiveIdx].id)

const props = defineProps({
  data: {
    type: Object as PropType<SourceHive>,
    required: true
  }
})

const { main } = toRefs(props.data)

</script>
