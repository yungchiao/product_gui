<template>
<div>
  <KafkaCSV :data="main" :errors="whale.curEditItemData.errors" />
</div>
</template>

<script lang="ts" setup>
import { toRefs, PropType } from 'vue'
import KafkaCSV from './KafkaCSV.vue'
import { useWhaleStore, type SinkKafkaCsv } from '../../store'

const whale = useWhaleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SinkKafkaCsv>,
    required: true
  }
})

const { main } = toRefs(props.data)

</script>
