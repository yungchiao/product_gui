<template>
  <div class="flex flex-col">
    <div class="mb-6">
      <p class="font-medium leading-6 text-gray-900 text-lg mb-1">運行環境</p>
      <p class="font-normal text-gray-500	text-sm">Tumblebug 可以帶入 Spark 的相關設定，您可以選擇動態配置讓系統自動決定，或手動設定需要的運算資源</p>
    </div>
    <div class="mb-16">
      <p class="font-medium leading-6 text-gray-700 text-lg mb-1">動態配置運算資源</p>
      <p class="font-normal text-gray-500 text-sm mb-1">您必須確認環境有支援 Spark & Yarn 否則不會有效果的</p>
      <Switcher
        :config="dynamicalAllocationConfig"
        :defVal="tumblebug.viewData.sparkDynamicalAllocation"
        :isDisabled="dynamicalAllocationDisabled"
        @changed="tumblebug.setSparkDynamicalAllocation"
      />
    </div>
    <div class="mb-24">
      <div>
        <p class="font-medium leading-6 text-gray-900 text-lg mb-1">主節點 (Driver) 設定</p>
        <p class="font-normal text-gray-500	text-sm">收納所有運算結果的電腦單元</p>
      </div>
      <div class="h-0.5 w-full my-5 bg-grey-200"></div>

      <div class="flex items-center w-full">
        <div class="w-1/2">
          <p class="font-medium text-gray-700	text-sm mb-0.5">CPU 核心數量</p>
          <p class="font-normal	text-gray-500 text-sm">CPU 決定了整體的運算速度</p>
        </div>
        <NumberInput
          :config="cpuCoreNumConfig"
          :defVal="tumblebug.viewData.sparkCpuCoreNum"
          :isDisabled="cpuCoreNumDisabled"
          @changed="tumblebug.setSparkCpuCoreNum"
          @isError="tumblebug.setSparkCpuCoreNumError"
        />
      </div>
      <div class="h-0.5 w-full my-5 bg-grey-200"></div>

      <div class="flex items-center w-full">
        <div class="w-1/2">
          <p class="font-medium text-gray-700	text-sm mb-0.5">記憶體大小</p>
          <p class="font-normal text-gray-500	text-sm">記憶體(RAM) 決定了快速運算的幅度</p>
        </div>
        <TextInput
          :config="ramDriverConfig"
          :isDisabled="ramDriverDisabled"
          :defVal="tumblebug.viewData.sparkRamDriver"
          :isError="tumblebug.errors.sparkRamDriver.isError"
          :errorMessage="tumblebug.errors.sparkRamDriver.errorRes"
          @changed="tumblebug.setSparkRamDriver"
        />
      </div>
      <div class="h-0.5 w-full my-5 bg-grey-200"></div>
    </div>

    <div>
      <div>
        <p class="font-medium leading-6 text-gray-900 text-lg mb-1">分散運算節點 (Executor) 設定</p>
        <p class="font-normal text-gray-500	text-sm">Spark 是快速的分散式運算，Executor 是各個分散的運算單元</p>
      </div>
      <div class="h-0.5 w-full my-5 bg-grey-200"></div>

      <div class="flex items-center w-full">
        <div class="w-1/2">
          <p class="font-medium text-gray-700	text-sm mb-0.5">節點數量</p>
          <p class="font-normal text-gray-500 text-sm">節點數量決定了分散運算的能力</p>
        </div>
        <NumberInput
          :config="executorsConfig"
          :defVal="tumblebug.viewData.sparkExecutors"
          :isDisabled="executorsDisabled"
          @changed="tumblebug.setSparkExecutors"
          @isError="tumblebug.setSparkExecutorsError"
        />
      </div>
      <div class="h-0.5 w-full my-5 bg-grey-200"></div>

      <div class="flex items-center w-full">
        <div class="w-1/2">
          <p class="font-medium text-gray-700	text-sm mb-0.5">單一節點 CPU 核心數量</p>
          <p class="font-normal text-gray-500	text-sm">記憶體(RAM) 決定了快速運算的幅度</p>
        </div>
        <NumberInput
          :config="cpuCoreExecutorConfig"
          :defVal="tumblebug.viewData.sparkCpuCoreExecutor"
          :isDisabled="cpuCoreExecutorDisabled"
          @changed="tumblebug.setSparkCpuCoreExecutor"
          @isError="tumblebug.setSparkCpuCoreExecutorError"
        />
      </div>
      <div class="h-0.5 w-full my-5 bg-grey-200"></div>

      <div class="flex items-center w-full">
        <div class="w-1/2">
          <p class="font-medium text-gray-700	text-sm mb-0.5">單一節點 記憶體 數量</p>
          <p class="font-normal text-gray-500	text-sm">記憶體(RAM) 決定了能承受的資料量</p>
        </div>
        <TextInput
          :config="ramExecutorConfig"
          :isDisabled="ramExecutorDisabled"
          :defVal="tumblebug.viewData.sparkRamExecutor"
          :isError="tumblebug.errors.sparkRamExecutor.isError"
          :errorMessage="tumblebug.errors.sparkRamExecutor.errorRes"
          @changed="tumblebug.setSparkRamExecutor"
        />
      </div>
      <div class="h-0.5 w-full mt-5 bg-grey-200"></div>
    </div>
  </div>

</template>

<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import { TextInput, NumberInput, Switcher } from '../../../../../common/frontend/src/components'
import { useTumblebugStore } from '../../store'
import getValidator from '../../../../../common/frontend/src/validator'

const tumblebug = useTumblebugStore()

// const dynamicalAllocation = computed(() => tumblebug.viewData.sparkDynamicalAllocation)
// const cpuCoreNum = computed(() => tumblebug.viewData.sparkCpuCoreNum)
// const ramDriver = computed(() => tumblebug.viewData.sparkRamDriver)
// const executors = computed(() => tumblebug.viewData.sparkExecutors)
// const cpuCoreExecutor = computed(() => tumblebug.viewData.sparkCpuCoreExecutor)
// const ramExecutor = computed(() => tumblebug.viewData.sparkRamExecutor)

const dynamicalAllocationConfig = reactive({
  errorText: "Switcher error"
})
const dynamicalAllocationDisabled = ref<boolean>(false)

const cpuCoreNumConfig = reactive({
  min: 1,
  max: 255,
  step: 1,
  isRequired: false
})
const executorsConfig = reactive({
  min: 1,
  max: 255,
  step: 1,
  isRequired: false
})
const cpuCoreExecutorConfig = reactive({
  min: 1,
  max: 64,
  step: 1,
  isRequired: false
})

const cpuCoreNumDisabled = ref<boolean>(false)
const executorsDisabled = ref<boolean>(false)
const cpuCoreExecutorDisabled = ref<boolean>(false)

const ramDriverConfig = reactive({
  errorText: "例如2GB, 0.5GB",
  placeholder: "2GB, 0.5GB",
  isRequired: false,
  // validator: (val: string) => {
  //   return getValidator("SparkRamDriver").validate(val)
  // }
})

const ramExecutorConfig = reactive({
  errorText: "例如2GB, 0.5GB",
  placeholder: "2GB, 0.5GB",
  isRequired: false,
  validator: (val: string) => {
    return getValidator("SparkRamExecutor").validate(val)
  }
})

const ramDriverDisabled = ref<boolean>(false)
const ramExecutorDisabled = ref<boolean>(false)

</script>
