<template>
<div class="py-4 px-7">
  <div class="mb-8">
    <p class="text-5xl mb-5">編輯資料平台相關服務</p>
    <p class="font-medium text-sm text-gray-500">所有服務設定均有預設值，您可以依據環境自訂，也可以直接下載設定包</p>
  </div>

  <div class="flex">
    <div class="border border-gray-500 pt-6 px-7 max-w-[37rem] mr-20">
      <p class="text-4xl mb-14">Hadoop</p>
      <div>
        <p class="text-2xl mb-5">常用設定</p>
        <div class="flex justify-between">
          <div class="flex flex-col">
            <div>
              <p class="text-sm font-medium text-gray-700 mb-1">Data Node 數量</p>
              <TextInput
                class="rounded-3xl w-full !max-w-full"
                :isEnabled="true"
                :defVal="beaver.clusterConfigOb.HADOOP.hdfs.datanode.replicas"
                @changed="beaver.setClusterConfigHadoopHdfsDataNode"
              />
            </div>
          </div>
          <div class="flex flex-col mx-8">
            <div class="mb-5">
              <p class="text-sm font-medium text-gray-700 mb-1">Spark Driver 記憶體</p>
              <TextInput class="rounded-3xl w-full !max-w-full" />
            </div>
            <div>
              <p class="text-sm font-medium text-gray-700 mb-1">Spark Executor 記憶體</p>
              <TextInput class="rounded-3xl w-full !max-w-full" />
            </div>
          </div>
          <div class="flex flex-col">
            <div class="mb-5">
              <p class="text-sm font-medium text-gray-700 mb-1">Yarn Node Manager CPU cores</p>
              <TextInput
                class="rounded-3xl w-full !max-w-full"
                :isEnabled="true"
                :defVal="beaver.servicesHadoopYarnSiteKeys['yarn.nodemanager.resource.cpu-vcores']"
                @changed="beaver.setServicesHadoopNodemanagerResourceCpuVcores"
              />
            </div>
            <div>
              <p class="text-sm font-medium text-gray-700 mb-1">Yarn Node Manager Memories</p>
              <TextInput
                class="rounded-3xl w-full !max-w-full"
                :isEnabled="true"
                :defVal="beaver.servicesHadoopYarnSiteKeys['yarn.nodemanager.resource.memory-mb']"
                @changed="beaver.setServicesHadoopNodemanagerResourceMemoryMb"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="w-full bg-gray-400 h-[2px] mt-12 mb-7"></div>

      <div class="w-full mb-16">
        <p class="text-2xl mb-4">更多模組設定</p>
        <div class="ml-7">
          <div class="flex w-4/5 justify-between mb-4">
            <p class="text-2xl">Spark</p>
            <button class="text-xs font-medium bg-yellow-600 shadow-sm rounded px-14 py-2 text-white">編輯</button>
          </div>
          <div class="flex w-4/5 justify-between mb-4">
            <p class="text-2xl">Hive</p>
            <button class="text-xs font-medium bg-yellow-600 shadow-sm rounded px-14 py-2 text-white">編輯</button>
          </div>
          <div class="flex w-4/5 justify-between mb-4">
            <p class="text-2xl">Yarn</p>
            <button class="text-xs font-medium bg-yellow-600 shadow-sm rounded px-14 py-2 text-white">編輯</button>
          </div>
          <div class="flex w-4/5 justify-between">
            <p class="text-2xl">HDFS</p>
            <button class="text-xs font-medium bg-yellow-600 shadow-sm rounded px-14 py-2 text-white">編輯</button>
          </div>
        </div>
      </div>
    </div>

    <div>
      <div class="flex flex-col h-full">
        <ServiceSettingModule
          class="mb-5"
          :moduleName="'Prometheus'"
          :isEnabled="beaver.clusterConfigOb.PROMETHEUS.enable"
          @changed="beaver.setClusterPrometheusEnable"
        >
          <template #moduleContent>
            <div class="flex justify-between w-[86%] my-10">
              <p class="text-sm font-medium text-gray-700">scrape_interval<br />定義湊集目標的頻率</p>
              <TextInput
                class="w-[50%]"
                :isEnabled="beaver.clusterConfigOb.PROMETHEUS.enable"
                :defVal="beaver.servicesPrometheusOb.global.scrape_interval"
                @changed="beaver.setServicesPrometheusGlobalScrapeInterval"
              />
            </div>
          </template>
        </ServiceSettingModule>
        <ServiceSettingModule
          :moduleName="'Grafana'"
          :isEnabled="beaver.clusterConfigOb.GRAFANA.enable"
          @changed="beaver.setClusterGrafanaEnable"
        >
          <template #moduleContent>
            <div class="flex justify-between w-[86%] my-10">
              <p class="text-sm font-medium text-gray-700">Type<br />資料來源種類</p>
              <TextInput
                class="w-[50%]"
                :isEnabled="beaver.clusterConfigOb.GRAFANA.enable"
                :defVal="beaver.servicesGrafanaOb.datasources[0].type"
                @changed="beaver.setServicesGrafanaDatasourdcesType"
              />
            </div>
          </template>
        </ServiceSettingModule>
      </div>
    </div>
  </div>
</div>

</template>

<script lang="ts" setup>
import { TextInput } from '../../../../../common/frontend/src/components'
import ServiceSettingModule from '../ServiceSettingModule.vue'
import { useBeaverStore } from '../../store'

const beaver = useBeaverStore()
beaver.updateXmlFileValue(beaver.servicesHadoopYarnSiteOb, "yarn.nodemanager.resource.cpu-vcores")
beaver.updateXmlFileValue(beaver.servicesHadoopYarnSiteOb, "yarn.nodemanager.resource.memory-mb")

</script>