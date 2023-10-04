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
        :defVal="''"
        :isError="false"
        :errorMessage="''"
        @changed=""
      />
    </div>
    <div class="flex items-center mb-4">
      <div class="flex flex-col items-start w-2/5">
        <p class="mb-6 text-sm text-black font-medium">Kafka Listener Security Protocol  Map</p>
        <p class="text-left text-sm text-gray-500"></p>
      </div>
      <Textarea
        class="w-1/2 text-left"
        :defVal="''"
        :isError="false"
        :errorMessage="''"
        @changed=""
      />
    </div>
    <div class="flex items-center mb-4">
      <div class="flex flex-col items-start w-2/5">
        <p class="mb-6 text-sm text-black font-medium">Tick time</p>
        <p class="text-left text-sm text-gray-500"></p>
      </div>
      <TextInput
        class="w-1/2 text-left"
        :defVal="''"
        :isError="false"
        :errorMessage="''"
        @changed=""
      />
    </div>
    <div class="flex items-center mb-4">
      <div class="flex flex-col items-start w-2/5">
        <p class="mb-6 text-sm text-black font-medium">Sync Limit</p>
        <p class="text-left text-sm text-gray-500"></p>
      </div>
      <TextInput
        class="w-1/2 text-left"
        :defVal="''"
        :isError="false"
        :errorMessage="''"
        @changed=""
      />
    </div>
    <div class="flex items-center mb-4">
      <div class="flex flex-col items-start w-2/5">
        <p class="mb-6 text-sm text-black font-medium">Init Limit</p>
        <p class="text-left text-sm text-gray-500"></p>
      </div>
      <TextInput
        class="w-1/2 text-left"
        :defVal="''"
        :isError="false"
        :errorMessage="''"
        @changed=""
      />
    </div>
    <div class="flex items-center mb-4">
      <div class="flex flex-col items-start w-2/5">
        <p class="mb-6 text-sm text-black font-medium">Max Client CNXNS</p>
        <p class="text-left text-sm text-gray-500"></p>
      </div>
      <TextInput
        class="w-1/2 text-left"
        :defVal="''"
        :isError="false"
        :errorMessage="''"
        @changed=""
      />
    </div>
    <div class="flex items-center mb-4">
      <div class="flex flex-col items-start w-2/5">
        <p class="mb-6 text-sm text-black font-medium">Auto Purge Snap Retain Count</p>
        <p class="text-left text-sm text-gray-500"></p>
      </div>
      <TextInput
        class="w-1/2 text-left"
        :defVal="''"
        :isError="false"
        :errorMessage="''"
        @changed=""
      />
    </div>
    <div class="flex items-center">
      <div class="flex flex-col items-start w-2/5">
        <p class="mb-6 text-sm text-black font-medium">Auto Purge Interval</p>
        <p class="text-left text-sm text-gray-500"></p>
      </div>
      <TextInput
        class="w-1/2 text-left"
        :defVal="''"
        :isError="false"
        :errorMessage="''"
        @changed=""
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
      :defVal="false"
      @changed=""
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Kafka Rest</p>
      <p class="text-left text-sm text-gray-500"></p>
    </div>
    <Switcher
      :defVal="false"
      @changed=""
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Kafka Schema Registry</p>
      <p class="text-left text-sm text-gray-500"></p>
    </div>
    <Switcher
      :defVal="false"
      @changed=""
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>
  <p class="text-left text-sm text-gray-500 font-normal">找不到您的要的設定嗎？可以用「進階設定」編輯更細節的設定</p>
</div>
</template>

<script lang="ts" setup>
import { TextInput, Textarea, Switcher } from '../../../../../common/frontend/src/components'
import { useBeaverStore } from '../../store'

const mainStore = useBeaverStore()

</script>
