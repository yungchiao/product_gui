<template>
<div>
  <div class="inline-flex flex-col mb-8">
    <div
      class="
        min-w-[28rem] rounded px-3 py-3 text-lg font-normal
        text-gray-800 cursor-pointer flex items-center justify-between
      "
      :class="[activeItemIdx === idx ? 'bg-sky-200' : '']"
      v-for="(item, idx) in list"
      @click="setActiveItem(idx)"
    >
      <p>{{ item.id }}</p>
      <button
        class="bg-blue-600 text-base font-normal rounded shadow-sm py-1 px-6 text-white"
        @click="editItem(idx)"
      >編輯</button>
    </div>
  </div>

  <div>
    <button
      class="rounded-tl-md rounded-bl-md text-lg px-3 py-3 border border-gray-300"
      @click="addItem"
    >
      <PlusIcon class="w-4" />
    </button>
    <button
      class="rounded-tr-md rounded-br-md text-lg px-3 py-3 border border-gray-300 duration-200"
      :class="[
        (list.length === 0 || activeItemIdx === -1) ?
          'pointer-events-none bg-gray-300 text-gray-500' : 'text-black']"
      @click="deleteItem"
    >
      <MinusIcon class="w-4" />
    </button>
  </div>
</div>
</template>

<script lang="ts" setup>
import { toRefs } from 'vue'
import { PlusIcon, MinusIcon } from '@heroicons/vue/24/solid'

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

const emits = defineEmits(["add", "delete", "changed", "edit"])
const { list, activeItemIdx } = toRefs(props)

const addItem = () => emits("add")
const deleteItem = () => emits("delete")
const editItem = (idx: number) => emits("edit", idx)
const setActiveItem = (idx: number) => emits("changed", idx)

</script>
