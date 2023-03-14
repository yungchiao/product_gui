<template>
<div>
  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-semibold">scrape_interval</p>
      <p class="text-left text-sm text-gray-500 font-medium">
        從此任務中定期抓取目標的頻率是<br />
        多少。
      </p>
    </div>
    <TextInput
      class="w-1/2"
      :defVal="beaver.servicesPrometheus.ob.global.scrape_interval"
      @changed="beaver.updateServicesPrometheusGlobalScrapeInterval"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-semibold">evaluation_interval</p>
      <p class="text-left text-sm text-gray-500 font-medium">
        評估規則的頻率是多少。
      </p>
    </div>
    <TextInput
      class="w-1/2"
      :defVal="beaver.servicesPrometheus.ob.global.evaluation_interval"
      @changed="beaver.updateServicesPrometheusGlobalEvaluationInterval"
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

</script>
