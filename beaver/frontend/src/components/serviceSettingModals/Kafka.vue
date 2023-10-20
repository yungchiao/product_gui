<template>
<div>
  <p class="text-lg text-gray-900 font-medium">Broker & Zookeeper</p>
  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div>
    <div class="flex items-center mb-4">
      <div class="flex flex-col items-start w-2/5">
        <p class="mb-6 text-sm text-black font-medium">Kafka-Zookeeper Connect string</p>
        <p class="text-left text-sm text-gray-500"></p>
      </div>
      <TextInput
        class="w-1/2 text-left"
        :defVal="servicesKafkaBroker.ob.KAFKA_ZOOKEEPER_CONNECT.value"
        :isError="false"
        :errorMessage="''"
        @changed="updateServicesKafkaZookeeperConnect"
      />
    </div>
    <div class="flex items-center mb-4">
      <div class="flex flex-col items-start w-2/5">
        <p class="mb-6 text-sm text-black font-medium">Kafka Listener Security Protocol  Map</p>
        <p class="text-left text-sm text-gray-500"></p>
      </div>
      <Textarea
        class="w-1/2 text-left"
        :defVal="servicesKafkaBroker.ob.KAFKA_LISTENER_SECURITY_PROTOCOL_MAP.value"
        :isError="false"
        :errorMessage="''"
        @changed="updateServicesKafkaListenerSecurityProtocolMap"
      />
    </div>
    <div class="flex items-center mb-4">
      <div class="flex flex-col items-start w-2/5">
        <p class="mb-6 text-sm text-black font-medium">Tick time</p>
        <p class="text-left text-sm text-gray-500"></p>
      </div>
      <TextInput
        class="w-1/2 text-left"
        :defVal="servicesKafkaZookeeper.ob.ZOOKEEPER_TICK_TIME.value"
        :isError="false"
        :errorMessage="''"
        @changed="updateServicesKafkaTicktime"
      />
    </div>
    <div class="flex items-center mb-4">
      <div class="flex flex-col items-start w-2/5">
        <p class="mb-6 text-sm text-black font-medium">Sync Limit</p>
        <p class="text-left text-sm text-gray-500"></p>
      </div>
      <TextInput
        class="w-1/2 text-left"
        :defVal="servicesKafkaZookeeper.ob.ZOOKEEPER_SYNC_LIMIT.value"
        :isError="false"
        :errorMessage="''"
        @changed="updateServicesKafkaSyncLimit"
      />
    </div>
    <div class="flex items-center mb-4">
      <div class="flex flex-col items-start w-2/5">
        <p class="mb-6 text-sm text-black font-medium">Init Limit</p>
        <p class="text-left text-sm text-gray-500"></p>
      </div>
      <TextInput
        class="w-1/2 text-left"
        :defVal="servicesKafkaZookeeper.ob.ZOOKEEPER_INIT_LIMIT.value"
        :isError="false"
        :errorMessage="''"
        @changed="updateServicesKafkaInitLimit"
      />
    </div>
    <div class="flex items-center mb-4">
      <div class="flex flex-col items-start w-2/5">
        <p class="mb-6 text-sm text-black font-medium">Max Client CNXNS</p>
        <p class="text-left text-sm text-gray-500"></p>
      </div>
      <TextInput
        class="w-1/2 text-left"
        :defVal="servicesKafkaZookeeper.ob.ZOOKEEPER_MAX_CLIENT_CNXNS.value"
        :isError="false"
        :errorMessage="''"
        @changed="updateServicesKafkaMaxClientCnxns"
      />
    </div>
    <div class="flex items-center mb-4">
      <div class="flex flex-col items-start w-2/5">
        <p class="mb-6 text-sm text-black font-medium">Auto Purge Snap Retain Count</p>
        <p class="text-left text-sm text-gray-500"></p>
      </div>
      <TextInput
        class="w-1/2 text-left"
        :defVal="servicesKafkaZookeeper.ob.ZOOKEEPER_AUTOPURGE_SNAP_RETAIN_COUNT.value"
        :isError="false"
        :errorMessage="''"
        @changed="updateServicesKafkaAutoPurgeSnapRetainCount"
      />
    </div>
    <div class="flex items-center">
      <div class="flex flex-col items-start w-2/5">
        <p class="mb-6 text-sm text-black font-medium">Auto Purge Interval</p>
        <p class="text-left text-sm text-gray-500"></p>
      </div>
      <TextInput
        class="w-1/2 text-left"
        :defVal="servicesKafkaZookeeper.ob.ZOOKEEPER_AUTOPURGE_PURGE_INTERVAL.value"
        :isError="false"
        :errorMessage="''"
        @changed="updateServicesKafkaAutoPurgeInterval"
      />
    </div>
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Kafka Connect</p>
      <p class="text-left text-sm text-gray-500"></p>
    </div>
    <Switcher
      :defVal="clusterConfig.ob.KAFKA.connect.enable"
      :enabledColor="'bg-yellow-600'"
      @changed="updateServicesKafkaConnect"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Kafka Rest</p>
      <p class="text-left text-sm text-gray-500"></p>
    </div>
    <Switcher
      :defVal="clusterConfig.ob.KAFKA.rest.enable"
      :enabledColor="'bg-yellow-600'"
      @changed="updateServicesKafkaRest"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Kafka Schema Registry</p>
      <p class="text-left text-sm text-gray-500"></p>
    </div>
    <Switcher
      :defVal="clusterConfig.ob.KAFKA.schema_registry.enable"
      :enabledColor="'bg-yellow-600'"
      @changed="updateServicesKafkaSchemaRegistry"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>
  <p class="text-left text-sm text-gray-500 font-normal">找不到您的要的設定嗎？可以用「進階設定」編輯更細節的設定</p>
</div>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { TextInput, Textarea, Switcher } from '../../../../../common/frontend/src/components'
import { useBeaverStore } from '../../store'

const mainStore = useBeaverStore()
const {
  servicesKafkaBroker,
  servicesKafkaZookeeper,
  clusterConfig
} = storeToRefs(mainStore)
const {
  updateServicesKafkaZookeeperConnect,
  updateServicesKafkaListenerSecurityProtocolMap,
  updateServicesKafkaTicktime,
  updateServicesKafkaSyncLimit,
  updateServicesKafkaInitLimit,
  updateServicesKafkaMaxClientCnxns,
  updateServicesKafkaAutoPurgeSnapRetainCount,
  updateServicesKafkaAutoPurgeInterval,
  updateServicesKafkaConnect,
  updateServicesKafkaRest,
  updateServicesKafkaSchemaRegistry
} = mainStore

</script>
