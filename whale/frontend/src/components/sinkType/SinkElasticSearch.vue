<template>
<div>
  <ElasticSearch :data="main" :errors="mainStore.curEditItemData.errors" />
</div>
</template>

<script lang="ts" setup>
import { toRefs, PropType } from 'vue'
import ElasticSearch from './ElasticSearch.vue'
import { useWhaleStore, type SinkEs } from '../../store'

const mainStore = useWhaleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SinkEs>,
    required: true
  }
})

const { main } = toRefs(props.data)

</script>
