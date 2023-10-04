<template>
<ServiceSettingModal
  :isOpen="mainStore.isOpenServiceSettingModal"
  :name="mainStore.serviceSettingModalName"
  :des="mainStore.serviceSettingModalDes"
  :componentType="mainStore.serviceSettingModalComponent"
  :hasError="mainStore.getCurModalHasError"
  @cancel="mainStore.isOpenServiceSettingModal = false"
  @save="mainStore.saveServiceSettingModalChange"
  @advance="mainStore.jumpToTargetPos"
/>

<div class="py-4 px-7">
  <div class="mb-8">
    <p class="text-4xl mb-5">編輯資料平台相關服務</p>
    <p class="font-medium text-sm text-gray-500">所有服務設定均有預設值，您可以依據環境自訂，也可以直接下載設定包</p>
  </div>

  <div class="flex">
    <div class="border border-gray-500 pt-6 px-7 max-w-[38rem] mr-20">
      <p class="text-3xl mb-2">常用設定</p>
      <div>
        <div class="flex flex-col mb-12">
          <div class="mb-2">
            <p class="text-sm font-medium text-gray-700 mb-1">Data Node 數量</p>
            <TextInput
              class="!max-w-[25%] !min-w-[25%]"
              :defVal="mainStore.clusterConfig.ob.HADOOP.hdfs.datanode.replicas"
              :isError="mainStore.clusterConfig.errors.datanode.isError"
              :errorMessage="mainStore.clusterConfig.errors.datanode.errorRes"
              @changed="mainStore.setClusterConfigHadoopHdfsDataNode"
            />
          </div>
          <p class="text-sm text-gray-500 whitespace-nowrap font-medium">*預計啟動和 Data Node 數量相同的 Node Manager, 如需調整, 請至進階設定</p>
        </div>
        <div class="flex items-center">
          <Switcher
            class="mr-3"
            :defVal="mainStore.clusterConfig.ob.HADOOP.yarn.enable"
            :enabledColor="'bg-yellow-600'"
            @changed="mainStore.setClusterYarnEnable"
          />
          <p class="text-sm text-gray-900 font-medium">安裝 Yarn 運行 Spark<br />(如果不選，則以 K8S 運行, 不會有 Yarn Cluster 可以使用)</p>
        </div>
      </div>

      <div class="w-full bg-gray-400 h-[2px] my-8"></div>

      <div class="w-full mb-16">
        <p class="text-xl mb-4">預設服務設定</p>
        <div class="ml-7">
          <div class="flex w-4/5 justify-between mb-4">
            <p class="text-2xl">Spark</p>
            <button
              class="text-xs font-medium bg-yellow-600 shadow-sm rounded px-14 py-2 text-white"
              @click="mainStore.openServiceSettingModal(
                'Hadoop/Spark',
                '這裡列出 Spark 的常見設定',
                mainStore.getSettingModalComponent('HadoopSpark')
              )"
            >編輯</button>
          </div>
          <div class="flex w-4/5 justify-between mb-4">
            <p class="text-2xl">Hive</p>
            <button
              class="text-xs font-medium bg-yellow-600 shadow-sm rounded px-14 py-2 text-white"
              @click="mainStore.openServiceSettingModal(
                'Hadoop/Hive',
                'Hive-site.xml 的常見設定',
                mainStore.getSettingModalComponent('HadoopHive')
              )"
            >編輯</button>
          </div>
          <div class="flex w-4/5 justify-between">
            <p class="text-2xl">HDFS</p>
            <button
              class="text-xs font-medium bg-yellow-600 shadow-sm rounded px-14 py-2 text-white"
              @click="mainStore.openServiceSettingModal(
                'Hadoop/HDFS',
                '這裡列出 hdfs-site.xml & mapred-site 的常見設定',
                mainStore.getSettingModalComponent('HadoopHdfs')
              )"
            >編輯</button>
          </div>
        </div>
      </div>
    </div>

    <div>
      <div class="flex mb-14">
        <ServiceSettingModule
          class="mr-12"
          :moduleName="'Yarn'"
          :isEnabled="mainStore.clusterConfig.ob.HADOOP.yarn.enable"
          @changed="mainStore.setClusterYarnEnable"
          @openAdvanceModal="mainStore.openServiceSettingModal(
            'Hadoop/Yarn',
            '這裡列出 yarn-site.xml 的常見設定',
            mainStore.getSettingModalComponent('HadoopYarn')
          )"
        >
          <template #moduleContent>
            <div class="flex flex-col justify-between w-[86%] my-10">
              <p class="text-sm font-medium text-gray-700 mb-1">Yarn Node Manager CPU 核心數</p>
              <TextInput
                class="rounded-3xl w-full !max-w-[72%]"
                :isEnabled="mainStore.clusterConfig.ob.HADOOP.yarn.enable"
                :defVal="mainStore.servicesHadoopYarnSite.keys['yarn.nodemanager.resource.cpu-vcores']"
                :isError="mainStore.servicesHadoopYarnSite.errors.cpuVcores.isError"
                :errorMessage="mainStore.servicesHadoopYarnSite.errors.cpuVcores.errorRes"
                @changed="mainStore.setServicesHadoopYarnSiteNodemanagerResourceCpuVcores"
              />
            </div>
            <div class="flex flex-col justify-between w-[86%] my-10">
              <p class="text-sm font-medium text-gray-700 mb-1">Yarn Node Manager 記憶體 (MB)</p>
              <TextInput
                class="rounded-3xl w-full !max-w-[72%]"
                :isEnabled="mainStore.clusterConfig.ob.HADOOP.yarn.enable"
                :defVal="mainStore.servicesHadoopYarnSite.keys['yarn.nodemanager.resource.memory-mb']"
                :isError="mainStore.servicesHadoopYarnSite.errors.memoryMb.isError"
                :errorMessage="mainStore.servicesHadoopYarnSite.errors.memoryMb.errorRes"
                @changed="mainStore.setServicesHadoopYarnSiteNodemanagerResourceMemoryMb"
              />
            </div>
          </template>
        </ServiceSettingModule>
        <ServiceSettingModule
          class="mb-5"
          :moduleName="'Prometheus'"
          :isEnabled="mainStore.clusterConfig.ob.PROMETHEUS.enable"
          @changed="mainStore.setClusterPrometheusEnable"
          @openAdvanceModal="mainStore.openServiceSettingModal(
            'Prometheus',
            'Prometheus  運行時的常見設定',
            mainStore.getSettingModalComponent('Prometheus')
          )"
        >
          <template #moduleContent>
            <div class="flex justify-between w-[86%] my-10">
              <p class="text-sm">
                <span class="text-gray-700 font-medium">Scrape Interval</span>
                <br />
                <span class="text-gray-500">定義湊集目標的頻率</span>
              </p>
              <TextInput
                class="w-1/2"
                :isEnabled="mainStore.clusterConfig.ob.PROMETHEUS.enable"
                :defVal="mainStore.servicesPrometheus.ob.global.scrape_interval"
                :isError="mainStore.servicesPrometheus.errors.scrapeInterval.isError"
                :errorMessage="mainStore.servicesPrometheus.errors.scrapeInterval.errorRes"
                @changed="mainStore.setServicesPrometheusGlobalScrapeInterval"
              />
            </div>
          </template>
        </ServiceSettingModule>
      </div>

      <div class="flex">
        <ServiceSettingModule
          class="mr-12"
          :moduleName="'Kafka'"
          :isEnabled="true"
          @changed="mainStore.setClusterKafkaEnable"
          @openAdvanceModal="mainStore.openServiceSettingModal(
            'Kafka',
            'Kafka 的相關設定',
            mainStore.getSettingModalComponent('Kafka')
          )"
        >
          <template #moduleContent>
            <div class="flex justify-between w-[86%] my-10">
              <p class="text-sm">
                <span class="text-gray-700 font-medium">Broker Nodes</span>
                <br />
                <span class="text-gray-500">設定 broker 數量</span>
              </p>
              <TextInput
                class="w-1/2"
                :isEnabled="mainStore.clusterConfig.ob.GRAFANA.enable"
                :defVal="mainStore.servicesGrafana.ob.datasources[0].type"
                :isError="mainStore.servicesGrafana.errors.type.isError"
                :errorMessage="mainStore.servicesGrafana.errors.type.errorRes"
                @changed="mainStore.setServicesGrafanaDatasourcesType"
              />
            </div>
          </template>
        </ServiceSettingModule>
        <ServiceSettingModule
          :moduleName="'Grafana'"
          :isEnabled="mainStore.clusterConfig.ob.GRAFANA.enable"
          @changed="mainStore.setClusterGrafanaEnable"
          @openAdvanceModal="mainStore.jumpToTargetPos('Grafana')"
        >
          <template #moduleContent>
            <div class="flex justify-between w-[86%] my-10">
              <p class="text-sm">
                <span class="text-gray-700 font-medium">Type</span>
                <br />
                <span class="text-gray-500">資料來源種類</span>
              </p>
              <TextInput
                class="w-1/2"
                :isEnabled="mainStore.clusterConfig.ob.GRAFANA.enable"
                :defVal="mainStore.servicesGrafana.ob.datasources[0].type"
                :isError="mainStore.servicesGrafana.errors.type.isError"
                :errorMessage="mainStore.servicesGrafana.errors.type.errorRes"
                @changed="mainStore.setServicesGrafanaDatasourcesType"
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
import { TextInput, Switcher } from '../../../../../common/frontend/src/components'
import ServiceSettingModule from '../ServiceSettingModule.vue'
import ServiceSettingModal from '../ServiceSettingModal.vue'
import { useBeaverStore } from '../../store'

