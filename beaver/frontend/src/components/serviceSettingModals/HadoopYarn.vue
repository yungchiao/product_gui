<template>
<div>
  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Node Manager Cpu Cores</p>
      <p class="text-left text-sm text-gray-500">
        Node Manager用於管理資源，例<br />
        如記憶體和CPU，以及執行<br />
        Hadoop中的MapReduce或YARN<br />
        應用程式容器。
      </p>
    </div>
    <TextInput
      class="w-1/2 text-left"
      :defVal="servicesHadoopYarnSite.keys['yarn.nodemanager.resource.cpu-vcores']"
      :isError="servicesHadoopYarnSite.errors.cpuVcores.isError"
      :errorMessage="servicesHadoopYarnSite.errors.cpuVcores.errorRes"
      @changed="updateServicesHadoopYarnSiteNodemanagerResourceCpuVcores"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Node Manager Memories(MB)</p>
      <p class="text-left text-sm text-gray-500">
        設定指定每個YARN節點管理器<br />
        （Node Manager）可以使用的記<br />
        憶體量。
      </p>
    </div>
    <TextInput
      class="w-1/2 text-left"
      :defVal="servicesHadoopYarnSite.keys['yarn.nodemanager.resource.memory-mb']"
      :isError="servicesHadoopYarnSite.errors.memoryMb.isError"
      :errorMessage="servicesHadoopYarnSite.errors.memoryMb.errorRes"
      @changed="updateServicesHadoopYarnSiteNodemanagerResourceMemoryMb"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Max Allocation Memory(MB)</p>
      <p class="text-left text-sm text-gray-500">
        YARN的最大分配記憶體是一個設<br />
        定參數，用於設置單個應用程式可<br />
        使用的最大記憶體量
      </p>
    </div>
    <TextInput
      class="w-1/2"
      :defVal="servicesHadoopYarnSite.keys['yarn.scheduler.maximum-allocation-mb']"
      @changed="updateServicesHadoopYarnSiteShedulerMaximumAllocationMb"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Min Allocation Memory(MB)</p>
      <p class="text-left text-sm text-gray-500">
        指定YARN集群中每個容器<br />
        （Container）可以要求的最小記<br />
        憶體量。
      </p>
    </div>
    <TextInput
      class="w-1/2"
      :defVal="servicesHadoopYarnSite.keys['yarn.scheduler.minimum-allocation-mb']"
      @changed="updateServicesHadoopYarnSiteShedulerMinimumAllocationMb"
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
const { servicesHadoopYarnSite } = storeToRefs(mainStore)
const {
  updateServicesHadoopYarnSiteNodemanagerResourceCpuVcores,
  updateServicesHadoopYarnSiteNodemanagerResourceMemoryMb,
  updateServicesHadoopYarnSiteShedulerMaximumAllocationMb,
  updateServicesHadoopYarnSiteShedulerMinimumAllocationMb
} = mainStore

updateServicesHadoopYarnSiteNodemanagerResourceCpuVcores(
  servicesHadoopYarnSite.value.keys['yarn.nodemanager.resource.cpu-vcores']
)
updateServicesHadoopYarnSiteNodemanagerResourceMemoryMb(
  servicesHadoopYarnSite.value.keys['yarn.nodemanager.resource.memory-mb']
)

</script>
