<template>
  <div class="envTabWrapper">
    <div class="configBlocks">
      <div class="configBlockTop mb-8">
        <div class="sm:flex sm:items-start">
          <div class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
            <ExclamationIcon class="h-8 w-8 text-red-500" />
          </div>
          <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
            <div class="mt-2">
              <p class="text-sm text-grey-500">請確認您的環境支援 Spark 的運算架構，不然本頁的設定不會有效果</p>
            </div>
          </div>
        </div>

        <h3 class="configTitle">Apache Spark 相關設定</h3>

        <div class="checkboxGroup">
          <Checkbox :name="checkboxName" :isDisabled="isCheckboxDisabled" @isChecked="getState" />
          <ToolTips class="ml-2">
            <template #tooltip>
              <section>Dynamically resource allocation. <p>Please consult your system administrator.</p>
              </section>
            </template>
          </ToolTips>
        </div>
      </div>

      <div class="configBlockBottom">
        <div class="mr-10">
          <div class="inputGroup">
            <TextInput :config="config1" :isDisabled="disabled1" @changed="getResult1">
              <template #hint>
                <ToolTips>
                  <template #tooltip>
                    empty
                  </template>
                </ToolTips>
              </template>
            </TextInput>
          </div>
          <div class="inputGroup">
            <TextInput :config="config2" :isDisabled="disabled2" @changed="getResult2">
              <template #hint>
                <ToolTips>
                  <template #tooltip>
                    empty
                  </template>
                </ToolTips>
              </template>
            </TextInput>
          </div>
        </div>
        <div>
          <div class="inputGroup">
            <TextInput :config="config3" :isDisabled="disabled3" @changed="getResult3">
              <template #hint>
                <ToolTips>
                  <template #tooltip>
                    empty
                  </template>
                </ToolTips>
              </template>
            </TextInput>
          </div>
          <div class="inputGroup">
            <TextInput :config="config4" :isDisabled="disabled4" @changed="getResult4">
              <template #hint>
                <ToolTips>
                  <template #tooltip>
                    empty
                  </template>
                </ToolTips>
              </template>
            </TextInput>
          </div>
          <div class="inputGroup">
            <TextInput :config="config5" :isDisabled="disabled5" @changed="getResult5">
              <template #hint>
                <ToolTips>
                  <template #tooltip>
                    empty
                  </template>
                </ToolTips>
              </template>
            </TextInput>
          </div>
        </div>
      </div>
    </div>
    <div class="configDes"></div>
  </div>

</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { Checkbox, TextInput, ToolTips } from '../../../../../common/frontend/src/components'
import { ExclamationIcon } from '@heroicons/vue/solid'

// finel results
const results = reactive({
  key1: "",
  key2: "",
  key3: "",
  key4: "",
  key5: ""
})

const checkboxName = "動態調整資料配置"
const isCheckboxDisabled = ref<boolean>(false)
const isChecked = ref<boolean>(false)
const getState = (val: boolean) => isChecked.value = val

const config1 = reactive({
  inputGroupTitle: "Driver 的 CPU 核心數量",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
})

const config2 = reactive({
  inputGroupTitle: "Driver 的 RAM 數量",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
})

const config3 = reactive({
  inputGroupTitle: "Executor 節點總數",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
})

const config4 = reactive({
  inputGroupTitle: "單一 Executor 的 CPU 核心數量",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
})

const config5 = reactive({
  inputGroupTitle: "單一 Executor 的 RAM 數量",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
})

const disabled1 = ref<boolean>(false)
const disabled2 = ref<boolean>(false)
const disabled3 = ref<boolean>(false)
const disabled4 = ref<boolean>(false)
const disabled5 = ref<boolean>(false)

const getResult1 = (val: string) => { results.key1 = val }
const getResult2 = (val: string) => { results.key2 = val }
const getResult3 = (val: string) => { results.key3 = val }
const getResult4 = (val: string) => { results.key4 = val }
const getResult5 = (val: string) => { results.key5 = val }

</script>

<style scoped>
.envTabWrapper {
  min-width: 1540px;
  width: 100%;
  @apply py-12 px-14 flex;
}

.configDes {
  /* @apply w-96 h-40 bg-black; */
}

.checkboxGroup {
  @apply flex justify-center items-center;
}

.configTitle {
  @apply text-2xl font-medium border-b-2 border-black inline-block mb-6 pt-1;
}

.configBlockTop {
  @apply flex flex-col items-start justify-center;
}

.configBlockBottom {
  @apply flex;
}

.groupTitle {
  @apply flex justify-start items-center;
}

.inputGroup {
  @apply mb-5;
}

</style>
