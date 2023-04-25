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
      @click.capture="setActiveItem(idx)"
    >
      <div
        class="flex items-center"
        :class="[item.hasError ? 'text-alert' : '']"
      >
        <ExclamationTriangleIcon
          class="w-5 h-5 mr-3"
          v-if="item.hasError"
        />
        <p>{{ item.id }}</p>
      </div>
      <button
        class="bg-blue-600 text-base font-normal rounded shadow-sm py-1 px-6 text-white"
        @click.stop="editItem(idx)"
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
import { PropType } from 'vue'
import { PlusIcon, MinusIcon, ExclamationTriangleIcon } from '@heroicons/vue/24/solid'
import { type Item, DataStreamType } from '../../store'

const props = defineProps({
  dataStreamType: {
    type: String as PropType<DataStreamType>,
    required: true
  },
  list: {
    type: Array<Item>,
    default: []
  },
  activeItemIdx: {
    type: Number,
    default: 0
  }
})

const emits = defineEmits(["add", "delete", "changed", "edit"])

const addItem = () => emits("add", props.dataStreamType)
const deleteItem = () => emits("delete", props.dataStreamType)
const editItem = (idx: number) => emits("edit", { dataStreamType: props.dataStreamType, idx: idx })
const setActiveItem = (idx: number) => emits("changed", idx)

</script>
