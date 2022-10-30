<template>
<div class="w-40">
  <Listbox v-model="selectedTarget" v-slot="{ open }">
    <div class="relative">
      <ListboxButton
        class="
          border p-2 pr-5 rounded text-sm font-medium
          w-full relative cursor-default shadow-sm text-left"
        :class="[open ? 'bd-primary': 'bd-black']"
      >
        <span :class="['customDropdownArrow', open ? 'open': '']"></span>
        <span class="block truncate">{{ selectedTarget?.name }}</span>
      </ListboxButton>

      <transition
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <ListboxOptions
          class="
            overflow-auto rounded bg-white z-10
            text-base w-full border absolute ring-1
            ring-black ring-opacity-5 shadow-lg mt-0.5"
          :class="[open ? 'bd-primary': 'bd-black']"
        >
          <ListboxOption
            v-slot="{ active, selected }"
            v-for="option in list"
            class="
              hover:bg-grey-200 text-sm font-normal
              cursor-default p-2 pr-0"
            :key="option.id"
            :value="option"
            :disabled="option.unavailable"
          >
            <li :class="[
              active ? 'font-medium' : 'font-normal',
              selected ? 'text-primary' : 'text-black']"
            >{{ option.name }}</li>

          </ListboxOption>
        </ListboxOptions>
      </transition>
    </div>
  </Listbox>
</div>

</template>

<script lang="ts" setup>
import {
  ref,
  toRefs,
  watch,
  PropType
} from "vue"

import {
  Listbox,
  ListboxButton,
  ListboxOptions,
  ListboxOption,
} from '@headlessui/vue'

interface DropdownInfo {
  [key: string]: any
}

const emits = defineEmits(["changed"])
const props = defineProps({
  list: {
    type: Object as PropType<DropdownInfo>,
    required: true
  },
  selectedIndex: {
    type: Number,
    default: 0
  }
})

const { list, selectedIndex } = toRefs(props)
const defValIndex = ref<number>(0)
const bindDefVal = () => defValIndex.value = selectedIndex.value
bindDefVal()

const selectedTarget = ref(list.value[defValIndex.value])

watch(selectedTarget, (val) => {
  const targetIndex = list.value.findIndex((item: { name: string }) => item.name === val?.name)
  if (val) emits("changed", { name: val.name, index: targetIndex })
}, { deep: true, immediate: true })

</script>

<style scoped>
.customDropdownArrow {
  right: 5%;
  border-top: 8px solid #383838;
  transform: translateY(-50%) rotateZ(0deg) translateY(0);
  transition: 0.3s cubic-bezier(0.59, 1.39, 0.37, 1.01);
  @apply
    absolute top-1/2 w-0 h-0 border-l-4 border-r-4
    border-l-transparent border-r-transparent;
}

.customDropdownArrow.open {
  transform: rotateZ(180deg) translateY(50%);
  @apply
    border-t-8 border-l-transparent border-r-transparent
    border-solid;
}

</style>