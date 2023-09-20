<template>
<div>
  <EventModalTabList
    :list="mainStore.sourceKafkaCsvTabList"
    :selectedIndex="mainStore.sourceKafkaCsvTabListActiveIdx"
    @changed="mainStore.updateSourceKafkaCsvTabListActiveIdx"
  />
  <template v-if="getCurTabName === 'main'">
    <KafkaCSVMain :data="main" :errors="mainStore.curEditItemData.errors" />
  </template>
  <template v-if="getCurTabName === 'checker'">
    <KafkaCSVChecker :data="checker" />
  </template>
</div>
</template>

<script lang="ts" setup>
import { computed, toRefs, PropType } from 'vue'
import { EventModalTabList } from '../common'
import KafkaCSVMain from './KafkaCSVMain.vue'
import KafkaCSVChecker from './KafkaCSVChecker.vue'
import { useWhaleStore, type SourceKafkaCsv } from '../../store'

const mainStore = useWhaleStore()

const getCurTabName = computed(() => mainStore.sourceKafkaCsvTabList[mainStore.sourceKafkaCsvTabListActiveIdx].id)

const props = defineProps({
  data: {
    type: Object as PropType<SourceKafkaCsv>,
    required: true
  }
})

const { main, checker } = toRefs(props.data)

mainStore.updateSourceKafkaCsvTabListActiveIdx(0)

</script>
