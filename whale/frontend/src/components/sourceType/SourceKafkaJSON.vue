<template>
<div>
  <EventModalTabList
    :list="mainStore.sourceKafkaJsonTabList"
    :selectedIndex="mainStore.sourceKafkaJsonTabListActiveIdx"
    @changed="mainStore.updateSourceKafkaJsonTabListActiveIdx"
  />
  <template v-if="getCurTabName === 'main'">
    <KafkaJSONMain :data="main" :errors="mainStore.curEditItemData.errors" />
  </template>
  <template v-if="getCurTabName === 'checker'">
    <KafkaJSONChecker :data="checker" />
  </template>
  <template v-if="getCurTabName === 'extras'">
    <KafkaJSONExtras :data="extras" />
  </template>
</div>

</template>

<script lang="ts" setup>
import { computed, toRefs, PropType } from 'vue'
import { EventModalTabList } from '../common'
import KafkaJSONMain from './KafkaJSONMain.vue'
import KafkaJSONChecker from './KafkaJSONChecker.vue'
import KafkaJSONExtras from './KafkaJSONExtras.vue'
import { useWhaleStore, type SourceKafkaJson } from '../../store'

const mainStore = useWhaleStore()

const getCurTabName = computed(() => mainStore.sourceKafkaJsonTabList[mainStore.sourceKafkaJsonTabListActiveIdx].id)

const props = defineProps({
  data: {
    type: Object as PropType<SourceKafkaJson>,
    required: true
  }
})

const { main, checker, extras } = toRefs(props.data)

mainStore.updateSourceKafkaJsonTabListActiveIdx(0)

</script>