const mainStore = useBeaverStore()

mainStore.initXmlFileValue(
  mainStore.servicesHadoopYarnSite,
  [
    "yarn.nodemanager.resource.cpu-vcores",
    "yarn.nodemanager.resource.memory-mb",
    "yarn.scheduler.maximum-allocation-mb",
    "yarn.scheduler.minimum-allocation-mb"
  ]
)
mainStore.initXmlFileValue(
  mainStore.servicesHadoopMapredSite,
  [
    "yarn.app.mapreduce.am.resource.mb",
    "mapreduce.map.memory.mb"
  ]
)
mainStore.initXmlFileValue(
  mainStore.servicesHiveHiveSite,
  [
    "javax.jdo.option.ConnectionUserName",
    "javax.jdo.option.ConnectionPassword",
    "hive.execution.engine"
  ]
)
mainStore.initXmlFileValue(mainStore.servicesHadoopHdfsSite, ["dfs.replication"])

mainStore.updateGrafanaModalReview()
mainStore.updatePrometheusModalReview()
mainStore.updateHadoopSparkModalReview()
mainStore.updateHadoopHdfsModalReview()
mainStore.updateHadoopYarnModalReview()
mainStore.updateHadoopHiveModalReview()

mainStore.setUploadExecutionEngineListActiveIndex()
mainStore.setUploadMasterListActiveIndex()

</script>
