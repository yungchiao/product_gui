<template>
<div class="keyTableWrapper">
  <div class="configBlock">
    <Textarea
      :config="config1"
      :isDisabled="isDisabled1"
      @changed="getResult1"
    />
    <Textarea
      :config="config2"
      :isDisabled="isDisabled2"
      @changed="getResult2"
      class="my-6"
    />
    <Textarea
      :config="config3"
      :isDisabled="isDisabled3"
      @changed="getResult3"
    />
  </div>
  <div class="configDes">根據使用者提供的目標欄位(如: 客戶 Id) 聚合其他資料表，產生最後的特徵列表</div>
</div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { Textarea } from '../../../../../common/frontend/src/components'

const results = reactive({
  key1: "",
  key2: "",
  key3: ""
})

const config1 = reactive({
  textareaGroupTitle: "完整資料表名稱",
  errorText: "請輸入正確格式",
  placeholder: "例子: vp_bank.temp123",
  validator: () => { console.log("validator") }
})

const config2 = reactive({
  textareaGroupTitle: "目標 ID 欄位名稱",
  errorText: "請輸入正確格式",
  placeholder: "例子: customer_id",
  validator: () => { console.log("validator") }
})

const config3 = reactive({
  textareaGroupTitle: "特徵資料的時間區間",
  errorText: "請輸入正確格式",
  placeholder: "例子: 202207(yyyymm)",
  validator: () => { console.log("validator") }
})

const isDisabled1 = ref<boolean>(false)
const isDisabled2 = ref<boolean>(false)
const isDisabled3 = ref<boolean>(false)

const getResult1 = (val: string) => { results.key1 = val }
const getResult2 = (val: string) => { results.key2 = val }
const getResult3 = (val: string) => { results.key3 = val }

</script>

<style scoped>
.keyTableWrapper {
  min-width: 1540px;
  width: 100%;
  @apply py-12 px-14 flex justify-between;
}

.configBlock {
  @apply flex flex-col justify-start items-start;
}

.configDes {
  @apply w-96;
}
</style>