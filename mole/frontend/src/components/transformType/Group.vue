<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Group 設定</p>
    <p class="text-sm font-normal text-product-500">用來將資料欄位做群組化(group by)並執行聚合(aggregating)操作。相似於對資料表做 group by 操作</p>
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Key
    </p>
    <TextInput
      :placeholder="keyPlaceholder"
      :isEnabled="isKeyEnabled"
      :defVal="key"
      :isError="errors.key?.isError"
      :errorMessage="errors.key?.errorRes"
      @changed="mole.setGroupKey"
    />
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Aggregate
    </p>
    <Dropdown
      :list="mole.aggregateList"
      :selectedIndex="aggregateListActiveIndex"
      @changed="mole.setGroupAggregate"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Aggregate Fields
    </p>
    <TextInput
      :placeholder="aggregateFieldsPlaceholder"
      :isEnabled="isAggregateFieldsEnabled"
      :defVal="aggregateFields"
      :isError="errors.aggregateFields?.isError"
      :errorMessage="errors.aggregateFields?.errorRes"
      @changed="mole.setGroupAggregateFields"
    />
  </div>
</div>

</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { TransformGroup } from '../../store/mole'

const mole = useMoleStore()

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

const keyPlaceholder = ref<string>("")
const aggregateFieldsPlaceholder = ref<string>("")

const isKeyEnabled = ref<boolean>(true)
const isAggregateFieldsEnabled = ref<boolean>(true)

</script>
