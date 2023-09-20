<template>
<div>
  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Connection Username</p>
      <p class="text-left text-sm text-gray-500">
        在 Hadoop 叢集上運行映射時，數<br />
        據叢集服務模擬的用戶名取決於您<br />
        本地環境的數據訪問連接字串中指<br />
        定的 JDBC 連接字串。
      </p>
    </div>
    <TextInput
      class="w-1/2 text-left"
      :defVal="mainStore.servicesHiveHiveSite.keys['javax.jdo.option.ConnectionUserName']"
      :isError="mainStore.servicesHiveHiveSite.errors.userName.isError"
      :errorMessage="mainStore.servicesHiveHiveSite.errors.userName.errorRes"
      @changed="mainStore.updateServicesHiveHiveSiteJavaxJdoOptoinConnectionUserName"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Connection Password</p>
      <p class="text-left text-sm text-gray-500">使用者密碼</p>
    </div>
    <TextInput
      class="w-1/2 text-left"
      :defVal="mainStore.servicesHiveHiveSite.keys['javax.jdo.option.ConnectionPassword']"
      :isError="mainStore.servicesHiveHiveSite.errors.password.isError"
      :errorMessage="mainStore.servicesHiveHiveSite.errors.password.errorRes"
      @changed="mainStore.updateServicesHiveHiveSiteJavaxJdoOptoinConnectionPassword"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Execution Engine</p>
      <p class="text-left text-sm text-gray-500">
        Hive Execution Engine是Apache<br /> 
        Hive的一個核心元件，用於執行<br />
        Hive查詢。它負責解析HiveQL查<br />
        詢，將其轉換為MapReduce任務<br />
        或Tez DAG，並在Hadoop集群上<br />
        執行這些任務。
      </p>
    </div>
    <Dropdown
      class="w-1/2 text-left"
      :list="mainStore.executionEngineList"
      :selectedIndex="mainStore.executionEngineListActiveIndex"
      @changed="mainStore.updateServicesHiveHiveSiteExecutionEngine"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>
  <p class="text-left text-sm text-gray-500 font-normal">找不到您的要的設定嗎？可以用「進階設定」編輯更細節的設定</p>
</div>
</template>

<script lang="ts" setup>
import { TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useBeaverStore } from '../../store'

const mainStore = useBeaverStore()

</script>
