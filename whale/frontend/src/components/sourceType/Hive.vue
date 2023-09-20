<template>
<div>
  <div class="h-[72vh] overflow-scroll text-left">
    <div class="mb-4">
      <p class="mb-4 text-lg font-medium text-gray-900">Source - Hive</p>
      <p class="text-sm font-normal text-gray-500">透過 Spark Structured Streaming 讀取特定 Hive 資料表</p>
    </div>

    <div class="mb-4">
      <div class="text-sm font-medium mb-1">
        <p>
          <span class="text-red-700">(必填)</span> Name
        </p>
        <p class="font-normal text-gray-700">事件來源名稱</p>
      </div>
      <TextInput
        class="w-full"
        :defVal="name"
        :isError="nameOb.isError"
        :errorMessage="nameOb.errorRes"
        :placeholder="namePlaceholder"
        @changed="mainStore.setSourceHiveMainName"
      />
    </div>

    <div class="mb-4">
      <div class="text-sm font-medium mb-1">
        <p>
          <span class="text-red-700">(必填)</span> Query
        </p>
        <p class="font-normal text-gray-700">查詢 Hive SQL 語法</p>
      </div>
      <Textarea
        class="w-4/5"
        :defVal="query"
        :isError="queryOb.isError"
        :errorMessage="queryOb.errorRes"
        @changed="mainStore.setSourceHiveMainQuery"
      />
    </div>

    <div class="mb-4">
      <div class="text-sm font-medium mb-1">
        <p>
          <span class="text-red-700">(必填)</span> Register Temp View Name
        </p>
        <p class="font-normal text-gray-700">
          將讀入的 Hive table 註冊一個 temp_view, 主要目的為提供刷新 hive table 機制 ,<br />
          同時使用者也可利用此 view 進行 Spark Sql 語法操作
        </p>
      </div>
      <TextInput
        class="w-full"
        :defVal="registerTempViewName"
        :isError="registerTempViewNameOb.isError"
        :errorMessage="registerTempViewNameOb.errorRes"
        @changed="mainStore.setSourceHiveMainRegisterTempViewName"
      />
    </div>

    <div>
      <div class="mb-3">
        <div class="flex items-center">
          <Switcher
            class="mr-3"
            :defVal="openUpdateHiveTable"
            @changed="mainStore.setSourceHiveMainUpdateHiveTable"
          />
          <p class="text-sm font-medium text-gray-900">啟用更新 In Memory Hive Table</p>
        </div>
      </div>

      <div
        class="pl-5"
        :class="[openUpdateHiveTable ? '' : 'opacity-30 pointer-events-none']"
      >
        <div class="mb-4">
          <div class="text-sm font-medium mb-1">
            <p>
              <span class="text-red-700">(必填)</span> Refresh Source Name
            </p>
            <p class="font-normal text-gray-700">
              因更新機制為監聽使用者所指定的 kafka topic, 而此 topic 資訊應於 config folder json file <br />
              “source/kafka/xxx.json” 中, 假使 xxx 名稱為 kafka_for_hive.json, ‘refresh_source_name’ 值<br />
              則需填入 ‘kafka_for_hive’
            </p>
          </div>
          <TextInput
            class="w-full"
            :defVal="refreshSourceName"
            :isError="refreshSourceNameOb.isError"
            :errorMessage="refreshSourceNameOb.errorRes"
            :isEnabled="openUpdateHiveTable"
            @changed="mainStore.setSourceHiveMainRefreshSourceName"
          />
        </div>

        <div class="mb-4">
          <div class="text-sm font-medium mb-1">
            <p>
              <span class="text-red-700">(必填)</span> Refresh Pattern
            </p>
            <p class="font-normal text-gray-700">
              讀取的 kafak source 來源中利用 spark sql expression 方式來指定特定條件下才做更新,<br />
              如需 kafka topic 一有資料就須更新的情況下則留空字串 ''
            </p>
          </div>
          <TextInput
            class="w-full"
            :defVal="refreshPattern"
            :isError="refreshPatternOb.isError"
            :errorMessage="refreshPatternOb.errorRes"
            :isEnabled="openUpdateHiveTable"
            @changed="mainStore.setSourceHiveMainRefreshPattern"
          />
        </div>
      </div>
    </div>
  </div>
</div>
</template>

<script lang="ts" setup>
import { PropType, toRefs } from 'vue'
import { TextInput, Textarea, Switcher } from '../../../../../common/frontend/src/components'
import { useWhaleStore, type SourceHiveMain, SourceHiveMainErrors } from '../../store'

const mainStore = useWhaleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SourceHiveMain>,
    required: true
  },
  errors: {
    type: Object as PropType<{ main: SourceHiveMainErrors }>,
    required: true
  }
})

const {
  name,
  query,
  registerTempViewName,
  openUpdateHiveTable,
  refreshSourceName,
  refreshPattern
} = toRefs(props.data)

const {
  name: nameOb,
  query: queryOb,
  registerTempViewName: registerTempViewNameOb,
  refreshSourceName: refreshSourceNameOb,
  refreshPattern: refreshPatternOb
} = toRefs(props.errors.main)

const namePlaceholder = "MY_CSV_SOURCE1"

</script>
