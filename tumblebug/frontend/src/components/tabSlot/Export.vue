<template>
<AlertPopup
  :config="alertPopupConfig"
  :isOpen="isOpenAlertPopup"
  @confirm="alertPopupConfirm"
  @cancel="alertPopupCancel"
/>

<div class="flex flex-col">
  <div>
    <p class="font-medium leading-6 text-gray-900 text-lg mb-0.5">根據您的設定輸出 Tumblebug 原始碼</p>
    <p class="font-normal text-gray-500	text-sm">這裡可以檢視您的所有設定</p>
  </div>

  <div class="border-2 border-green-500 rounded-full inline-block self-end mb-8 px-0.5 py-0.5">
    <button class="text-base leading-6 font-medium text-white bg-green-800 w-52 rounded-3xl py-3" @click="genertate">產生原始碼</button>
  </div>

  <!-- spark -->
  <div class="rounded-lg shadow mb-14">
    <div class="font-medium leading-6 text-gray-900 text-lg py-5 px-6 border-b-2 border-b-gray-200">1.運行環境設定</div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium">動態配置資源</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal">{{ dynamicalAllocation }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <!-- FIX ME: 所有keyError的alert顏色切換都沒有被覆蓋 -->
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('sparkCpuCoreNum') }">主節點 CPU 核心數量</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('sparkCpuCoreNum') }">{{ cpuCoreNum }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('sparkRamDriver') }">主節點 RAM 數量</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('sparkRamDriver') }">{{ ramDriver }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('sparkExecutors') }">分賽節點數量</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('sparkExecutors') }">{{ executors }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('sparkCpuCoreExecutor') }">分散節點 CPU 核心數量</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('sparkCpuCoreExecutor') }">{{ cpuCoreExecutor }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('sparkRamExecutor') }">分散節點 RAM 數量</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('sparkRamExecutor') }">{{ ramExecutor }}</p>
    </div>
  </div>

  <!-- labelTable && keyTable -->
  <div class="rounded-lg shadow mb-14">
    <div class="font-medium leading-6 text-gray-900 text-lg py-5 px-6 border-b-2 border-b-gray-200">2.資料標籤</div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <!-- FIX ME: 所有keyError的alert顏色切換都沒有被覆蓋 -->
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('labelTableName') }">標籤資料表的名稱</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('labelTableName') }">{{ labelTableName }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('labelColName') }">目標 ID 欄位名稱</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('labelColName') }">{{ labelIdColName }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('labelTimeColName') }">資料時間區間欄位的名稱</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('labelTimeColName') }">{{ labelTimeColName }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('labelFieldName') }">標籤欄位的名稱</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('labelFieldName') }">{{ labelColName }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('labelRate') }">特徵資料篩選抽樣比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('labelRate') }">{{ labelRate }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('labelPositiveRate') }">正樣本抽樣比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('labelPositiveRate') }">{{ labelPositiveRate }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('keyTableName') }">keyTable完整資料表名稱</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('keyTableName') }">{{ keyTableName }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('keyIdCol') }">keyTable目標 ID 欄位名稱</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('keyIdCol') }">{{ keyIdCol }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('keyTimeCol') }">keyTable資料時間區間欄位的名稱</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('keyTimeCol') }">{{ keyTimeCol }}</p>
    </div>
  </div>

  <!-- featureTable -->
  <div class="range rounded-lg shadow">
    <div class="font-medium leading-6 text-gray-900 text-lg py-5 px-6 border-b-2 border-b-gray-200">3.特徵搜尋範圍</div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <!-- FIX ME: 所有keyError的alert顏色切換都沒有被覆蓋 -->
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('featureDatabase') }">要搜尋的資料庫</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('featureDatabase') }">{{ database }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('featureIncluded') }">要搜尋的資料表</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('featureIncluded') }">{{ included }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('featureExcluded') }">不要搜尋的資料表</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('featureExcluded') }">{{ excluded }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('featureMaxNum') }">分散運行時，每組最大資料表數</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('featureMaxNum') }">{{ maxNum }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('featureDateType') }">日期資料 空值比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('featureDateType') }">{{ dateType }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('featureTimeType') }">時間資料 空值比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('featureTimeType') }">{{ timeType }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('featureNumericalType') }">數值資料 空值比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('featureNumericalType') }">{{ numericalType }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('featureBooleanType') }">布林資料 空值比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('featureBooleanType') }">{{ booleanType }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('featureCategoricalType') }">類別資料 空值比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('featureCategoricalType') }">{{ cateogrical }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('featureNumDistinctType') }">類別資料 最大相異值數量</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('featureNumDistinctType') }">{{ numDistinctCount }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': keyIsError('featureDistinctType') }">類別資料 最大相異值比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': keyIsError('featureDistinctType') }">{{ distinct }}</p>
    </div>
  </div>
  <!-- <div class="pageTitle mb-10">所有設定值</div>
  <div class="generateBtnGroup">
    <svg
      class="spinner"
      :class="{ 'isGenerate': isGenerate }"
      width="40px"
      height="40px"
      viewBox="0 0 66 66"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        class="path"
        fill="none"
        stroke-width="6"
        stroke-linecap="round"
        cx="33" cy="33" r="30"></circle>
    </svg>
    <button class="gererateBtn" @click="genertate">Generate Code</button>
  </div> -->
