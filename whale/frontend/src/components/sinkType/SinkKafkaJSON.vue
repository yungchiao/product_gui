<template>
<div>
  <KafkaJSON :data="main" :errors="mainStore.curEditItemData.errors" />
</div>
</template>

<script lang="ts" setup>
import { toRefs, PropType } from 'vue'
import KafkaJSON from './KafkaJSON.vue'
import { useWhaleStore, type SinkKafkaJson } from '../../store'

const mainStore = useWhaleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SinkKafkaJson>,
    required: true
  }
})

const { main } = toRefs(props.data)

</script>
