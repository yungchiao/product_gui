<template>
<div>
  <EventModalTabList
    :list="whale.sourceKafkaCdcTabList"
    :selectedIndex="whale.sourceKafkaCdcTabListActiveIdx"
    @changed="whale.updateSourceKafkaCdcTabListActiveIdx"
  />
  <template v-if="getCurTabName === 'main'">
    <KafkaCDCMain :data="main" :errors="whale.curEditItemData.errors" />
  </template>
</div>
  
</template>

<script lang="ts" setup>
import { computed, toRefs, PropType } from 'vue'
import { EventModalTabList } from '../common'
import KafkaCDCMain from './KafkaCDCMain.vue'
import { useWhaleStore, type SourceKafkaCdc } from '../../store'

const whale = useWhaleStore()

const getCurTabName = computed(() => whale.sourceKafkaCdcTabList[whale.sourceKafkaCdcTabListActiveIdx].id)

const props = defineProps({
  data: {
    type: Object as PropType<SourceKafkaCdc>,
    required: true
  }
})

const { main } = toRefs(props.data)

</script>
