<template>
<div>
  <Mongo :data="main" :errors="mainStore.curEditItemData.errors" />
</div>
</template>

<script lang="ts" setup>
import { toRefs, PropType } from 'vue'
import Mongo from './Mongo.vue'
import { useWhaleStore, type SinkMongo } from '../../store'

const mainStore = useWhaleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SinkMongo>,
    required: true
  }
})

const { main } = toRefs(props.data)

</script>
