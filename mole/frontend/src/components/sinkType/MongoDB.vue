<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">MongoDB Sink 設定</p>
    <p class="text-sm font-normal text-product-500">將資料寫入 MongoDB 資料庫</p>
  </div>

  <div class="flex flex-col items-start mb-6">
    <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Path
    </p>
    <TextInput
      class="w-[46%]"
      :placeholder="pathPlaceholder"
      :isEnabled="isPathEnabled"
      :defVal="path"
      :isError="errors.path?.isError"
      :errorMessage="errors.path?.errorRes"
      @changed="mainStore.setSinkMongoDbPath"
    />
  </div>

  <div class="flex flex-col items-start mb-6">
    <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Operation
    </p>
    <Dropdown
      :list="mainStore.sinkMongoDbOperatorList"
      :selectedIndex="operatorListActiveIndex"
      @changed="mainStore.setSinkMongoDbOperation"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
      <span class="text-red-600 mr-1">(必填)</span>Primary Key
    </p>
    <TextInput
      class="w-[46%]"
      :defVal="primaryKey"
      :isError="errors.primaryKey?.isError"
      :errorMessage="errors.primaryKey?.errorRes"
      @changed="mainStore.setSinkMongoDbPrimaryKey"
    />
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { SinkMongoDb } from '../../store/mole'

const mainStore = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SinkMongoDb>,
    required: true
  }
})

const { path, errors, operatorListActiveIndex, primaryKey } = toRefs(props.data)

const pathPlaceholder = ref<string>("mongodb://mongodb0.example.com:27017")
const isPathEnabled = ref<boolean>(true)

</script>
