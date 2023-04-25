<template>
<div>
  <EventModalTabList
    :list="whale.sourceKafkaJsonTabList"
    :selectedIndex="whale.sourceKafkaJsonTabListActiveIdx"
    @changed="whale.updateSourceKafkaJsonTabListActiveIdx"
  />
  <template v-if="getCurTabName === 'main'">
    <KafkaJSONMain :data="main" :errors="whale.curEditItemData.errors" />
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

const whale = useWhaleStore()

const getCurTabName = computed(() => whale.sourceKafkaJsonTabList[whale.sourceKafkaJsonTabListActiveIdx].id)

const props = defineProps({
  data: {
    type: Object as PropType<SourceKafkaJson>,
    required: true
  }
})

const { main, checker, extras } = toRefs(props.data)

whale.updateSourceKafkaJsonTabListActiveIdx(0)

</script>
