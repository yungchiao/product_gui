<template>
<TransitionRoot :show="isOpen" as="template">
  <Dialog as="div">
    <TransitionChild
      as="template"
      enter="duration-300 ease-out"
      enter-from="opacity-0"
      enter-to="opacity-100"
      leave="duration-200 ease-in"
      leave-from="opacity-100"
      leave-to="opacity-0"
    >
      <div class="fixed inset-0 bg-black bg-opacity-25"></div>
    </TransitionChild>

    <div class="fixed inset-0 overflow-y-auto z-50">
      <div class="flex min-h-full items-center justify-center text-center">
        <TransitionChild
          as="template"
          enter="duration-300 ease-out"
          enter-from="opacity-0"
          enter-to="opacity-100"
          leave="duration-200 ease-in"
          leave-from="opacity-100"
          leave-to="opacity-0"
        >
          <DialogPanel class="w-full rounded-md max-w-[50rem] relative flex flex-col bg-white shadow-lg py-6 px-6">
            <DialogTitle class="text-center text-lg font-medium mb-20">檢視您的主要設定</DialogTitle>
            <DialogDescription class="h-[60vh] overflow-scroll mb-12 px-5">
              <div class="py-5 px-3 flex bg-gray-50 items-center">
                <p
                  class="text-lg font-normal w-1/4 text-left"
                  :class="[clusterConfigHasError ? 'text-alert' : 'text-gray-500']"
                >Hadoop</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p
                    :class="[clusterConfig.errors.datanode.isError ? 'text-alert' : '']"
                  >Data Node 數量: {{ clusterConfig.ob.HADOOP.hdfs.datanode.replicas }}</p>
                </div>
              </div>

              <div class="py-5 px-3 flex">
                <p
                  class="text-lg font-normal w-1/4 text-left ml-2"
                  :class="[servicesHadoopSparkDefaultsHasError ? 'text-alert' : 'text-gray-500']"
                >Spark</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p
                    :class="[servicesHadoopSparkSparkDefaults.errors.driverMemory.isError ? 'text-alert' : '']"
                  >Driver Memory: {{ settingsReviewList['spark.driver.memory'] }}</p>
                  <p
                    :class="[servicesHadoopSparkSparkDefaults.errors.executorCores.isError ? 'text-alert' : '']"
                  >Executor Cores: {{ settingsReviewList['spark.executor.cores'] }}</p>
                  <p
                    :class="[servicesHadoopSparkSparkDefaults.errors.executorMemory.isError ? 'text-alert' : '']"
                  >Executor Memory: {{ settingsReviewList['spark.executor.memory'] }}</p>
                  <p
                    class="break-all"
                    :class="[servicesHadoopSparkSparkDefaults.errors.sparkMaster.isError ? 'text-alert' : '']"
                  >Spark Master: {{ settingsReviewList['spark.master'] }}</p>
                  <p>Event Log: {{ settingsReviewList['spark.eventLog.enabled'] }}</p>
                </div>
              </div>

              <div class="py-5 px-3 flex bg-gray-50">
                <p
                  class="text-lg font-normal w-1/4 text-left ml-2"
                  :class="[servicesHadoopHiveHiveSiteHasError ? 'text-alert' : 'text-gray-500']"
                >Hive</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p
                    :class="[servicesHiveHiveSite.errors.userName.isError ? 'text-alert' : '']"
                  >ConnectionUserName: {{ settingsReviewList['javax.jdo.option.ConnectionUserName'] }}</p>
                  <p
                    :class="[servicesHiveHiveSite.errors.password.isError ? 'text-alert' : '']"
                  >ConnectionPassword: {{ settingsReviewList['javax.jdo.option.ConnectionPassword'] }}</p>
                  <p
                    :class="[servicesHiveHiveSite.errors.executionEngine.isError ? 'text-alert' : '']"
                  >Execution Engine: {{ settingsReviewList['hive.execution.engine'] }}</p>
                </div>
              </div>

              <div class="py-5 px-3 flex">
                <p
                  class="text-lg font-normal w-1/4 text-left ml-2"
                  :class="[servicesHadoopYarnSiteHasError ? 'text-alert' : 'text-gray-500']"
                >Yarn</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p
                    :class="[servicesHadoopYarnSite.errors.cpuVcores.isError ? 'text-alert' : '']"
                  >Node Manager Cpu Cores: {{ settingsReviewList['yarn.nodemanager.resource.cpu-vcores'] }}</p>
                  <p
                    :class="[servicesHadoopYarnSite.errors.memoryMb.isError ? 'text-alert' : '']"
                  >Node Manager Memories(MB): {{ settingsReviewList['yarn.nodemanager.resource.memory-mb'] }}</p>
                  <p>Max Allocation Memory(MB): {{ settingsReviewList['yarn.scheduler.maximum-allocation-mb'] }}</p>
                  <p>Min Allocation Memory(MB): {{ settingsReviewList['yarn.scheduler.minimum-allocation-mb'] }}</p>
                </div>
              </div>

              <div class="py-5 px-3 flex bg-gray-50">
                <p
                  class="text-lg font-normal w-1/4 text-left ml-2"
                  :class="[
                    (servicesHadoopHdfsSiteHasError || servicesHadoopMapredSiteHasError)
                      ? 'text-alert' : 'text-gray-500']"
                >HDFS</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p
                    :class="[servicesHadoopHdfsSite.errors.dfsReplication.isError ? 'text-alert' : '']"
                  >dfs.replication: {{ settingsReviewList['dfs.replication'] }}</p>
                  <p
                    :class="[servicesHadoopMapredSite.errors.mapreduceAmResourceMb.isError ? 'text-alert' : '']"
                  >yarn.app.mapreduce.am.resource.mb: {{ settingsReviewList['yarn.app.mapreduce.am.resource.mb'] }}</p>
                  <p
                    :class="[servicesHadoopMapredSite.errors.mapreduceMapMemoryMb.isError ? 'text-alert' : '']"
                  >mapreduce.map.memory.mb: {{ settingsReviewList['mapreduce.map.memory.mb'] }}</p>
                </div>
              </div>

              <div class="py-5 px-3 flex">
                <p
                  class="text-lg font-normal w-1/4 text-left"
                  :class="[servicesGrafanaHasError ? 'text-alert' : 'text-gray-500']"
                >Grafana</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p>enabled: {{ clusterConfig.ob.GRAFANA.enable }}</p>
                  <p
                    :class="[servicesGrafana.errors.type.isError ? 'text-alert' : '']"
                  >type: {{ settingsReviewList['datasourcesType'] }}</p>
                  <p
                    :class="[servicesGrafana.errors.access.isError ? 'text-alert' : '']"
                  >access: {{ settingsReviewList['datasourcesAccess'] }}</p>
                  <p>editable: {{ settingsReviewList['datasourcesEditable'] }}</p>
                </div>
              </div>

              <div class="py-5 px-3 flex bg-gray-50">
                <p
                  class="text-lg font-normal w-1/4 text-left"
                  :class="[servicesPrometheusHasError ? 'text-alert' : 'text-gray-500']"
                >Promethues</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p>enabled: {{ clusterConfig.ob.PROMETHEUS.enable }}</p>
                  <p
                    :class="[servicesPrometheus.errors.scrapeInterval.isError ? 'text-alert' : '']"
                  >scrape_interval: {{ settingsReviewList['scrape_interval'] }}</p>
                  <p
                    :class="[servicesPrometheus.errors.evaluationInterval.isError ? 'text-alert' : '']"
                  >evaluation_interval: {{ settingsReviewList['evaluation_interval'] }}</p>
                </div>
              </div>

              <div class="py-5 px-3 flex bg-gray-50">
                <p
                  class="text-lg font-normal w-1/4 text-left"
                  :class="[servicesPrometheusHasError ? 'text-alert' : 'text-gray-500']"
                >Kafka</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p>enabled: {{ clusterConfig.ob.KAFKA.enable }}</p>
                  <p>kafka Broker Nodes: {{ settingsReviewList['kafkaBrokerNodes'] }}</p>
                  <p class="break-all">kafka Zookeeper Connect String: {{ settingsReviewList['kafkaZookeeperConnectString'] }}</p>
                  <p class="break-all">kafka Listener Security Protocol Map: {{ settingsReviewList['kafkaListenerSecurityProtocolMap'] }}</p>
                  <p>Tick Time: {{ settingsReviewList['kafkaTicktime'] }}</p>
                  <p>Sync Limit: {{ settingsReviewList['kafkaSyncLimit'] }}</p>
                  <p>Init Limit: {{ settingsReviewList['kafkaInitLimit'] }}</p>
                  <p>Max Client CNXNS: {{ settingsReviewList['kafkaMaxClientCnxns'] }}</p>
                  <p>Auto Purge Snap Retain Count: {{ settingsReviewList['kafkaAutoPurgeSnapRetainCount'] }}</p>
                  <p>Auto Purge Interval: {{ settingsReviewList['kafkaAutoPurgeInterval'] }}</p>
                  <p>Connect: {{ settingsReviewList['kafkaConnect'] }}</p>
                  <p>Rest: {{ settingsReviewList['kafkaRest'] }}</p>
                  <p>Schema Registry: {{ settingsReviewList['kafkaSchemaRegistry'] }}</p>
                </div>
              </div>
            </DialogDescription>
            <div class="flex justify-end">
              <button
                class="py-2 px-24 mr-3 text-sm font-medium text-gray-700 border-gray-300 border rounded-md"
                @click="cancel"
              >取消</button>
              <button
                class="py-2 px-24 text-sm font-medium text-white rounded-md"
                :class="[servicesSettingHasError ? 'bg-gray-500 pointer-events-none' : 'bg-yellow-600']"
                @click="download"
              >下載</button>
            </div>
          </DialogPanel>
        </TransitionChild>
      </div>
    </div>
  </Dialog>
</TransitionRoot>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { toRefs } from 'vue'
import {
  TransitionRoot,
  TransitionChild,
  Dialog,
  DialogPanel,
  DialogTitle,
  DialogDescription
} from '@headlessui/vue'
import { useBeaverStore } from '../store'

const mainStore = useBeaverStore()
const {
  settingsReviewList,
  clusterConfigHasError,
  clusterConfig,
  servicesHadoopSparkDefaultsHasError,
  servicesHadoopSparkSparkDefaults,
  servicesHadoopHiveHiveSiteHasError,
  servicesHiveHiveSite,
  servicesHadoopYarnSiteHasError,
  servicesHadoopYarnSite,
  servicesHadoopHdfsSiteHasError,
  servicesHadoopMapredSiteHasError,
  servicesHadoopHdfsSite,
  servicesHadoopMapredSite,
  servicesGrafanaHasError,
  servicesGrafana,
  servicesPrometheusHasError,
  servicesPrometheus,
  servicesSettingHasError
} = storeToRefs(mainStore)

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emits = defineEmits(["download", "cancel"])
const { isOpen } = toRefs(props)

const download = () => emits("download")
const cancel = () => emits("cancel")

</script>
