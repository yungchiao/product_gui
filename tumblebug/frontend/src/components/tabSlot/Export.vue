<template>
<AlertPopup
  :title="alertPopupTitle"
  :description="alertPopupDescription"
  :isOpen="isOpenAlertPopup"
  @confirm="alertPopupConfirm"
  @cancel="alertPopupCancel"
/>

<Code :isOpen="isOpenCodeResult" @isOpen="closeDailog" @trigger-save="onTriggerSave"/>
<SaveDocDialog 
  :isOpen="isOpenSaveDoc" 
  :doc-id="tumblebug.sourceCodeId"
  @isOpen="closeDailog" 
  @close="isOpenSaveDoc = false"
  @navigate-to-list="$router.push('/main/project')"/>

<div class="flex flex-col">
  <div>
    <p class="font-medium leading-6 text-gray-900 text-lg mb-0.5">根據您的設定輸出 Tumblebug 原始碼</p>
    <p class="font-normal text-gray-500	text-sm">這裡可以檢視您的所有設定</p>
  </div>

  <div class="border-2 border-product-500 rounded-full inline-block self-end mb-8 px-0.5 py-0.5">
    <button class="text-base leading-6 font-medium text-white bg-product-800 w-52 rounded-3xl py-3" @click="genertate" 
    data-cy="code-gen-button">產生原始碼</button>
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
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.sparkCpuCoreNum.isError }">主節點 CPU 核心數量</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.sparkCpuCoreNum.isError }">{{ cpuCoreNum }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.sparkRamDriver.isError }">主節點 記憶體 大小</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.sparkRamDriver.isError }">{{ ramDriver }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.sparkMasterUrl.isError }">Master URL</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.sparkMasterUrl.isError }">{{ masterUrl }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.sparkExecutors.isError }">分散節點數量</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.sparkExecutors.isError }">{{ executors }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.sparkCpuCoreExecutor.isError }">分散節點 CPU 核心數量</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.sparkCpuCoreExecutor.isError }">{{ cpuCoreExecutor }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.sparkRamExecutor.isError }">分散節點 記憶體 大小</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.sparkRamExecutor.isError }">{{ ramExecutor }}</p>
    </div>
  </div>

  <!-- labelTable && keyTable -->
  <div class="rounded-lg shadow mb-14">
    <div class="font-medium leading-6 text-gray-900 text-lg py-5 px-6 border-b-2 border-b-gray-200">2.資料標籤</div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <!-- FIX ME: 所有keyError的alert顏色切換都沒有被覆蓋 -->
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.labelTableName.isError }">標籤資料表的名稱</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.labelTableName.isError }">{{ labelTableName }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.labelColName.isError }">目標 ID 欄位的名稱</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.labelColName.isError }">{{ labelIdColName }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.labelTimeColName.isError }">資料時間區間欄位的名稱</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.labelTimeColName.isError }">{{ labelTimeColName }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.labelFieldName.isError }">標籤欄位的名稱</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.labelFieldName.isError }">{{ labelColName }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.labelRate.isError }">特徵資料篩選抽樣比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.labelRate.isError }">{{ labelRate }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.labelPositiveRate.isError }">正樣本抽樣比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.labelPositiveRate.isError }">{{ labelPositiveRate }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.keyTableName.isError }">keyTable完整資料表的名稱</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.keyTableName.isError }">{{ keyTableName }}</p>
    </div>
  </div>

  <div class="range rounded-lg shadow mb-14">
    <div class="font-medium leading-6 text-gray-900 text-lg py-5 px-6 border-b-2 border-b-gray-200">3.特徵模型輸出位置</div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.modelOutputPath.isError }">輸出目錄路徑</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.featureDatabase.isError }">{{ modelOutputPath }}</p>
    </div>
  </div>

  <!-- featureTable -->
  <div class="range rounded-lg shadow mb-14">
    <div class="font-medium leading-6 text-gray-900 text-lg py-5 px-6 border-b-2 border-b-gray-200">4.特徵搜尋範圍</div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <!-- FIX ME: 所有keyError的alert顏色切換都沒有被覆蓋 -->
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.featureDatabase.isError }">要搜尋的資料庫</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.featureDatabase.isError }">{{ database }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.featureIncluded.isError }">要搜尋的資料表</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.featureIncluded.isError }">{{ included }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.featureExcluded.isError }">不要搜尋的資料表</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.featureExcluded.isError }">{{ excluded }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.featureMaxNum.isError }">分散運行時，每組最大資料表數</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.featureMaxNum.isError }">{{ maxNum }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.featureDateType.isError }">日期資料 空值比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.featureDateType.isError }">{{ dateType }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.featureTimeType.isError }">時間資料 空值比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.featureTimeType.isError }">{{ timeType }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.featureNumericalType.isError }">數值資料 空值比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.featureNumericalType.isError }">{{ numericalType }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.featureBooleanType.isError }">布林資料 空值比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.featureBooleanType.isError }">{{ booleanType }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.featureCategoricalType.isError }">類別資料 空值比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.featureCategoricalType.isError }">{{ cateogrical }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.featureCategoricalDistinctCount.isError }">類別資料 最大相異值數量</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.featureCategoricalDistinctCount.isError }">{{ numDistinctCount }}</p>
    </div>
    <div class="py-5 px-6 flex items-center bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.featureCategoricalDistinctRate.isError }">類別資料 最大相異值比率</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.featureCategoricalDistinctRate.isError }">{{ distinct }}</p>
    </div>
  </div>

  <!-- profiling -->
  <div class="range rounded-lg shadow">
    <div class="font-medium leading-6 text-gray-900 text-lg py-5 px-6 border-b-2 border-b-gray-200">5.資料彙整</div>
    <div class="py-5 px-6 flex items-center duration-300 bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.profilingIsEnabled.isError }">是否採用彙整資料表</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.profilingIsEnabled.isError }">{{ profilingIsEnabled }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.profilingOutputDbName.isError }">輸出資料庫名稱</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.profilingOutputDbName.isError }">{{ profilingOutputDbName }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300 bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.profilingTablePrefix.isError }">資料表前綴</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.profilingTablePrefix.isError }">{{ profilingTablePrefix }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.profilingOutputTableSuffix.isError }">輸出資料表後綴</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.profilingOutputTableSuffix.isError }">{{ profilingOutputTableSuffix }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300 bg-grey-200">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.profilingIsCollectinNewProfiles.isError }">運算時收集新的統計指標資料</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.profilingIsCollectinNewProfiles.isError }">{{ profilingIsCollectinNewProfiles }}</p>
    </div>
    <div class="py-5 px-6 flex items-center duration-300">
      <p class="w-3/6 text-gray-500 text-sm font-medium" :class="{ 'text-alert': tumblebug.errors.profilingRefTables.isError }">可參照的彙整表</p>
      <p class="w-3/6 text-gray-900 text-sm font-normal" :class="{ 'text-alert': tumblebug.errors.profilingRefTables.isError }">{{ profilingRefTables }}</p>
    </div>
  </div>
