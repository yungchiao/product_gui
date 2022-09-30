<template>
  <div class="flex flex-col">
    <div class="mb-6">
      <p class="font-medium leading-6 text-gray-900 text-xl mb-1">運行環境</p>
      <p class="font-normal text-gray-500	text-sm">Tumblebug 可以帶入 Spark 的相關設定，您可以選擇動態配置讓系統自動決定，或手動設定需要的運算資源<br/>請注意：您必須確認環境有支援 Spark 否則 Tumblebug 無法運行 </p>
    </div>
    <div class="mb-16">
      <p class="font-medium leading-6 text-gray-700 text-lg mb-1">動態配置運算資源</p>
      <p class="font-normal text-gray-500 text-sm mb-1">為了確保 Spark 環境資源的良好分配，建議開啟動態資源分配</p>
      <Switcher
        :errorMessage="dynamicalAllocationErrorMessage"
        :defVal="tumblebug.viewData.sparkDynamicalAllocation"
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
        <div class="w-1/2 mr-6">
          <p class="font-medium text-gray-700	text-sm mb-0.5">CPU 核心數量</p>
          <p class="font-normal	text-gray-500 text-sm">CPU 決定了整體的運算速度</p>
        </div>
        <NumberInput
          :min="cpuCoreNumMin"
          :max="cpuCoreNumMax"
          :step="cpuCoreNumStep"
          :defVal="tumblebug.viewData.sparkCpuCoreNum"
          :isEnabled="isCpuCoreNumEnabled"
          :isError="tumblebug.errors.sparkCpuCoreNum.isError"
          :errorMessage="tumblebug.errors.sparkCpuCoreNum.errorRes"
          @changed="tumblebug.setSparkCpuCoreNum"
        />
      </div>
      <div class="h-0.5 w-full my-5 bg-grey-200"></div>

      <div class="flex items-center w-full">
        <div class="w-1/2 mr-6">
          <p class="font-medium text-gray-700	text-sm mb-0.5">記憶體大小</p>
          <p class="font-normal text-gray-500	text-sm">記憶體 (RAM) 決定了能承受的資料運算程度</p>
        </div>
        <TextInput
          :placeholder="ramDriverPlaceholder"
          :isEnabled="isRamDriverEnabled"
          :defVal="tumblebug.viewData.sparkRamDriver"
          :isError="tumblebug.errors.sparkRamDriver.isError"
          :errorMessage="tumblebug.errors.sparkRamDriver.errorRes"
          @changed="tumblebug.setSparkRamDriver"
        />
      </div>
      <div class="h-0.5 w-full my-5 bg-grey-200"></div>

      <div class="flex items-center w-full">
        <div class="w-1/2 mr-6">
          <p class="font-medium text-gray-700	text-sm mb-0.5">Master URL</p>
          <p class="font-normal text-gray-500	text-sm">Master 伺服器的位址，例如: local, yarn 等</p>
        </div>
        <TextInput
          :placeholder="masterUrlPlaceholder"
          :isEnabled="isMasterUrlEnabled"
          :defVal="tumblebug.viewData.sparkMasterUrl"
          :isError="tumblebug.errors.sparkMasterUrl.isError"
          :errorMessage="tumblebug.errors.sparkMasterUrl.errorRes"
          @changed="tumblebug.setSparkMasterUrl"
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
        <div class="w-1/2 mr-6">
          <p class="font-medium text-gray-700	text-sm mb-0.5">節點數量</p>
          <p class="font-normal text-gray-500 text-sm">節點數量決定了分散運算的能力</p>
        </div>
        <NumberInput
          :min="executorsMin"
          :max="executorsMax"
          :step="executorsStep"
          :defVal="tumblebug.viewData.sparkExecutors"
          :isEnabled="isExecutorsEnabled"
          :isError="tumblebug.errors.sparkExecutors.isError"
          :errorMessage="tumblebug.errors.sparkExecutors.errorRes"
          @changed="tumblebug.setSparkExecutors"
        />
      </div>
      <div class="h-0.5 w-full my-5 bg-grey-200"></div>

      <div class="flex items-center w-full">
        <div class="w-1/2 mr-6">
          <p class="font-medium text-gray-700	text-sm mb-0.5">單一節點 CPU 核心數量</p>
          <p class="font-normal text-gray-500	text-sm">CPU 決定了快速運算的幅度</p>
        </div>
        <NumberInput
          :min="cpuCoreExecutorMin"
          :max="cpuCoreExecutorMax"
          :step="cpuCoreExecutorStep"
          :defVal="tumblebug.viewData.sparkCpuCoreExecutor"
          :isEnabled="isCpuCoreExecutorEnabled"
          :isError="tumblebug.errors.sparkCpuCoreExecutor.isError"
          :errorMessage="tumblebug.errors.sparkCpuCoreExecutor.errorRes"
          @changed="tumblebug.setSparkCpuCoreExecutor"
        />
      </div>
      <div class="h-0.5 w-full my-5 bg-grey-200"></div>

      <div class="flex items-center w-full">
        <div class="w-1/2 mr-6">
          <p class="font-medium text-gray-700	text-sm mb-0.5">單一節點 記憶體大小</p>
          <p class="font-normal text-gray-500	text-sm">記憶體 (RAM) 決定了能承受的資料運算程度</p>
        </div>
        <TextInput
          :placeholder="ramExecutorPlaceholder"
          :isEnabled="isRamExecutorEnabled"
          :defVal="tumblebug.viewData.sparkRamExecutor"
          :isError="tumblebug.errors.sparkRamExecutor.isError"
          :errorMessage="tumblebug.errors.sparkRamExecutor.errorRes"
          @changed="tumblebug.setSparkRamExecutor"
        />
      </div>
      <div class="h-0.5 w-full mt-5 pt-8 text-sm text-red-700">請注意：實際上可獲得的資源取決於您的叢集環境</div>
    </div>
  </div>

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { TextInput, NumberInput, Switcher } from '../../../../../common/frontend/src/components'
import { useTumblebugStore } from '../../store'

const tumblebug = useTumblebugStore()

const dynamicalAllocationErrorMessage = ref<string>("Switcher error")
const dynamicalAllocationIsEnabled = ref<boolean>(true)

const cpuCoreNumMin = ref<number>(1)
const cpuCoreNumMax = ref<number>(255)
const cpuCoreNumStep = ref<number>(1)

const executorsMin = ref<number>(1)
const executorsMax = ref<number>(255)
const executorsStep = ref<number>(1)

const cpuCoreExecutorMin = ref<number>(1)
const cpuCoreExecutorMax = ref<number>(64)
const cpuCoreExecutorStep = ref<number>(1)

const isCpuCoreNumEnabled = ref<boolean>(true)
const isExecutorsEnabled = ref<boolean>(true)
const isCpuCoreExecutorEnabled = ref<boolean>(true)

const ramDriverPlaceholder = ref<string>("2g, 0.5g")
const ramExecutorPlaceholder = ref<string>("2g, 0.5g")
const masterUrlPlaceholder = ref<string>("local, yarn")

const isRamDriverEnabled = ref<boolean>(true)
const isRamExecutorEnabled = ref<boolean>(true)
const isMasterUrlEnabled = ref<boolean>(true)

</script>
