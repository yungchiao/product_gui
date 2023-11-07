<template>
<div class="relative w-full p-4">
  <div class="
    bg-white absolute pointer-events-none z-0
    w-full h-full left-1/2 top-1/2 -translate-x-1/2
    -translate-y-1/2 opacity-70 rounded-md"
  ></div>
  <div class="relative flex justify-between items-end mb-4 z-10">
    <div>
      <p class="text-lg text-gray-900 mb-1 font-medium">您的檔案紀錄</p>
      <p class="text-sm text-gray-500 font-normal">您儲存的專案設定都會在這個列表</p>
    </div>
    <div class="flex relative w-2/5 rounded overflow-hidden">
      <TextInput
        class="!w-full !max-w-full bg-white"
        placeholder="search..."
        :defVal="searchVal"
        @changed="searchChange"
      >
        <template #icon>
          <SearchCircleIcon class="mr-2 w-6 h-6 text-gray-600" />
        </template>
      </TextInput>
    </div>
  </div>

  <div class="relative z-10 bg-white w-full overflow-auto max-h-[20rem] border border-gray-200 rounded-lg shadow">
    <table class="text-left table-auto w-full">
      <thead class="text-gray-500 text-xs border-b border-gray-200 overflow-auto h-[3rem]">
        <tr>
          <th
            class="pt-3 pb-1.5 pl-6 sticky top-0 z-10 bg-gray-50"
            v-for="(headerCol, index) in headerCols"
            :colspan="index === headerCols.length - 1 ? 2 : 1"
          >
            <div
              class="inline-flex items-start"
              :class="[headerCol.canSort && list.length > 1 ? 'cursor-pointer' : 'pointer-events-none']"
              @click="emits('sort', headerCol)"
            >
              <p
                class="mr-1 whitespace-nowrap"
                :class="[(sortedType === headerCol.key && list.length > 1) ? productColor : 'text-gray-500']"
              >{{ headerCol.name }}</p>
              <ChevronUpIcon
                v-if="headerCol.canSort"
                class="w-5 h-5 -translate-y-[0.25rem] duration-200"
                :class="[
                  [headerCol.isAsc ? 'rotate-0' : 'rotate-180'],
                  [list.length <= 1 ? 'text-gray-300' : 'text-gray-900'],
                  [(sortedType === headerCol.key && list.length > 1) ? productColor : '']
                ]"
              />
            </div>
          </th>
        </tr>
      </thead>
      <tbody class="overflow-y-auto">
        <template v-if="list.length > 0">
          <tr v-for="(item, index) in list" class="text-sm break-all hover:bg-product-100">
            <td
              class="py-3 text-gray-900"
              :class="[idx === Object.keys(item).length - 1 ? 'flex justify-between px-6' : 'pl-6']"
              v-for="(i, _, idx) in item"
            >
              <!-- <p>{{ item[headerCols[idx].key] }}</p> -->
              <p>{{ renderValue(item, Number(idx), props.headerCols) }}</p>
              <div v-if="idx === Object.keys(item).length - 1" class="text-indigo-600 text-sm flex">
                <button class="mx-5 whitespace-nowrap" @click="emits('download', index)">下載</button>
                <button class="mx-5 whitespace-nowrap" @click="emits('copy', index)">建立副本</button>
                <button class="mx-5 whitespace-nowrap" @click="emits('remove', item)">刪除</button>
              </div>
            </td>
          </tr>
        </template>
        <tr v-else>
          <td :colspan="headerCols.length" class="text-center text-lg text-gray-500 py-4">沒有任何專案紀錄</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
</template>

<script setup lang="ts">
import { toRefs } from 'vue'
import TextInput from '../TextInput.vue'
import { HeaderCol } from '../userDataList/type'
import { SearchCircleIcon } from '@heroicons/vue/outline'
import { ChevronUpIcon } from '@heroicons/vue/solid'

type P = {
  headerCols: HeaderCol<string>[]
  list: any[]
  searchVal: string
  sortedType: string
  productColor: string
}

const props = defineProps<P>()

const { list, searchVal, headerCols, sortedType, productColor } = toRefs(props)
const emits = defineEmits(["download", "copy", "remove", "searchChanged", "sort"])

const searchChange = (val: string) => emits("searchChanged", val)

function renderValue(item:any, index:number, headers:any):string{
  return item[headers[index].key]
}

</script>
