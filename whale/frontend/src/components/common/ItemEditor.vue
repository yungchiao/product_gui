<template>
<div>
  <div>
    <div
      :class="[activeItemIdx === idx ? 'bg-sky-200' : '']"
      v-for="(item, idx) in list"
      @click="setActiveItem(idx)"
    >
      {{ item.id }}
    </div>
  </div>

  <div>
    <button @click="addItem">+</button>
    <button @click="deleteItem">-</button>
  </div>
</div>
</template>

<script lang="ts" setup>
import { toRefs } from 'vue'

const props = defineProps({
  list: {
    type: Array<{ id: string }>,
    default: []
  },
  activeItemIdx: {
    type: Number,
    default: 0
  }
})

const emits = defineEmits(["add", "delete", "changed"])
const { list, activeItemIdx } = toRefs(props)

const addItem = () => emits("add")
const deleteItem = () => emits("delete")
const setActiveItem = (idx: number) => emits("changed", idx)

</script>
