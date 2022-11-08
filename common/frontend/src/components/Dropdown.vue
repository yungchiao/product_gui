<template>
<div class="w-40">
  <Listbox
    v-model="selectedTarget"
    v-slot="{ open }"
    :disabled="isDisabled"
  >
    <div class="relative">
      <ListboxButton
        class="
          border p-2 pr-5 rounded text-sm font-medium
          w-full relative shadow-sm text-left"
        :class="[
          [open ? 'bd-primary': 'bd-black'],
          [isDisabled ? 'bg-enabled pointer-events-none border-grey-400 text-gray-500' : 'cursor-default']
        ]"
      >
        <span
          class="
            customDropdownArrow
            absolute top-1/2 w-0 h-0 -translate-y-1/2
            right-[5%] border-t-8 border-l-4 border-r-4
            border-l-transparent border-r-transparent border-black
          "
          :class="[
            [open ? 'open': ''],
            [isDisabled ? 'border-t-gray-500' : 'border-t-black']
          ]"
        ></span>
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
  PropType,
  computed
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
  },
  isDisabled: {
    type: Boolean,
    default: false
  }
})

const { list, selectedIndex, isDisabled } = toRefs(props)

const getCurIndex = computed(() =>
  selectedIndex.value + 1 > list.value.length ? 0 : selectedIndex.value
)

const selectedTarget = ref(list.value[getCurIndex.value])

watch(selectedTarget, (val) => {
  const targetIndex = list.value.findIndex((item: { name: string }) => item.name === val?.name)
  if (val) emits("changed", { name: val.name, index: targetIndex })
}, { deep: true, immediate: true })

</script>

<style scoped>
.customDropdownArrow {
  transform: translateY(-50%) rotateZ(0deg) translateY(0);
  transition: 0.3s cubic-bezier(0.59, 1.39, 0.37, 1.01);
}

.customDropdownArrow.open {
  transform: rotateZ(180deg) translateY(50%);
}

</style>