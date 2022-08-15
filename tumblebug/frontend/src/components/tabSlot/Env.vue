<template>
  <div class="py-12 px-4">

  <div class="relative top-0 inset-x-0 pb-2 sm:pb-5">
    <div class="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
      <div class="p-2 rounded-lg bg-indigo-600 shadow-lg sm:p-3">
        <div class="flex items-center justify-between flex-wrap">
          <div class="w-0 flex-1 flex items-center">
            <span class="flex p-2 rounded-lg bg-indigo-800">
              <ExclamationIcon class="h-6 w-6 text-white" aria-hidden="true" />
            </span>
            <p class="ml-3 font-medium text-white truncate">
              <span class="hidden md:inline">請確認您的環境支援 Spark 的運算架構，不然本頁的設定不會有效果</span>
            </p>
          </div>
          <!-- <div class="order-3 mt-2 flex-shrink-0 w-full sm:order-2 sm:mt-0 sm:w-auto">
            <a href="#" class="flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-indigo-600 bg-white hover:bg-indigo-50"> 更多訊息 </a>
          </div> -->
          <!-- <div class="order-2 flex-shrink-0 sm:order-3 sm:ml-2">
            <button type="button" class="-mr-1 flex p-2 rounded-md hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-white">
              <span class="sr-only">Dismiss</span>
              <XIcon class="h-6 w-6 text-white" aria-hidden="true" />
            </button>
          </div> -->
        </div>
      </div>
    </div>
  </div>






    <div class="configBlocks">
      <div class="configBlockTop mb-8">
        <!-- <div class="sm:flex sm:items-start">
          <div class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
            <ExclamationIcon class="h-8 w-8 text-red-500" />
          </div>
          <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
            <div class="mt-2">
              <p class="text-sm text-grey-500">請確認您的環境支援 Spark 的運算架構，不然本頁的設定不會有效果</p>
            </div>
          </div>
        </div> -->

        <h3 class="configTitle">Apache Spark 相關設定</h3>

        <div class="checkboxGroup">
          <Checkbox
            :name="checkboxName"
            :defVal="dynamicalAllocation"
            :isDisabled="isDynamicalDisabled"
            @changed="tumblebug.setSparkDynamicalAllocation"
          />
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
            <p class="mb-1">Driver 的 CPU 核心數量</p>
            <NumberInput
              :config="cpuCoreNumConfig"
              :defVal="cpuCoreNum"
              :isDisabled="cpuCoreNumDisabled"
              @changed="tumblebug.setSparkCpuCoreNum"
            />
          </div>
          <div class="inputGroup">
            <TextInput
              :config="ramDriverConfig"
              :isDisabled="ramDriverDisabled"
              :defVal="ramDriver"
              @changed="tumblebug.setSparkRamDriver"
              @isError="tumblebug.setSparkRamDriverError"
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
            <p class="mb-1">Executor 節點總數</p>
            <NumberInput
              :config="executorsConfig"
              :defVal="executors"
              :isDisabled="executorsDisabled"
              @changed="tumblebug.setSparkExecutors"
            />
          </div>
          <div class="inputGroup">
            <p class="mb-1">單一 Executor 的 CPU 核心數量</p>
            <NumberInput
              :config="cpuCoreExecutorConfig"
              :defVal="cpuCoreExecutor"
              :isDisabled="cpuCoreExecutorDisabled"
              @changed="tumblebug.setSparkCpuCoreExecutor"
            />
          </div>
          <div class="inputGroup">
            <TextInput
              :config="ramExecutorConfig"
              :isDisabled="ramExecutorDisabled"
              :defVal="ramExecutor"
              @changed="tumblebug.setSparkRamExecutor"
              @isError="tumblebug.setSparkRamExecutorError"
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
import { ref, reactive, computed } from 'vue'
import { Checkbox, TextInput, NumberInput, ToolTips } from '../../../../../common/frontend/src/components'
// import { ExclamationIcon } from '@heroicons/vue/solid'

import { ExclamationIcon, XIcon } from '@heroicons/vue/outline'
import { useTumblebugStore } from '../../store'

const tumblebug = useTumblebugStore()

const dynamicalAllocation = computed(() => tumblebug.viewData.sparkDynamicalAllocation)
const cpuCoreNum = computed(() => tumblebug.viewData.sparkCpuCoreNum)
const ramDriver = computed(() => tumblebug.viewData.sparkRamDriver)
const executors = computed(() => tumblebug.viewData.sparkExecutors)
const cpuCoreExecutor = computed(() => tumblebug.viewData.sparkCpuCoreExecutor)
const ramExecutor = computed(() => tumblebug.viewData.sparkRamExecutor)

const checkboxName = "動態調整資源配置"
const isDynamicalDisabled = ref<boolean>(false)

const cpuCoreNumConfig = reactive({
  min: 1,
  max: 255,
  step: 1
})
const executorsConfig = reactive({
  min: 1,
  max: 255,
  step: 1
})
const cpuCoreExecutorConfig = reactive({
  min: 1,
  max: 64,
  step: 1
})

const cpuCoreNumDisabled = ref<boolean>(false)
const executorsDisabled = ref<boolean>(false)
const cpuCoreExecutorDisabled = ref<boolean>(false)

const ramDriverConfig = reactive({
  inputGroupTitle: "Driver 的 RAM 數量",
  errorText: "例如2GB, 0.5GB",
  placeholder: "2GB, 0.5GB",
  isRequired: false,
  validator: (val: string) => {
    const verifyPattern = /^[0-9]+(GB|MB)$/gi
    const hasError = !verifyPattern.test(val)

    return hasError
  },
  defaultVal: ramDriver.value
})

const ramExecutorConfig = reactive({
  inputGroupTitle: "單一 Executor 的 RAM 數量",
  errorText: "例如2GB, 0.5GB",
  placeholder: "2GB, 0.5GB",
  isRequired: false,
  validator: (val: string) => {
    const verifyPattern = /^[0-9]+(GB|MB)$/gi
    const hasError = !verifyPattern.test(val)

    return hasError
  },
  defaultVal: ramExecutor.value
})

const ramDriverDisabled = ref<boolean>(false)
const ramExecutorDisabled = ref<boolean>(false)

</script>

<style scoped>
.envTabWrapper {
  /* min-width: 1540px; */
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
    border-black inline-block mb-6 pt-1;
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
