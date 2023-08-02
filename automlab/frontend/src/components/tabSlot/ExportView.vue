<template>
<AlertPopup
  :title="alertPopupTitle"
  :description="alertPopupDescription"
  :isOpen="isOpenAlertPopup"
  @confirm="confirmAlertPopup"
  @cancel="cancelAlertPopup"
/>

<GenerateResult :isOpen="isOpenCodeResult" @isOpen="closeDailog"/>

<div class="flex flex-col">
  <div>
    <p class="font-medium leading-6 text-gray-900 text-lg mb-0.5">程式碼生成</p>
    <p class="font-normal text-gray-500	text-sm">根據您的設定產生 Python 程式碼</p>
  </div>

  <div class="border-2 border-product-500 rounded-full inline-block self-end mb-8 px-0.5 py-0.5">
    <button class="text-base leading-6 font-medium text-white bg-product-800 w-52 rounded-3xl py-3" @click="genertate" 
    data-cy="code-gen-button">產生原始碼</button>
  </div>

  <div class="rounded-lg shadow mb-14">
    <!-- dataSetting -->
    <div class="font-medium leading-6 text-gray-900 text-lg py-5 px-6 border-b-2 border-b-gray-200">資料與標籤</div>
    <div class="py-5 px-6 flex items-center bg-grey-200 flex-col">
      <div class="w-full flex">
        <p class="w-3/6 text-gray-500 text-sm font-medium">訓練資料</p>
        <p class="w-3/6 text-gray-900 text-sm font-normal">{{ viewData.trainingData }}</p>
      </div>
      <div class="w-full flex">
        <p class="w-3/6 text-gray-500 text-sm font-medium">訓練資料隨機切分 8:2 作為測試資料</p>
        <p class="w-3/6 text-gray-900 text-sm font-normal">{{ viewData.isRandomSplitForTestingData }}</p>
      </div>
    </div>
    <div class="py-5 px-6 flex items-center">
      <p class="w-3/6 text-gray-500 text-sm font-medium">測試資料</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal">{{ viewData.testingData }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium">標籤欄位</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal">{{ viewData.labelCol }}</p>
    </div>
    <div class="py-5 px-6 flex items-center">
      <p class="w-3/6 text-gray-500 text-sm font-medium">特徵欄位</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal">{{ viewData.includedFeatures }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium">排除欄位</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal">{{ viewData.excludedFeatures }}</p>
    </div>
  </div>
  
  <div class="rounded-lg shadow mb-14">
    <!-- modelSetting -->
    <div class="font-medium leading-6 text-gray-900 text-lg py-5 px-6 border-b-2 border-b-gray-200">模型訓練設定</div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium">演算法</p>
      <div class="w-3/6 text-gray-900 text-sm font-normal">
        <template v-for="item in viewData.algorithms">
          <p>• {{ item }}</p>
          <div class="ml-2.5 mb-2" v-if="item === 'LightGBM'">
            <p class="break-all mb-1">- MMLSpark 版本名稱: {{ viewData.sparkJarPackage }}</p>
            <p class="break-all">- MMLSpark 檔案庫位置: {{ viewData.sparkJarRepositories }}</p>
          </div>
        </template>
      </div>
    </div>
    <div class="py-5 px-6 flex items-center">
      <p class="w-3/6 text-gray-500 text-sm font-medium">自動計算幾個世代</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal">{{ viewData.numGenerations }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium">訓練時間上限</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal">{{ viewData.timeout }}</p>
    </div>
    <div class="py-5 px-6 flex items-center">
      <p class="w-3/6 text-gray-500 text-sm font-medium">模型效度標準</p>
      <div class="w-3/6 text-gray-900 text-sm font-normal flex flex-col">
        <p>AUC: {{ viewData.modelPeformanceRequirements.auc }}</p>
        <p>F1: {{ viewData.modelPeformanceRequirements.f1 }}</p>
        <p>Recall: {{ viewData.modelPeformanceRequirements.recall }}</p>
        <p>Precision: {{ viewData.modelPeformanceRequirements.precision }}</p>
        <p>ACC: {{ viewData.modelPeformanceRequirements.acc }}</p>
      </div>
    </div>
  </div>

  <div class="rounded-lg shadow">
    <!-- otherSetting -->
    <div class="font-medium leading-6 text-gray-900 text-lg py-5 px-6 border-b-2 border-b-gray-200">其他設定</div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium">最大類別數量</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal">{{ viewData.maxNumCategories }}</p>
    </div>
    <div class="py-5 px-6 flex items-center">
      <p class="w-3/6 text-gray-500 text-sm font-medium">使用SMOTE</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal">{{ viewData.useSmote }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium">輸出變數分佈圖</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal">{{ viewData.isOutputVariableDistribution }}</p>
    </div>
    <div class="py-5 px-6 flex items-center">
      <p class="w-3/6 text-gray-500 text-sm font-medium">MML Spark Jar Package</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal">{{ viewData.sparkJarPackage }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium">MML Spark Jar Repostitory</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal">{{ viewData.sparkJarRepositories}}</p>
    </div>
  </div>
</div>
</template>

<script lang="ts" setup>
import { ref, computed, watch, toRefs } from 'vue'
import { useAutoMLabStore } from '../../store'
import { AlertPopup } from '../../../../../common/frontend/src/components'
import GenerateResult from '../GenerateResult.vue'

const autoML = useAutoMLabStore()
const viewData = computed(() => autoML.viewData)

// codePopup
const isOpenCodeResult = ref<boolean>(false)
const closeDailog = (val: boolean) => isOpenCodeResult.value = val

// alertPopup
const getGenerateFailRes = computed(() => autoML.generateCodeFailRes)
const { title, content } = toRefs(getGenerateFailRes.value)

const isOpenAlertPopup = ref<boolean>(false)
const alertPopupTitle = ref<string>("")
const alertPopupDescription = ref<string>("")

const confirmAlertPopup = () => isOpenAlertPopup.value = false
const cancelAlertPopup = () => isOpenAlertPopup.value = false

watch(getGenerateFailRes, (val) => {
  if (val) {
    alertPopupTitle.value = title.value
    alertPopupDescription.value = content.value
  }
}, { deep: true })

const genertate = async () => {
  await autoML.generateCode()
  autoML.isGenerateCodeSuccess
    ? isOpenCodeResult.value = true
    : isOpenAlertPopup.value = true
}

</script>
