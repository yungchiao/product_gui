<template>
<div>
  <ElasticSearch :data="main" :errors="whale.curEditItemData.errors" />
</div>
</template>

<script lang="ts" setup>
import { toRefs, PropType } from 'vue'
import ElasticSearch from './ElasticSearch.vue'
import { useWhaleStore, type SinkEs } from '../../store'

const whale = useWhaleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SinkEs>,
    required: true
  }
})

const { main } = toRefs(props.data)

</script>
