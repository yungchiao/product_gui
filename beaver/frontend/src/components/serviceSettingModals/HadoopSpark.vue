<template>
<div>
  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Driver Memory</p>
      <p class="text-left text-sm text-gray-500">
        初始化SparkContext 時， 程式使<br />
        用的記憶體量，使用JVM相同的格<br />
        式作為記憶體字串，帶有大小單位<br />
        後綴（“k”，“m”，“g”或“t”）（例如<br />
        512m，2g）
      </p>
    </div>
    <TextInput
      class="w-1/2 text-left"
      :defVal="servicesHadoopSparkSparkDefaults.ob['spark.driver.memory']"
      :isError="servicesHadoopSparkSparkDefaults.errors.driverMemory.isError"
      :errorMessage="servicesHadoopSparkSparkDefaults.errors.driverMemory.errorRes"
      @changed="updateServicesSparkSparkDefaultDriverMemory"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Executor Cores</p>
      <p class="text-left text-sm text-gray-500">分配給每個執行程序的CPU核心數量</p>
    </div>
    <TextInput
      class="w-1/2 text-left"
      :defVal="servicesHadoopSparkSparkDefaults.ob['spark.executor.cores']"
      :isError="servicesHadoopSparkSparkDefaults.errors.executorCores.isError"
      :errorMessage="servicesHadoopSparkSparkDefaults.errors.executorCores.errorRes"
      @changed="updateServicesSparkSparkDefaultsExecutorCores"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Executor Memory</p>
      <p class="text-left text-sm text-gray-500">
        每個 Executor 程序要使用的記憶<br />
        體量，使用 JVM 相同的格式作為<br />
        記憶體字符串，帶有大小單位後綴<br />
        （“k”，“m”，“g”或“t”）（例如<br />
        512m，2g）
      </p>
    </div>
    <TextInput
      class="w-1/2 text-left"
      :defVal="servicesHadoopSparkSparkDefaults.ob['spark.executor.memory']"
      :isError="servicesHadoopSparkSparkDefaults.errors.executorMemory.isError"
      :errorMessage="servicesHadoopSparkSparkDefaults.errors.executorMemory.errorRes"
      @changed="updateServicesSparkSparkDefaultsExecutorMemory"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Spark Master</p>
      <p class="text-left text-sm text-gray-500">
        需要執行任務時，它會協商<br />
        資源或容器，並與Worker節點進行<br />
        協調以分配資源或容器。
      </p>
    </div>
    <TextInput
      class="w-1/2 text-left"
      :defVal="servicesHadoopSparkSparkDefaults.ob['spark.master']"
      :isError="servicesHadoopSparkSparkDefaults.errors.sparkMaster.isError"
      :errorMessage="servicesHadoopSparkSparkDefaults.errors.sparkMaster.errorRes"
      @changed="updateServicesSparkSparkDefaultsSparkMaster"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Event Log</p>
      <p class="text-left text-sm text-gray-500">
        事件日誌（Event Log）用於記錄<br />
        與Spark應用程序相關的所有事件<br />
        和度量。
      </p>
    </div>
    <Switcher
      :defVal="servicesHadoopSparkSparkDefaults.ob['spark.eventLog.enabled'] === 'false' ? false : true"
      :enabledColor="'bg-yellow-600'"
      @changed="updateServicesSparkSparkDefaultsEventLog"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>
  <p class="text-left text-sm text-gray-500 font-normal">找不到您的要的設定嗎？可以用「進階設定」編輯更細節的設定</p>
</div>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { TextInput, Switcher } from '../../../../../common/frontend/src/components'
import { useBeaverStore } from '../../store'

const mainStore = useBeaverStore()
const { servicesHadoopSparkSparkDefaults } = storeToRefs(mainStore)
const {
  updateServicesSparkSparkDefaultDriverMemory,
  updateServicesSparkSparkDefaultsExecutorCores,
  updateServicesSparkSparkDefaultsExecutorMemory,
  updateServicesSparkSparkDefaultsSparkMaster,
  updateServicesSparkSparkDefaultsEventLog
} = mainStore

updateServicesSparkSparkDefaultDriverMemory(
  servicesHadoopSparkSparkDefaults.value.ob['spark.driver.memory']
)
updateServicesSparkSparkDefaultsExecutorCores(
  servicesHadoopSparkSparkDefaults.value.ob['spark.executor.cores']
)
updateServicesSparkSparkDefaultsExecutorMemory(
  servicesHadoopSparkSparkDefaults.value.ob['spark.executor.memory']
)

</script>
