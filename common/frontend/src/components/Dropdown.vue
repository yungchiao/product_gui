<template>
<div class="w-40">
  <Listbox v-model="selectedTarget" v-slot="{ open }">
    <ListboxButton
      class="listboxButton"
      :class="[open ? 'bd-primary': 'bd-black']"
    >
      <span :class="['customDropdownArrow', open ? 'open': '']"></span>
      <span class="tarName">{{ selectedTarget.name }}</span></ListboxButton>
    <transition
      leave-active-class="leave-active"
      leave-from-class="leave-from"
      leave-to-class="leave-to"
    >
      <ListboxOptions
        class="listboxOptions"
        :class="[open ? 'bd-primary': 'bd-black']"
      >
        <ListboxOption
          v-slot="{ active, selected }"
          v-for="option in list"
          class="listboxOption"
          :key="option.id"
          :value="option"
          :disabled="option.unavailable"
        >
          <li :class="[
            active ? 'font-md' : 'font-nr',
            selected ? 'textColor-primary' : 'textColor-black']"
          >{{ option.name }}</li>

        </ListboxOption>
      </ListboxOptions>
    </transition>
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
} from '../../../../node_modules/@headlessui/vue'

interface DropdownInfo {
  [key: string]: any
}

const emits = defineEmits(["changed"])
const props = defineProps({
  list: {
    type: Object as PropType<DropdownInfo>,
    required: true
  }
})

const { list } = toRefs(props)
const selectedTarget = ref(list.value[0])

watch(selectedTarget, (val) => {
  if (val) emits("changed", val.name)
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
    border-t-primary border-solid;
}

.listboxButton {
  @apply
    border p-2 pr-5 rounded text-base
    w-full relative cursor-default;
}

.bd-primary {
  @apply border-primary;
}

.bd-black {
  @apply border-black;
}

.tarName {
  @apply block truncate;
}

.leave-active {
  @apply transition duration-100 ease-in;
}

.leave-from {
  @apply opacity-100;
}

.leave-to {
  @apply opacity-0;
}

.listboxOptions {
  @apply
    overflow-auto rounded
    text-base w-full border;
}

.listboxOption {
  @apply
    hover:bg-grey-200
    cursor-default p-2 pr-0;
}

.font-md {
  @apply font-medium;
}

.font-nr {
  @apply font-normal;
}

.textColor-primary {
  @apply text-primary;
}

.textColor-black {
  @apply text-black;
}

</style>