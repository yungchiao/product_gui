<template>
<div>
  <EventModalTabList
    :list="mainStore.sourceKafkaCdcTabList"
    :selectedIndex="mainStore.sourceKafkaCdcTabListActiveIdx"
    @changed="mainStore.updateSourceKafkaCdcTabListActiveIdx"
  />
  <template v-if="getCurTabName === 'main'">
    <KafkaCDCMain :data="main" :errors="mainStore.curEditItemData.errors" />
  </template>
</div>
  
</template>

<script lang="ts" setup>
import { computed, toRefs, PropType } from 'vue'
import { EventModalTabList } from '../common'
import KafkaCDCMain from './KafkaCDCMain.vue'
import { useWhaleStore, type SourceKafkaCdc } from '../../store'

const mainStore = useWhaleStore()

const getCurTabName = computed(() => mainStore.sourceKafkaCdcTabList[mainStore.sourceKafkaCdcTabListActiveIdx].id)

const props = defineProps({
  data: {
    type: Object as PropType<SourceKafkaCdc>,
    required: true
  }
})

const { main } = toRefs(props.data)

</script>