</div>

</template>

<script lang="ts" setup>
import { ref, computed, toRefs, watch } from 'vue'
import { useTumblebugStore } from '../../store'
import { AlertPopup } from '../../../../../common/frontend/src/components'
import { Code } from '../tabSlot'
import SaveDocDialog from './SaveDocDialog.vue'

// use tumblebug store
const tumblebug = useTumblebugStore()
const isOpenSaveDoc = ref<boolean>(false)
const onTriggerSave = (evt:unknown) => isOpenSaveDoc.value = true ;



// spark
const dynamicalAllocation = computed(() => tumblebug.viewData.sparkDynamicalAllocation)
const cpuCoreNum = computed(() => tumblebug.viewData.sparkCpuCoreNum)
const ramDriver = computed(() => tumblebug.viewData.sparkRamDriver)
const masterUrl = computed(() => tumblebug.viewData.sparkMasterUrl)
const executors = computed(() => tumblebug.viewData.sparkExecutors)
const cpuCoreExecutor = computed(() => tumblebug.viewData.sparkCpuCoreExecutor)
const ramExecutor = computed(() => tumblebug.viewData.sparkRamExecutor)

// labelTable
const labelTableName = computed(() => tumblebug.viewData.labelTableName)
const labelIdColName = computed(() => tumblebug.viewData.labelTargetColumnName)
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
const distinct = computed(() => tumblebug.viewData.featureDistinctRate)
const modelOutputPath = computed( () => { return tumblebug.viewData.modelOutputPath == "" ?  "未指定" : tumblebug.viewData.modelOutputPath } )

// keyTable
const keyTableName = computed(() => tumblebug.viewData.keyTableName)
const keyIdCol = computed(() => tumblebug.viewData.keyIdCol)
const keyTimeCol = computed(() => tumblebug.viewData.keyTimeCol)

// profiling
const profilingIsEnabled = computed(() => tumblebug.viewData.profilingIsEnabled)
const profilingOutputDbName = computed(() => tumblebug.viewData.profilingOutputDbName)
const profilingTablePrefix = computed(() => tumblebug.viewData.profilingTablePrefix)
const profilingOutputTableSuffix = computed(() => tumblebug.viewData.profilingOutputTableSuffix)
const profilingIsCollectinNewProfiles = computed(() => tumblebug.viewData.profilingIsCollectinNewProfiles)
const profilingRefTables = computed(() => tumblebug.viewData.profilingRefTables)

// codePopup
const isOpenCodeResult = ref<boolean>(false)
const closeDailog = (val: boolean) => isOpenCodeResult.value = val

// alertPopup
const getGenerateFailRes = computed(() => tumblebug.generateCodeFailRes)
const { title, content } = toRefs(getGenerateFailRes.value)

const isOpenAlertPopup = ref<boolean>(false)
const alertPopupTitle = ref<string>("")
const alertPopupDescription = ref<string>("")

const alertPopupConfirm = (val: string) => {
  isOpenAlertPopup.value = false
}
const alertPopupCancel = (val: string) => {
  isOpenAlertPopup.value = false
}

watch(getGenerateFailRes, (val) => {
  if (val) {
    alertPopupTitle.value = title.value
    alertPopupDescription.value = content.value
  }
}, { deep: true })

// generate
const isGerenateCodeSucess = computed(() => tumblebug.isGenerateCodeSuccess)

const genertate = async () => {
  await tumblebug.generateCode()
  isGerenateCodeSucess.value
    ? isOpenCodeResult.value = true
    : isOpenAlertPopup.value = true
}

</script>
