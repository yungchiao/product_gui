<template>
<div class="envTabWrapper">
  <div class="configBlocks">
    <div class="configBlockTop mb-8">
      <p class="configTitle">Spark Configurations</p>
      <div class="checkboxGroup">
        <Checkbox
          :name="checkboxName"
          :isDisabled="isCheckboxDisabled"
          @isChecked="getState"
        />
        <ToolTips class="ml-2">
          <template #tooltip>
            empty
          </template>
        </ToolTips>
      </div>
    </div>

    <div class="configBlockBottom">
      <div class="mr-10">
        <div class="inputGroup">
          <TextInput
            :config="config1"
            :isDisabled="disabled1"
            @changed="getResult1"
          >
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
          <TextInput
            :config="config2"
            :isDisabled="disabled2"
            @changed="getResult2"
          >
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
          <TextInput
            :config="config3"
            :isDisabled="disabled3"
            @changed="getResult3"
          >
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
          <TextInput
            :config="config4"
            :isDisabled="disabled4"
            @changed="getResult4"
          >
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
          <TextInput
            :config="config5"
            :isDisabled="disabled5"
            @changed="getResult5"
          >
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

// finel results
const results = reactive({
  key1: "",
  key2: "",
  key3: "",
  key4: "",
  key5: ""
})

const checkboxName = "Resources Dynamic alloaction"
const isCheckboxDisabled = ref<boolean>(false)
const isChecked = ref<boolean>(false)
const getState = (val: boolean) => isChecked.value = val

const config1 = reactive({
  inputGroupTitle: "Desired CPU cores for Driver",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
})

const config2 = reactive({
  inputGroupTitle: "Desired RAM for Driver",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
})

const config3 = reactive({
  inputGroupTitle: "Executor instances",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
})

const config4 = reactive({
  inputGroupTitle: "Desired RAM cores for Executors",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
})

const config5 = reactive({
  inputGroupTitle: "Desired RAM for Driver",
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
  @apply
    text-2xl font-medium border-b-2
    border-black inline-block mb-6;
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
