<template>
<ServiceSettingModal
  :isOpen="isOpenServiceSettingModal"
  :name="serviceSettingModalName"
  :des="serviceSettingModalDes"
  :componentType="serviceSettingModalComponent"
  :hasError="getCurModalHasError"
  @cancel="isOpenServiceSettingModal = false"
  @save="saveServiceSettingModalChange"
  @advance="jumpToTargetPos"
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
              :defVal="clusterConfig.ob.HADOOP.hdfs.datanode.replicas"
              :isError="clusterConfig.errors.datanode.isError"
              :errorMessage="clusterConfig.errors.datanode.errorRes"
              @changed="setClusterConfigHadoopHdfsDataNode"
            />
          </div>
          <p class="text-sm text-gray-500 whitespace-nowrap font-medium">*預計啟動和 Data Node 數量相同的 Node Manager, 如需調整, 請至進階設定</p>
        </div>
        <div class="flex items-center">
          <Switcher
            class="mr-3"
            :defVal="clusterConfig.ob.HADOOP.yarn.enable"
            :enabledColor="'bg-yellow-600'"
            @changed="setClusterYarnEnable"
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
              @click="openServiceSettingModal(
                'Hadoop/Spark',
                '這裡列出 Spark 的常見設定',
                getSettingModalComponent('HadoopSpark')
              )"
            >編輯</button>
          </div>
          <div class="flex w-4/5 justify-between mb-4">
            <p class="text-2xl">Hive</p>
            <button
              class="text-xs font-medium bg-yellow-600 shadow-sm rounded px-14 py-2 text-white"
              @click="openServiceSettingModal(
                'Hadoop/Hive',
                'Hive-site.xml 的常見設定',
                getSettingModalComponent('HadoopHive')
              )"
            >編輯</button>
          </div>
          <div class="flex w-4/5 justify-between">
            <p class="text-2xl">HDFS</p>
            <button
              class="text-xs font-medium bg-yellow-600 shadow-sm rounded px-14 py-2 text-white"
              @click="openServiceSettingModal(
                'Hadoop/HDFS',
                '這裡列出 hdfs-site.xml & mapred-site 的常見設定',
                getSettingModalComponent('HadoopHdfs')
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
          :isEnabled="clusterConfig.ob.HADOOP.yarn.enable"
          @changed="setClusterYarnEnable"
          @openAdvanceModal="openServiceSettingModal(
            'Hadoop/Yarn',
            '這裡列出 yarn-site.xml 的常見設定',
            getSettingModalComponent('HadoopYarn')
          )"
        >
          <template #moduleContent>
            <div class="flex flex-col justify-between w-[86%] my-10">
              <p class="text-sm font-medium text-gray-700 mb-1">Yarn Node Manager CPU 核心數</p>
              <TextInput
                class="rounded-3xl w-full !max-w-[72%]"
                :isEnabled="clusterConfig.ob.HADOOP.yarn.enable"
                :defVal="servicesHadoopYarnSite.keys['yarn.nodemanager.resource.cpu-vcores']"
                :isError="servicesHadoopYarnSite.errors.cpuVcores.isError"
                :errorMessage="servicesHadoopYarnSite.errors.cpuVcores.errorRes"
                @changed="setServicesHadoopYarnSiteNodemanagerResourceCpuVcores"
              />
            </div>
            <div class="flex flex-col justify-between w-[86%] my-10">
              <p class="text-sm font-medium text-gray-700 mb-1">Yarn Node Manager 記憶體 (MB)</p>
              <TextInput
                class="rounded-3xl w-full !max-w-[72%]"
                :isEnabled="clusterConfig.ob.HADOOP.yarn.enable"
                :defVal="servicesHadoopYarnSite.keys['yarn.nodemanager.resource.memory-mb']"
                :isError="servicesHadoopYarnSite.errors.memoryMb.isError"
                :errorMessage="servicesHadoopYarnSite.errors.memoryMb.errorRes"
                @changed="setServicesHadoopYarnSiteNodemanagerResourceMemoryMb"
              />
            </div>
          </template>
        </ServiceSettingModule>
        <ServiceSettingModule
          class="mb-5"
          :moduleName="'Prometheus'"
          :isEnabled="clusterConfig.ob.PROMETHEUS.enable"
          @changed="setClusterPrometheusEnable"
          @openAdvanceModal="openServiceSettingModal(
            'Prometheus',
            'Prometheus  運行時的常見設定',
            getSettingModalComponent('Prometheus')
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
                :isEnabled="clusterConfig.ob.PROMETHEUS.enable"
                :defVal="servicesPrometheus.ob.global.scrape_interval"
                :isError="servicesPrometheus.errors.scrapeInterval.isError"
                :errorMessage="servicesPrometheus.errors.scrapeInterval.errorRes"
                @changed="setServicesPrometheusGlobalScrapeInterval"
              />
            </div>
          </template>
        </ServiceSettingModule>
      </div>

      <div class="flex">
        <ServiceSettingModule
          class="mr-12"
          :moduleName="'Kafka'"
          :isEnabled="clusterConfig.ob.KAFKA.enable"
          @changed="setClusterKafkaEnable"
          @openAdvanceModal="openServiceSettingModal(
            'Kafka',
            'Kafka 的相關設定',
            getSettingModalComponent('Kafka')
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
                :isEnabled="clusterConfig.ob.KAFKA.enable"
                :defVal="clusterConfig.ob.KAFKA.brokers.brokers.replicas"
                @changed="setServicesKafkaBrokerNodes"
              />
            </div>
          </template>
        </ServiceSettingModule>
        <ServiceSettingModule
          :moduleName="'Grafana'"
          :isEnabled="clusterConfig.ob.GRAFANA.enable"
          @changed="setClusterGrafanaEnable"
          @openAdvanceModal="jumpToTargetPos('Grafana')"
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
                :isEnabled="clusterConfig.ob.GRAFANA.enable"
                :defVal="servicesGrafana.ob.datasources[0].type"
                :isError="servicesGrafana.errors.type.isError"
                :errorMessage="servicesGrafana.errors.type.errorRes"
                @changed="setServicesGrafanaDatasourcesType"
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
import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'
import { TextInput, Switcher } from '../../../../../common/frontend/src/components'
import ServiceSettingModule from '../ServiceSettingModule.vue'
import ServiceSettingModal from '../ServiceSettingModal.vue'
import { useBeaverStore } from '../../store'

