<template>
<div>
  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-semibold">dfs.replication</p>
      <p class="text-left text-sm text-gray-500 font-medium">
        分佈式檔案系統（DFS）是一個邏<br />
        輯組織，可將多個伺服器上現有的<br />
        文件共享透明地分組成結構化的層<br />
        次結構。此層次結構可使用DFS伺<br />
        服器上的單個共享進行存取。
      </p>
    </div>
    <TextInput
      class="w-1/2"
      :defVal="beaver.servicesHadoopHdfsSite.keys['dfs.replication']"
      @changed="beaver.updateServicesHadoopHdfsSiteDfsReplication"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-semibold">yarn.app.mapreduce.am.resource.mb</p>
      <p class="text-left text-sm text-gray-500 font-medium">
        設置應用程序管理器容器所請求的<br />
        記憶體大小為以 MB 為單位的數<br />
        值。
      </p>
    </div>
    <TextInput
      class="w-1/2"
      :defVal="beaver.servicesHadoopMapredSite.keys['yarn.app.mapreduce.am.resource.mb']"
      @changed="beaver.updateServicesHadoopMapredSiteYarnAppMapreduceAmResourceMb"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-semibold">mapreduce.map.memory.mb</p>
      <p class="text-left text-sm text-gray-500 font-medium">
        設置所有 Map 任務容器所請求的<br />
        記憶體大小為以 MB 為單位的數<br />
        值。
      </p>
    </div>
    <TextInput
      class="w-1/2"
      :defVal="beaver.servicesHadoopMapredSite.keys['mapreduce.map.memory.mb']"
      @changed="beaver.updateServicesHadoopMapredSiteMapreduceMapMemoryMb"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>
  <p class="text-left text-sm text-gray-500 font-normal">找不到您的要的設定嗎？可以用「進階設定」編輯更細節的設定</p>
</div>
</template>

<script lang="ts" setup>
import { TextInput } from '../../../../../common/frontend/src/components'
import { useBeaverStore } from '../../store'

const beaver = useBeaverStore()
beaver.updateXmlFileValue(beaver.servicesHadoopHdfsSite, "dfs.replication")
beaver.updateXmlFileValue(beaver.servicesHadoopMapredSite, "yarn.app.mapreduce.am.resource.mb")
beaver.updateXmlFileValue(beaver.servicesHadoopMapredSite, "mapreduce.map.memory.mb")

</script>
