<template>
<div class="md:grid md:grid-cols-3 md:gap-6">
  <div class="mt-8 md:mt-8 md:col-span-2">
    <Textarea
      :config="tableNameConfig"
      :isDisabled="tableNameDisabled"
      :defVal="tableName"
      @changed="tumblebug.setKeyTableName"
      @isError="tumblebug.setKeyTableNameError"
    />
    <Textarea
      class="my-6"
      :config="idColConfig"
      :isDisabled="idColDisabled"
      :defVal="idCol"
      @changed="tumblebug.setKeyIdCol"
      @isError="tumblebug.setKeyIdColError"
    />
    <Textarea
      :config="timeColConfig"
      :isDisabled="timeColDisabled"
      :defVal="timeCol"
      @changed="tumblebug.setKeyTimeCol"
      @isError="tumblebug.setKeyTimeColError"
    />
  </div>
  <div class="md:col-span-1 mt-8 md:mt-8">根據使用者提供的目標欄位(如: 客戶 Id) 聚合其他資料表，產生最後的特徵列表</div>
</div>
</template>

<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import { Textarea } from '../../../../../common/frontend/src/components'
import { useTumblebugStore } from '../../store'

const tumblebug = useTumblebugStore()

const tableNameConfig = reactive({
  textareaGroupTitle: "完整資料表名稱",
  errorText: "請輸入英文、數字、底線符號(_)、點符號(.)",
  placeholder: "例子: vp_bank.temp123",
  isRequired: true,
  validator: (val: string) => {
    const verifyPattern = /^([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    return hasError && len > 0
  }
})

const idColConfig = reactive({
  textareaGroupTitle: "目標 ID 欄位名稱",
  errorText: "請輸入英文、數字、底線符號(_)",
  placeholder: "例子: customer_id",
  isRequired: true,
  validator: (val: string) => {
    const verifyPattern = /^(([a-z0-9_]+, )*)([a-z0-9_]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    return hasError && len > 0
  }
})

const timeColConfig = reactive({
  textareaGroupTitle: "特徵資料的時間區間",
  errorText: "請輸入英文、數字、底線符號(_)",
  placeholder: "例子: 202207(yyyymm)",
  isRequired: true,
  validator: (val: string) => {
    const verifyPattern = /^([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length
    
    return hasError && len > 0
  }
})

const tableName = computed(() => tumblebug.viewData.keyTableName)
const idCol = computed(() => tumblebug.viewData.keyIdCol)
const timeCol = computed(() => tumblebug.viewData.keyTimeCol)

const tableNameDisabled = ref<boolean>(false)
const idColDisabled = ref<boolean>(false)
const timeColDisabled = ref<boolean>(false)

</script>

<style scoped>
.keyTableWrapper {
  @apply py-12 px-14 flex justify-between;
}

.configBlock {
  @apply flex flex-col justify-start items-start;
}

.configDes {
  @apply w-96;
}

</style>