</div>
</template>

<script lang="ts" setup>
import { ref, computed, reactive } from 'vue'
import { useTumblebugStore } from '../../store'
import { AlertPopup } from '../../../../../common/frontend/src/components'

// use tumblebug store
const tumblebug = useTumblebugStore()

// spark
const dynamicalAllocation = computed(() => tumblebug.viewData.sparkDynamicalAllocation)
const cpuCoreNum = computed(() => tumblebug.viewData.sparkCpuCoreNum)
const ramDriver = computed(() => tumblebug.viewData.sparkRamDriver)
const executors = computed(() => tumblebug.viewData.sparkExecutors)
const cpuCoreExecutor = computed(() => tumblebug.viewData.sparkCpuCoreExecutor)
const ramExecutor = computed(() => tumblebug.viewData.sparkRamExecutor)

// labelTable
const labelTableName = computed(() => tumblebug.viewData.labelTableName)
const labelIdColName = computed(() => tumblebug.viewData.labelColName)
const labelTimeColName = computed(() => tumblebug.viewData.labelTimeColName)
const labelColName = computed(() => tumblebug.viewData.labelFieldName)
const labelRate = computed(() => String(tumblebug.viewData.labelRate))
const labelPositiveRate = computed(() => String(tumblebug.viewData.labelPositiveRate))

// featureTable
const database = computed(() => tumblebug.viewData.featureDatabase)
const included = computed(() => tumblebug.viewData.featureIncluded)
const excluded = computed(() => tumblebug.viewData.featureExcluded)
const maxNum = computed(() => tumblebug.viewData.featureMaxNum)
const dateType = computed(() => tumblebug.viewData.featureDateType)
const timeType = computed(() => tumblebug.viewData.featureTimeType)
const numericalType = computed(() => tumblebug.viewData.featureNumericalType)
const booleanType = computed(() => tumblebug.viewData.featureBooleanType)
const cateogrical = computed(() => tumblebug.viewData.featureCateogrical)
const numDistinctCount = computed(() => tumblebug.viewData.featureNumDistinctCount)
const distinct = computed(() => tumblebug.viewData.featureDistinct)

// keyTable
const keyTableName = computed(() => tumblebug.viewData.keyTableName)
const keyIdCol = computed(() => tumblebug.viewData.keyIdCol)
const keyTimeCol = computed(() => tumblebug.viewData.keyTimeCol)

// handle error tab and key
const errorKeys: Array<string> = reactive([])
const keyIsError = (target: string) => errorKeys.includes(target)

// alertPopup
const isOpenAlertPopup = ref<boolean>(false)
const alertPopupConfig = reactive({
  title: "無法建立Tumblebug程式",
  description: "欄位有誤，請檢查欄位格式是否正確"
})
const alertPopupConfirm = (val: string) => {
  if (val === 'confirm') isOpenAlertPopup.value = false
}
const alertPopupCancel = (val: string) => {
  if (val === 'cancel') isOpenAlertPopup.value = false
}

const isVerify = ref<boolean>(false)
const isGenerate = ref<boolean>(false)

const genertate = async () => {
  isVerify.value = true
  isGenerate.value = true
  await tumblebug.generateCode()

  setTimeout(() => {
    isGenerate.value = false
    tumblebug.changeCurTabIdx(6)
  }, 1500)
}

</script>

<style scoped>
.spinner {
  animation: rotator 1.4s linear infinite;
  @apply mr-4 opacity-0 invisible duration-300;
}

.spinner.isGenerate {
  @apply opacity-100 visible;
}

@keyframes rotator {
	0% {
		transform: rotate(0deg);
	}
	100% {
		transform: rotate(270deg);
	}
}

.path {
  @apply stroke-primary origin-center	;
  stroke-dasharray: 187;
  stroke-dashoffset: 0;
  animation: dash 1.4s ease-in-out infinite;
}

@keyframes dash {
  0% {
    stroke-dashoffset: 187;
  }
  50% {
    stroke-dashoffset: 46.75;
    transform: rotate(135deg);
  }
  100% {
    stroke-dashoffset: 187;
    transform: rotate(380deg);
  }
}

</style>
