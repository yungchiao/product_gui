<template>
<div>
  <div class="w-80 h-80 rounded-md border border-product-300 overflow-y-auto">
    <div
      class="cursor-default py-3 px-6 text-sm font-medium"
      :class="[activeItemIdx === idx ? 'bg-productForm-200' : '']"
      v-for="(item, idx) in list"
      @click="setActiveItem(idx)"
    >
      {{ item.itemName }}
    </div>
  </div>
  <div class="mt-5">
    <button
      class="
        px-10 py-2 bg-productForm-600 rounded-md
        text-product-100 text-sm mr-6 shadow-sm"
      @click="addItem"
      >新增</button>
    <button
      class="
        px-10 py-2 bg-transparent rounded-md text-sm shadow-sm
        text-product-700 border border-product-900"
      @click="deleteItem"
      >刪除</button>
  </div>
  <slot name="linkCreater"></slot>
</div>

</template>

<script setup lang="ts">
import { toRefs } from 'vue'

type ComLinkItem = {
  itemName: string,
  comName: string
}

const props = defineProps({
  list: {
    type: Array<ComLinkItem>,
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
