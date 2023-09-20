<template>
<div class="h-[72vh] overflow-scroll text-left">
  <div>
    <div class="flex items-center mb-5">
      <Switcher
        class="mr-3"
        :defVal="openStartTime"
        @changed="mainStore.setSourceKafkaJsonExtrasStartTime"
      />
      <p class="text-sm font-medium text-gray-900">啟用 Add Start Time</p>
    </div>

    <div
      class="pl-7 duration-150"
      :class="[openStartTime ? '' : 'opacity-30 pointer-events-none']"
    >
      <p class="text-sm font-normal text-gray-500 mb-4">額外新增一欄位: 當下開始處理時間</p>
      <div class="mb-4">
        <div class="text-sm font-medium mb-1">
          <p>Format</p>
          <p class="font-normal text-gray-700">
            參考 Java 日期格式<br />
            https://docs.oracle.com/javase/7/docs/api/java/text/SimpleDateFormat.html
          </p>
        </div>
        <TextInput
          class="w-full"
          :defVal="format"
          :placeholder="formatPlaceholder"
          @changed="mainStore.setSourceKafkaJsonExtrasFormat"
        />
      </div>

      <div>
        <div class="text-sm font-medium mb-1">
          <p>Column Name</p>
          <p class="font-normal text-gray-700">新增的欄位名稱</p>
        </div>
        <TextInput
          class="w-full"
          :defVal="startTimeColname"
          :placeholder="startTimeColumnNamePlaceholder"
          @changed="mainStore.setSourceKafkaJsonExtrasStartTimeColname"
        />
      </div>
    </div>
  </div>

  <div class="bg-gray-300 w-full h-[1px] my-8"></div>

  <div>
    <div class="flex items-center mb-5">
      <Switcher
        class="mr-3"
        :defVal="openHashTag"
        @changed="mainStore.setSourceKafkaJsonExtrasHashTag"
      />
      <p class="text-sm font-medium text-gray-900">啟用 Hash Tag</p>
    </div>

    <div
      class="pl-7 duration-150"
      :class="[openHashTag ? '' : 'opacity-30 pointer-events-none']"
    >
      <p class="text-sm font-normal text-gray-500 mb-4">新增一特定欄位，然後把特定數個欄位的值，合併再一起進行 MD5 hash</p>
      <div class="mb-4">
        <div class="text-sm font-medium mb-1">
          <p>Use Columns</p>
          <p class="font-normal text-gray-700">
            使用哪些欄位做 md5 hash
          </p>
        </div>
        <TextInput
          class="w-full"
          :defVal="useColumns"
          :placeholder="useColumnsPlaceholder"
          @changed="mainStore.setSourceKafkaJsonExtrasUseColumns"
        />
      </div>

      <div>
        <div class="text-sm font-medium mb-1">
          <p>Column Name</p>
          <p class="font-normal text-gray-700">新增的欄位名稱</p>
        </div>
        <TextInput
          class="w-full"
          :defVal="hashTagColname"
          :placeholder="hashTagColumnNamePlaceholder"
          @changed="mainStore.setSourceKafkaJsonExtrasHashTagColname"
        />
      </div>
    </div>
  </div>
</div>
</template>

<script lang="ts" setup>
import { PropType, toRefs } from 'vue'
import { Switcher, TextInput } from '../../../../../common/frontend/src/components'
import { useWhaleStore, type SourceKafkaJsonExtras } from '../../store'

const mainStore = useWhaleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SourceKafkaJsonExtras>,
    required: true
  }
})

const {
  openStartTime,
  format,
  startTimeColname,
  openHashTag,
  useColumns,
  hashTagColname
} = toRefs(props.data)

const formatPlaceholder = "yyyy-MM-dd HH:mm:ss"
const startTimeColumnNamePlaceholder = "start_time"
const useColumnsPlaceholder = "col1, col2"
const hashTagColumnNamePlaceholder = "hash_col"

</script>
