<template>
<div>
  <p class="text-3xl font-bold text-product-300 mb-6">設定資料來源</p>
  <div class="bg-white pt-7 pb-14 px-14 rounded-lg box-content h-[33rem] overflow-auto">
    <div class="grid grid-cols-1 gap-4 items-start lg:grid-cols-3 lg:gap-32">
      <div class="grid grid-cols-1 lg:col-span-1">
        <p class="text-lg font-medium text-product-700 mb-7">選擇來源資料</p>
        <Listbox v-model="selectedTarget">
          <ListboxButton
            class="
              p-2 pr-5 rounded-md text-base shadow-sm
              relative cursor-default bg-productForm-500
              text-white flex w-full items-center mb-1"
            data-cy="sourceListButton"
          >
            <CheckIcon class="w-5 h-4 mr-3" />
            <span class="block truncate text-sm font-medium">{{ selectedTarget.name }}</span>
            <span
              class="
                absolute right-0 flex justify-center items-center
                w-[3.5rem] h-full border-l-2 border-l-productForm-600"
            >
              <ChevronDownIcon class="w-4 h-4 font-bold" />
            </span>
          </ListboxButton>

          <transition
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <ListboxOptions
              class="
                ring-1 ring-black ring-opacity-5 shadow-lg
                overflow-auto rounded text-base w-full max-h-[26rem]"
              data-cy="sourceList"
            >
              <ListboxOption
                v-slot="{ active, selected }"
                v-for="option in mainStore.sourceView.sourceList"
                :key="option.name"
                :value="option"
                as="template"
                class="bg-white hover:bg-productForm-500 cursor-default p-4"
                
              >
                <li :class="[selected ? 'bg-productForm-500' : 'bg-white']">
                  <div class="flex justify-between">
                    <span
                      class="text-sm font-normal mb-2 inline-block"
                      :class="[active || selected ? 'text-white' : 'text-product-900']"
                    >
                      {{ option.name }}
                    </span>
                    <CheckIcon v-if="selected" class="w-5 h-4 text-white" />
                  </div>
                  <div
                    class="text-sm"
                    :class="[active || selected ? 'text-white' : 'text-product-500']"
                  >
                    <p>{{ option.introduction.name }}</p>
                    <p>{{ option.introduction.des1 }}</p>
                    <p>{{ option.introduction.des2 }}</p>
                  </div>
                </li>
              </ListboxOption>
            </ListboxOptions>
          </transition>
        </Listbox>
      </div>
      <div class="grid grid-cols-1 lg:col-span-2 overflow-auto relative">
        <slot name="forwardBackwardButtonGroup"></slot>
        <component :is="getDynamicCom"></component>
      </div>
    </div>
  </div>
</div>

</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import {
  Listbox,
  ListboxButton,
  ListboxOptions,
  ListboxOption,
} from '@headlessui/vue'

import { CheckIcon, ChevronDownIcon } from '@heroicons/vue/24/solid'
import { useMoleStore } from '../../store'
import { HDFS, Hive, MongoDB, JDBC, SFTP, HiveJDBC, S3 } from '../sourceType'

const mainStore = useMoleStore()
const defValIndex = ref<number>(0)
defValIndex.value = mainStore.sourceView.sourceListActiveIndex

const selectedTarget = ref(mainStore.sourceView.sourceList[defValIndex.value])
const getCurSourceListType = computed(() => mainStore.sourceView.curSourceListType)

watch(selectedTarget, (val) => {
  const targetIndex = mainStore.sourceView.sourceList.findIndex((item: { name: string }) => item.name === val.name)

  if (val) mainStore.setSourceListType({ name: val.name, index: targetIndex })
}, { immediate: true, deep: true })

const dynamicComList = {
  "HDFS": HDFS,
  "Hive": Hive,
  "MongoDB": MongoDB,
  "JDBC": JDBC,
  "SFTP": SFTP,
  "Hive JDBC Source": HiveJDBC,
  "S3": S3
}

const getDynamicCom = computed(() => {
  for (const [key, value] of Object.entries(dynamicComList)) {
    if (key === getCurSourceListType.value) return value as any
  }
})

</script>
