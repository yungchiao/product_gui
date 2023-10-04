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
                  :class="[mainStore.clusterConfigHasError ? 'text-alert' : 'text-gray-500']"
                >Hadoop</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p
                    :class="[mainStore.clusterConfig.errors.datanode.isError ? 'text-alert' : '']"
                  >Data Node 數量: {{ mainStore.clusterConfig.ob.HADOOP.hdfs.datanode.replicas }}</p>
                </div>
              </div>

              <div class="py-5 px-3 flex">
                <p
                  class="text-lg font-normal w-1/4 text-left ml-2"
                  :class="[mainStore.servicesHadoopSparkDefaultsHasError ? 'text-alert' : 'text-gray-500']"
                >Spark</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p
                    :class="[mainStore.servicesHadoopSparkSparkDefaults.errors.driverMemory.isError ? 'text-alert' : '']"
                  >Driver Memory: {{ mainStore.settingsReviewList['spark.driver.memory'] }}</p>
                  <p
                    :class="[mainStore.servicesHadoopSparkSparkDefaults.errors.executorCores.isError ? 'text-alert' : '']"
                  >Executor Cores: {{ mainStore.settingsReviewList['spark.executor.cores'] }}</p>
                  <p
                    :class="[mainStore.servicesHadoopSparkSparkDefaults.errors.executorMemory.isError ? 'text-alert' : '']"
                  >Executor Memory: {{ mainStore.settingsReviewList['spark.executor.memory'] }}</p>
                  <p class="break-all">Spark Master: {{ mainStore.settingsReviewList['spark.master'] }}</p>
                  <p>Event Log: {{ mainStore.settingsReviewList['spark.eventLog.enabled'] }}</p>
                </div>
              </div>

              <div class="py-5 px-3 flex bg-gray-50">
                <p
                  class="text-lg font-normal w-1/4 text-left ml-2"
                  :class="[mainStore.servicesHadoopHiveHiveSiteHasError ? 'text-alert' : 'text-gray-500']"
                >Hive</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p
                    :class="[mainStore.servicesHiveHiveSite.errors.userName.isError ? 'text-alert' : '']"
                  >ConnectionUserName: {{ mainStore.settingsReviewList['javax.jdo.option.ConnectionUserName'] }}</p>
                  <p
                    :class="[mainStore.servicesHiveHiveSite.errors.password.isError ? 'text-alert' : '']"
                  >ConnectionPassword: {{ mainStore.settingsReviewList['javax.jdo.option.ConnectionPassword'] }}</p>
                  <p
                    :class="[mainStore.servicesHiveHiveSite.errors.executionEngine.isError ? 'text-alert' : '']"
                  >Execution Engine: {{ mainStore.settingsReviewList['hive.execution.engine'] }}</p>
                </div>
              </div>

              <div class="py-5 px-3 flex">
                <p
                  class="text-lg font-normal w-1/4 text-left ml-2"
                  :class="[mainStore.servicesHadoopYarnSiteHasError ? 'text-alert' : 'text-gray-500']"
                >Yarn</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p
                    :class="[mainStore.servicesHadoopYarnSite.errors.cpuVcores.isError ? 'text-alert' : '']"
                  >Node Manager Cpu Cores: {{ mainStore.settingsReviewList['yarn.nodemanager.resource.cpu-vcores'] }}</p>
                  <p
                    :class="[mainStore.servicesHadoopYarnSite.errors.memoryMb.isError ? 'text-alert' : '']"
                  >Node Manager Memories(MB): {{ mainStore.settingsReviewList['yarn.nodemanager.resource.memory-mb'] }}</p>
                  <p>Max Allocation Memory(MB): {{ mainStore.settingsReviewList['yarn.scheduler.maximum-allocation-mb'] }}</p>
                  <p>Min Allocation Memory(MB): {{ mainStore.settingsReviewList['yarn.scheduler.minimum-allocation-mb'] }}</p>
                </div>
              </div>

              <div class="py-5 px-3 flex bg-gray-50">
                <p
                  class="text-lg font-normal w-1/4 text-left ml-2"
                  :class="[
                    (mainStore.servicesHadoopHdfsSiteHasError || mainStore.servicesHadoopMapredSiteHasError)
                      ? 'text-alert' : 'text-gray-500']"
                >HDFS</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p
                    :class="[mainStore.servicesHadoopHdfsSite.errors.dfsReplication.isError ? 'text-alert' : '']"
                  >dfs.replication: {{ mainStore.settingsReviewList['dfs.replication'] }}</p>
                  <p
                    :class="[mainStore.servicesHadoopMapredSite.errors.mapreduceAmResourceMb.isError ? 'text-alert' : '']"
                  >yarn.app.mapreduce.am.resource.mb: {{ mainStore.settingsReviewList['yarn.app.mapreduce.am.resource.mb'] }}</p>
                  <p
                    :class="[mainStore.servicesHadoopMapredSite.errors.mapreduceMapMemoryMb.isError ? 'text-alert' : '']"
                  >mapreduce.map.memory.mb: {{ mainStore.settingsReviewList['mapreduce.map.memory.mb'] }}</p>
                </div>
              </div>

              <div class="py-5 px-3 flex">
                <p
                  class="text-lg font-normal w-1/4 text-left"
                  :class="[mainStore.servicesGrafanaHasError ? 'text-alert' : 'text-gray-500']"
                >Grafana</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p>enabled: {{ mainStore.clusterConfig.ob.GRAFANA.enable }}</p>
                  <p
                    :class="[mainStore.servicesGrafana.errors.type.isError ? 'text-alert' : '']"
                  >type: {{ mainStore.settingsReviewList['datasourcesType'] }}</p>
                  <p
                    :class="[mainStore.servicesGrafana.errors.access.isError ? 'text-alert' : '']"
                  >access: {{ mainStore.settingsReviewList['datasourcesAccess'] }}</p>
                  <p>editable: {{ mainStore.settingsReviewList['datasourcesEditable'] }}</p>
                </div>
              </div>

              <div class="py-5 px-3 flex bg-gray-50">
                <p
                  class="text-lg font-normal w-1/4 text-left"
                  :class="[mainStore.servicesPrometheusHasError ? 'text-alert' : 'text-gray-500']"
                >Promethues</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p>enabled: {{ mainStore.clusterConfig.ob.PROMETHEUS.enable }}</p>
                  <p
                    :class="[mainStore.servicesPrometheus.errors.scrapeInterval.isError ? 'text-alert' : '']"
                  >scrape_interval: {{ mainStore.settingsReviewList['scrape_interval'] }}</p>
                  <p
                    :class="[mainStore.servicesPrometheus.errors.evaluationInterval.isError ? 'text-alert' : '']"
                  >evaluation_interval: {{ mainStore.settingsReviewList['evaluation_interval'] }}</p>
                </div>
              </div>

              <div class="py-5 px-3 flex bg-gray-50">
                <p
                  class="text-lg font-normal w-1/4 text-left"
                  :class="[mainStore.servicesPrometheusHasError ? 'text-alert' : 'text-gray-500']"
                >Kafka</p>
                <div class="w-3/4 text-left text-sm font-medium text-gray-700">
                  <p>enabled: {{ mainStore.clusterConfig.ob.KAFKA.enable }}</p>
                  <p>kafka Broker Nodes: {{ mainStore.settingsReviewList['kafkaBrokerNodes'] }}</p>
                  <p class="break-all">kafka Zookeeper Connect String: {{ mainStore.settingsReviewList['kafkaZookeeperConnectString'] }}</p>
                  <p class="break-all">kafka Listener Security Protocol Map: {{ mainStore.settingsReviewList['kafkaListenerSecurityProtocolMap'] }}</p>
                  <p>Tick Time: {{ mainStore.settingsReviewList['kafkaTicktime'] }}</p>
                  <p>Sync Limit: {{ mainStore.settingsReviewList['kafkaSyncLimit'] }}</p>
                  <p>Init Limit: {{ mainStore.settingsReviewList['kafkaInitLimit'] }}</p>
                  <p>Max Client CNXNS: {{ mainStore.settingsReviewList['kafkaMaxClientCnxns'] }}</p>
                  <p>Auto Purge Snap Retain Count: {{ mainStore.settingsReviewList['kafkaAutoPurgeSnapRetainCount'] }}</p>
                  <p>Auto Purge Interval: {{ mainStore.settingsReviewList['kafkaAutoPurgeInterval'] }}</p>
                  <p>Connect: {{ mainStore.settingsReviewList['kafkaConnect'] }}</p>
                  <p>Rest: {{ mainStore.settingsReviewList['kafkaRest'] }}</p>
                  <p>Schema Registry: {{ mainStore.settingsReviewList['kafkaSchemaRegistry'] }}</p>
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
                :class="[mainStore.servicesSettingHasError ? 'bg-gray-500 pointer-events-none' : 'bg-yellow-600']"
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
