<template>
<div class="h-full">
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Expression Transformer 設定</p>
    <p class="text-sm font-normal text-product-500">透過表達式字串使用 Spark 內建的SQL 函數, 或 Hive 的 UDF</p>
  </div>

  <div class="flex h-full">
    <div class="mr-7 w-2/3">
      <div class="flex flex-col items-start mb-6">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>欄位名稱
        </p>
        <TextInput
          class="w-full"
          :placeholder="colNamePlaceholder"
          :isEnabled="isColNameEnabled"
          :defVal="colName"
          :isError="errors.colName?.isError"
          :errorMessage="errors.colName?.errorRes"
          @changed="mainStore.setExpressionTransformerColName"
        />
      </div>

      <div class="flex flex-col items-start">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>運算式
        </p>
        <Textarea
          class="w-full h-[13rem]"
          :placeholder="operationPlaceholder"
          :isEnabled="isOperationEnabled"
          :defVal="operation"
          :isError="errors.operation?.isError"
          :errorMessage="errors.operation?.errorRes"
          @changed="mainStore.setExpressionTransformerOperation"
        />
      </div>
    </div>

    <div class="w-1/3 h-3/4">
      <p class="text-sm font-medium text-product-700 mb-1">常用 Spark 技術文件</p>
      <div class="border border-product-300 h-full w-full py-2 px-3 pl-8 text-sm font-normal text-product-900">
        <ul class="list-disc">
          <li v-for="item in sparkDocList">
            <a :href="item.href" target="_blank" class="underline">
              {{ item.name }}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</div>

</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Textarea } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { TransformExpressionTransformer } from '../../store/mole'

const mainStore = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<TransformExpressionTransformer>,
    required: true
  }
})

const { colName, operation, errors } = toRefs(props.data)

const sparkDocList = [
  {
    name: "Spark SQL 簡介",
    href: "https://spark.apache.org/sql/"
  },
  {
    name: "Spark SQL 手冊",
    href: "https://spark.apache.org/docs/latest/api/sql/"
  }
]

const colNamePlaceholder = ref<string>("")
const operationPlaceholder = ref<string>("")

const isColNameEnabled = ref<boolean>(true)
const isOperationEnabled = ref<boolean>(true)

</script>
