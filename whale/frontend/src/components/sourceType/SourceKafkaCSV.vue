<template>
<div>
  <EventModalTabList
    :list="whale.sourceKafkaCsvTabList"
    :selectedIndex="whale.sourceKafkaCsvTabListActiveIdx"
    @changed="whale.updateSourceKafkaCsvTabListActiveIdx"
  />
  <template v-if="getCurTabName === 'main'">
    <KafkaCSVMain :data="main" :errors="whale.curEditItemData.errors" />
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

const whale = useWhaleStore()

const getCurTabName = computed(() => whale.sourceKafkaCsvTabList[whale.sourceKafkaCsvTabListActiveIdx].id)

const props = defineProps({
  data: {
    type: Object as PropType<SourceKafkaCsv>,
    required: true
  }
})

const { main, checker } = toRefs(props.data)

whale.updateSourceKafkaCsvTabListActiveIdx(0)

</script>
