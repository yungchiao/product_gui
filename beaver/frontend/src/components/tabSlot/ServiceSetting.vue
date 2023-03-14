<template>
<ServiceSettingModal
  :isOpen="beaver.isOpenServiceSettingModal"
  :name="beaver.serviceSettingModalName"
  :des="beaver.serviceSettingModalDes"
  :componentType="beaver.serviceSettingModalComponent"
  @cancel="beaver.isOpenServiceSettingModal = false"
  @save="beaver.saveServiceSettingModalChange"
  @advance="beaver.jumpToTargetPos"
/>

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
                :defVal="beaver.clusterConfig.ob.HADOOP.hdfs.datanode.replicas"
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
                :defVal="beaver.servicesHadoopYarnSite.keys['yarn.nodemanager.resource.cpu-vcores']"
                @changed="beaver.setServicesHadoopYarnSiteNodemanagerResourceCpuVcores"
              />
            </div>
            <div>
              <p class="text-sm font-medium text-gray-700 mb-1">Yarn Node Manager Memories</p>
              <TextInput
                class="rounded-3xl w-full !max-w-full"
                :defVal="beaver.servicesHadoopYarnSite.keys['yarn.nodemanager.resource.memory-mb']"
                @changed="beaver.setServicesHadoopYarnSiteNodemanagerResourceMemoryMb"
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
            <button
              class="text-xs font-medium bg-yellow-600 shadow-sm rounded px-14 py-2 text-white"
              @click="beaver.openServiceSettingModal(
                'Hadoop/Spark',
                '這裡列出 Spark 的常見設定',
                beaver.getSettingModalComponent('HadoopSpark')
              )"
            >編輯</button>
          </div>
          <div class="flex w-4/5 justify-between mb-4">
            <p class="text-2xl">Hive</p>
            <button
              class="text-xs font-medium bg-yellow-600 shadow-sm rounded px-14 py-2 text-white"
              @click="beaver.openServiceSettingModal(
                'Hadoop/Hive',
                'Hive-site.xml 的常見設定',
                beaver.getSettingModalComponent('HadoopHive')
              )"
            >編輯</button>
          </div>
          <div class="flex w-4/5 justify-between mb-4">
            <p class="text-2xl">Yarn</p>
            <button
              class="text-xs font-medium bg-yellow-600 shadow-sm rounded px-14 py-2 text-white"
              @click="beaver.openServiceSettingModal(
                'Hadoop/Yarn',
                '這裡列出 yarn-site.xml 的常見設定',
                beaver.getSettingModalComponent('HadoopYarn')
              )"
            >編輯</button>
          </div>
          <div class="flex w-4/5 justify-between">
            <p class="text-2xl">HDFS</p>
            <button
              class="text-xs font-medium bg-yellow-600 shadow-sm rounded px-14 py-2 text-white"
              @click="beaver.openServiceSettingModal(
                'Hadoop/HDFS',
                '這裡列出 hdfs-site.xml & mapred-site 的常見設定',
                beaver.getSettingModalComponent('HadoopHdfs')
              )"
            >編輯</button>
          </div>
        </div>
      </div>
    </div>

    <div>
      <div class="flex flex-col h-full">
        <ServiceSettingModule
          class="mb-5"
          :moduleName="'Prometheus'"
          :isEnabled="beaver.clusterConfig.ob.PROMETHEUS.enable"
          @changed="beaver.setClusterPrometheusEnable"
          @openAdvanceModal="beaver.openServiceSettingModal(
            'Prometheus',
            'Prometheus  運行時的常見設定',
            beaver.getSettingModalComponent('Prometheus')
          )"
        >
          <template #moduleContent>
            <div class="flex justify-between w-[86%] my-10">
              <p class="text-sm font-medium text-gray-700">scrape_interval<br />定義湊集目標的頻率</p>
              <TextInput
                class="w-1/2"
                :isEnabled="beaver.clusterConfig.ob.PROMETHEUS.enable"
                :defVal="beaver.servicesPrometheus.ob.global.scrape_interval"
                @changed="beaver.setServicesPrometheusGlobalScrapeInterval"
              />
            </div>
          </template>
        </ServiceSettingModule>
        <ServiceSettingModule
          :moduleName="'Grafana'"
          :isEnabled="beaver.clusterConfig.ob.GRAFANA.enable"
          @changed="beaver.setClusterGrafanaEnable"
          @openAdvanceModal="beaver.openServiceSettingModal(
            'Grafana',
            'Grafana  運行時的常見設定',
            beaver.getSettingModalComponent('Grafana')
          )"
        >
          <template #moduleContent>
            <div class="flex justify-between w-[86%] my-10">
              <p class="text-sm font-medium text-gray-700">Type<br />資料來源種類</p>
              <TextInput
                class="w-1/2"
                :isEnabled="beaver.clusterConfig.ob.GRAFANA.enable"
                :defVal="beaver.servicesGrafana.ob.datasources[0].type"
                @changed="beaver.setServicesGrafanaDatasourcesType"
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
import ServiceSettingModal from '../ServiceSettingModal.vue'
import { useBeaverStore } from '../../store'

const beaver = useBeaverStore()
beaver.updateXmlFileValue(beaver.servicesHadoopYarnSite, "yarn.nodemanager.resource.cpu-vcores")
beaver.updateXmlFileValue(beaver.servicesHadoopYarnSite, "yarn.nodemanager.resource.memory-mb")

</script>
