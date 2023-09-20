<template>
<div>
  <div>
    <p class="text-lg font-medium text-product-900">連線資訊</p>
    <p class="text-sm font-normal text-product-500">輸入 Hive SQL 的語句</p>
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="h-[26rem] overflow-auto">
    <div class="flex items-start">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Query
      </p>
      <Textarea
        :placeholder="queryPlaceholder"
        :isEnabled="isQueryEnabled"
        :defVal="mainStore.sourceView.hive.query"
        :isError="mainStore.sourceView.hive.errors.query?.isError"
        :errorMessage="mainStore.sourceView.hive.errors.query?.errorRes"
        @changed="mainStore.setHiveQuery"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  </div>
</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useMoleStore } from '../../store'
import { Textarea } from '../../../../../common/frontend/src/components'

const mainStore = useMoleStore()

const queryPlaceholder = ref<string>("")
const isQueryEnabled = ref<boolean>(true)

</script>