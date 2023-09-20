<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Query Executor 設定</p>
    <p class="text-sm font-normal text-product-500">從 Hive 獲取其他 table，然後與先前 dataframe 的轉換結果進行複雜的 Hive SQL 操作(Join、Union 等等...)</p>
  </div>

  <div class="h-[26rem] overflow-auto">
    <div class="flex flex-col items-start mb-9">
      <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
        <span class="text-red-600 mr-1">(必填)</span>Source View Name
      </p>
      <TextInput
        :placeholder="sourceViewNamePlaceholder"
        :isEnabled="isSourceViewNameEnabled"
        :defVal="sourceViewName"
        :isError="errors.sourceViewName?.isError"
        :errorMessage="errors.sourceViewName?.errorRes"
        @changed="mainStore.setQueryExecutorSourceViewName"
      />
    </div>

    <div class="flex flex-col items-start mb-9">
      <p class="text-sm font-medium text-product-700 w-1/3 mb-3">
        <span class="text-red-600 mr-1">(必填)</span>Define TempViews
      </p>
      <div class="flex w-full mb-7 pl-[2.6rem]">
        <div class="w-1/2">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">Temp View Table 1</p>
          <TextInput
            class="w-full"
            :placeholder="tempViewsItem1NamePlaceholder"
            :isEnabled="isTempViewsItem1NameEnabled"
            :defVal="tempViews[0].name"
            :isError="errors.tempViews.item1.name?.isError"
            :errorMessage="errors.tempViews.item1?.name.errorRes"
            @changed="mainStore.setQueryExecutorTempViewTableOne"
          />
        </div>
        <div class="w-1/2">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">Hive SQL Query 1</p>
          <Textarea
            class="w-full"
            :placeholder="tempViewsItem1QueryPlaceholder"
            :isEnabled="isTempViewsItem1QueryEnabled"
            :defVal="tempViews[0].query"
            :isError="errors.tempViews.item1.query?.isError"
            :errorMessage="errors.tempViews.item1.query?.errorRes"
            @changed="mainStore.setQueryExecutorTempViewQueryOne"
          />
        </div>
      </div>

      <div class="flex w-full pl-[2.6rem]">
        <div class="w-1/2">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">Temp View Table 2</p>
          <TextInput
            class="w-full"
            :placeholder="tempViewsItem2NamePlaceholder"
            :isEnabled="isTempViewsItem2NameEnabled"
            :defVal="tempViews[1].name"
            :isError="errors.tempViews.item2.name?.isError"
            :errorMessage="errors.tempViews.item2?.name.errorRes"
            @changed="mainStore.setQueryExecutorTempViewTableTwo"
          />
        </div>
        <div class="w-1/2">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">Hive SQL Query 2</p>
          <Textarea
            class="w-full"
            :placeholder="tempViewsItem2QueryPlaceholder"
            :isEnabled="isTempViewsItem2QueryEnabled"
            :defVal="tempViews[1].query"
            :isError="errors.tempViews.item2.query?.isError"
            :errorMessage="errors.tempViews.item2.query?.errorRes"
            @changed="mainStore.setQueryExecutorTempViewQueryTwo"
          />
        </div>
      </div>
    </div>

    <div class="flex flex-col items-start">
      <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
        <span class="text-red-600 mr-1">(必填)</span>Main Hive Query
      </p>
      <Textarea
        class="w-full"
        :placeholder="queryPlaceholder"
        :isEnabled="isQueryEnabled"
        :defVal="query"
        :isError="errors.query?.isError"
        :errorMessage="errors.query?.errorRes"
        @changed="mainStore.setQueryExecutorQuery"
      />
    </div>
  </div>
</div>

</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Textarea } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { TransformQueryExecutor } from '../../store/mole'

const mainStore = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<TransformQueryExecutor>,
    required: true
  }
})

const { sourceViewName, tempViews, query, errors } = toRefs(props.data)

const sourceViewNamePlaceholder = ref<string>("")
const tempViewsItem1NamePlaceholder = ref<string>("")
const tempViewsItem2NamePlaceholder = ref<string>("")
const tempViewsItem1QueryPlaceholder = ref<string>("")
const tempViewsItem2QueryPlaceholder = ref<string>("")
const queryPlaceholder = ref<string>("")

const isSourceViewNameEnabled = ref<boolean>(true)
const isTempViewsItem1NameEnabled = ref<boolean>(true)
const isTempViewsItem2NameEnabled = ref<boolean>(true)
const isTempViewsItem1QueryEnabled = ref<boolean>(true)
const isTempViewsItem2QueryEnabled = ref<boolean>(true)
const isQueryEnabled = ref<boolean>(true)

</script>
