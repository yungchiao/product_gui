<template>
<img :src="getIcon" alt="icon">
</template>

<script lang="ts" setup>
import { toRefs, computed } from 'vue'
import {
  done,
  notStart,
  inProgress,
  upload,
  download
} from '../assets/img'

const props = defineProps({
  iconName: {
    type: String,
    required: true,
    validator: (value: string) => {
      const iconTypes = [
        'notStart',
        'inProgress',
        'done',
        'download',
        'upload'
      ]

      return iconTypes.indexOf(value) > -1;
    }
  }
})

const { iconName } = toRefs(props)

const getIcon = computed(() => {
  switch(iconName.value) {
    case "notStart":
      return notStart
    case "inProgress":
      return inProgress
    case "done":
      return done
    case "upload":
      return upload
    case "download":
      return download
  }
})

</script>
