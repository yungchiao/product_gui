<template>
<div>
  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">DFS Replication</p>
      <p class="text-left text-sm text-gray-500">
        分佈式檔案系統（DFS）是一個邏<br />
        輯組織，可將多個伺服器上現有的<br />
        文件共享透明地分組成結構化的層<br />
        次結構。此層次結構可使用DFS伺<br />
        服器上的實體共享存取。
      </p>
    </div>
    <TextInput
      class="w-1/2 text-left"
      :defVal="servicesHadoopHdfsSite.keys['dfs.replication']"
      :isError="servicesHadoopHdfsSite.errors.dfsReplication.isError"
      :errorMessage="servicesHadoopHdfsSite.errors.dfsReplication.errorRes"
      @changed="updateServicesHadoopHdfsSiteDfsReplication"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-left text-black font-medium">Yarn App MapReduce Am<br /> Resource (MB)</p>
      <p class="text-left text-sm text-gray-500">
        設置應用程序管理器容器所請求的<br />
        記憶體大小，以 MB 為單位的數<br />
        值。
      </p>
    </div>
    <TextInput
      class="w-1/2 text-left"
      :defVal="servicesHadoopMapredSite.keys['yarn.app.mapreduce.am.resource.mb']"
      :isError="servicesHadoopMapredSite.errors.mapreduceAmResourceMb.isError"
      :errorMessage="servicesHadoopMapredSite.errors.mapreduceAmResourceMb.errorRes"
      @changed="updateServicesHadoopMapredSiteYarnAppMapreduceAmResourceMb"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">MapReduce Map Memory (MB)</p>
      <p class="text-left text-sm text-gray-500">
        設置所有 Map 任務容器所請求的<br />
        記憶體大小，以 MB 為單位的數<br />
        值。
      </p>
    </div>
    <TextInput
      class="w-1/2 text-left"
      :defVal="servicesHadoopMapredSite.keys['mapreduce.map.memory.mb']"
      :isError="servicesHadoopMapredSite.errors.mapreduceMapMemoryMb.isError"
      :errorMessage="servicesHadoopMapredSite.errors.mapreduceMapMemoryMb.errorRes"
      @changed="updateServicesHadoopMapredSiteMapreduceMapMemoryMb"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>
  <p class="text-left text-sm text-gray-500 font-normal">找不到您的要的設定嗎？可以用「進階設定」編輯更細節的設定</p>
</div>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { TextInput } from '../../../../../common/frontend/src/components'
import { useBeaverStore } from '../../store'

const mainStore = useBeaverStore()
const {
  servicesHadoopHdfsSite,
  servicesHadoopMapredSite
} = storeToRefs(mainStore)
const {
  updateServicesHadoopHdfsSiteDfsReplication,
  updateServicesHadoopMapredSiteYarnAppMapreduceAmResourceMb,
  updateServicesHadoopMapredSiteMapreduceMapMemoryMb
} = mainStore

updateServicesHadoopHdfsSiteDfsReplication(
  servicesHadoopHdfsSite.value.keys['dfs.replication']
)
updateServicesHadoopMapredSiteYarnAppMapreduceAmResourceMb(
  servicesHadoopMapredSite.value.keys['yarn.app.mapreduce.am.resource.mb']
)
updateServicesHadoopMapredSiteMapreduceMapMemoryMb(
  servicesHadoopMapredSite.value.keys['mapreduce.map.memory.mb']
)

</script>
