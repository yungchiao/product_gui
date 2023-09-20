<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Group 設定</p>
    <p class="text-sm font-normal text-product-500">用來將資料欄位做群組化(group by)並執行聚合(aggregating)操作。相似於對資料表做 group by 操作</p>
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-full mb-1">
      <span class="text-red-600 mr-1 inline-block mb-1">(必填)</span>Key
      <p class="text-product-500 font-normal">指定群組化的欄位，可以輸入多個 cloumn，需透過 “,” 做分隔</p>
    </p>
    <TextInput
      class="w-3/5"
      :placeholder="keyPlaceholder"
      :isEnabled="isKeyEnabled"
      :defVal="key"
      :isError="errors.key?.isError"
      :errorMessage="errors.key?.errorRes"
      @changed="mainStore.setGroupKey"
    />
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Aggregate
    </p>
    <Dropdown
      :list="mainStore.aggregateList"
      :selectedIndex="aggregateListActiveIndex"
      @changed="mainStore.setGroupAggregate"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-full mb-1">
      <span class="text-red-600 mr-1 inline-block mb-1">(必填)</span>Aggregate Fields
      <p class="text-product-500 font-normal">指定欄位做聚合操作，可以輸入多個 cloumn，需透過 “,” 做分隔</p>
    </p>
    <TextInput
      class="w-3/5"
      :placeholder="aggregateFieldsPlaceholder"
      :isEnabled="isAggregateFieldsEnabled"
      :defVal="aggregateFields"
      :isError="errors.aggregateFields?.isError"
      :errorMessage="errors.aggregateFields?.errorRes"
      @changed="mainStore.setGroupAggregateFields"
    />
  </div>
</div>

</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { TransformGroup } from '../../store/mole'

const mainStore = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<TransformGroup>,
    required: true
  }
})

const {
  key,
  aggregateListActiveIndex,
  aggregateFields,
  errors
} = toRefs(props.data)

const keyPlaceholder = ref<string>("old_colname1,old_colname2,….")
const aggregateFieldsPlaceholder = ref<string>("new_colname1,new_colname2,…")

const isKeyEnabled = ref<boolean>(true)
const isAggregateFieldsEnabled = ref<boolean>(true)

</script>
