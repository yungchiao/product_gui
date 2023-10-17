<template>
<div>
  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Scrape Interval</p>
      <p class="text-left text-sm text-gray-500">
        從此任務中定期抓取目標的頻率是<br />
        多少。
      </p>
    </div>
    <TextInput
      class="w-1/2 text-left"
      :defVal="servicesPrometheus.ob.global.scrape_interval"
      :isError="servicesPrometheus.errors.scrapeInterval.isError"
      :errorMessage="servicesPrometheus.errors.scrapeInterval.errorRes"
      @changed="updateServicesPrometheusGlobalScrapeInterval"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Evaluation Interval</p>
      <p class="text-left text-sm text-gray-500">
        評估規則的頻率是多少。
      </p>
    </div>
    <TextInput
      class="w-1/2 text-left"
      :defVal="servicesPrometheus.ob.global.evaluation_interval"
      :isError="servicesPrometheus.errors.evaluationInterval.isError"
      :errorMessage="servicesPrometheus.errors.evaluationInterval.errorRes"
      @changed="updateServicesPrometheusGlobalEvaluationInterval"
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
const { servicesPrometheus } = storeToRefs(mainStore)
const {
  updateServicesPrometheusGlobalScrapeInterval,
  updateServicesPrometheusGlobalEvaluationInterval
} = mainStore

updateServicesPrometheusGlobalScrapeInterval(
  servicesPrometheus.value.ob.global.scrape_interval
)
updateServicesPrometheusGlobalEvaluationInterval(
  servicesPrometheus.value.ob.global.evaluation_interval
)

</script>