const mainStore = useBeaverStore()
const {
  clusterConfig,
  servicesPrometheus,
  servicesGrafana,
  servicesHadoopYarnSite,
  servicesHadoopMapredSite,
  servicesHiveHiveSite,
  servicesHadoopHdfsSite,
  isOpenServiceSettingModal,
  serviceSettingModalName,
  serviceSettingModalDes,
  serviceSettingModalComponent,
  getCurModalHasError
} = storeToRefs(mainStore)
const {
  initXmlFileValue,
  updateKafkaModalReview,
  updateGrafanaModalReview,
  updatePrometheusModalReview,
  updateHadoopSparkModalReview,
  updateHadoopHdfsModalReview,
  updateHadoopYarnModalReview,
  updateHadoopHiveModalReview,
  updateServicesHadoopYarnSiteNodemanagerResourceCpuVcores,
  setUploadExecutionEngineListActiveIndex,
  setUploadMasterListActiveIndex,
  saveServiceSettingModalChange,
  jumpToTargetPos,
  setClusterConfigHadoopHdfsDataNode,
  setClusterYarnEnable,
  openServiceSettingModal,
  getSettingModalComponent,
  setServicesHadoopYarnSiteNodemanagerResourceCpuVcores,
  setServicesHadoopYarnSiteNodemanagerResourceMemoryMb,
  setClusterPrometheusEnable,
  setServicesPrometheusGlobalScrapeInterval,
  setClusterKafkaEnable,
  setServicesKafkaBrokerNodes,
  setClusterGrafanaEnable,
  setServicesGrafanaDatasourcesType,
  validateServiceSettingViewData
} = mainStore

onMounted(() => validateServiceSettingViewData())

initXmlFileValue(
  servicesHadoopYarnSite.value,
  [
    "yarn.nodemanager.resource.cpu-vcores",
    "yarn.nodemanager.resource.memory-mb",
    "yarn.scheduler.maximum-allocation-mb",
    "yarn.scheduler.minimum-allocation-mb"
  ]
)
initXmlFileValue(
  servicesHadoopMapredSite.value,
  [
    "yarn.app.mapreduce.am.resource.mb",
    "mapreduce.map.memory.mb"
  ]
)
initXmlFileValue(
  servicesHiveHiveSite.value,
  [
    "javax.jdo.option.ConnectionUserName",
    "javax.jdo.option.ConnectionPassword",
    "hive.execution.engine"
  ]
)
initXmlFileValue(
  servicesHadoopHdfsSite.value,
  ["dfs.replication"]
)

setClusterConfigHadoopHdfsDataNode(clusterConfig.value.ob.HADOOP.hdfs.datanode.replicas)
updateServicesHadoopYarnSiteNodemanagerResourceCpuVcores(
  servicesHadoopYarnSite.value.keys['yarn.nodemanager.resource.cpu-vcores']
)
setServicesHadoopYarnSiteNodemanagerResourceMemoryMb(
  servicesHadoopYarnSite.value.keys['yarn.nodemanager.resource.memory-mb']
)
setServicesPrometheusGlobalScrapeInterval(
  servicesPrometheus.value.ob.global.scrape_interval
)
setServicesGrafanaDatasourcesType(
  servicesGrafana.value.ob.datasources[0].type
)
updateKafkaModalReview()
updateGrafanaModalReview()
updatePrometheusModalReview()
updateHadoopSparkModalReview()
updateHadoopHdfsModalReview()
updateHadoopYarnModalReview()
updateHadoopHiveModalReview()

setUploadExecutionEngineListActiveIndex()
setUploadMasterListActiveIndex()

</script>
