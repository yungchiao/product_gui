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
  <div class="configDes">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fuga officiis ab non architecto saepe. Totam quasi dolor cumque hic sapiente soluta, neque ab eius laboriosam deserunt facere ullam odit. Eos hic omnis ullam ratione architecto aspernatur delectus vel reprehenderit, eius cupiditate perferendis dolore ipsam qui reiciendis dicta, libero nostrum saepe velit maiores nam tempora consectetur. Enim, laboriosam eius. Aspernatur, quo veniam delectus vel quasi illum iste similique consectetur doloribus magnam voluptate omnis a. Ut officiis earum nulla, maiores impedit expedita aspernatur omnis suscipit eius modi dolor! Ipsam voluptates magni tempora, quae distinctio quis exercitationem animi labore voluptas id deserunt sit?</div>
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
  textareaGroupTitle: "full table name",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
})

const config2 = reactive({
  textareaGroupTitle: "target id column name",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
})

const config3 = reactive({
  textareaGroupTitle: "time column name",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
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