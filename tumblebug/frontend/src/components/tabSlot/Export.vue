<template>
<AlertPopup
  :config="alertPopupConfig"
  :isOpen="isOpenAlertPopup"
  @confirm="alertPopupConfirm"
  @cancel="alertPopupCancel"
/>

<div class="exportWrapper">
  <div class="pageTitle mb-10">所有設定值</div>
  <div class="resultBlocks">
    <div class="resultBlock">
      <div class="resultTitle mb-4">
        <div class="statusIconBox">
          <ExclamationIcon class="icon error" v-if="tabIsError(0) && isVerify" />
          <CheckIcon class="icon check" v-if="!tabIsError(0) && isVerify" />
        </div>
        <p>Spark Configs</p>
      </div>
      <div class="resultContent">
        <p>dynamicalAllocation: {{ dynamicalAllocation }}</p>
        <p :class="{ 'keyError': keyIsError('sparkCpuCoreNum') }">cpuCoreNum: {{ cpuCoreNum }}</p>
        <p :class="{ 'keyError': keyIsError('sparkRamDriver') }">ramDriver: {{ ramDriver }}</p>
        <p :class="{ 'keyError': keyIsError('sparkExecutors') }">executors: {{ executors }}</p>
        <p :class="{ 'keyError': keyIsError('sparkCpuCoreExecutor') }">cpuCoreExecutor: {{ cpuCoreExecutor }}</p>
        <p :class="{ 'keyError': keyIsError('sparkRamExecutor') }">ramExecutor: {{ ramExecutor }}</p>
      </div>
    </div>

    <div class="resultBlock">
      <div class="resultTitle mb-4">
        <div class="statusIconBox">
          <ExclamationIcon class="icon error" v-if="tabIsError(1) && isVerify" />
          <CheckIcon class="icon check" v-if="!tabIsError(1) && isVerify" />
        </div>
        <p>Label Table</p>
      </div>
      <div class="resultContent">
        <p :class="{ 'keyError': keyIsError('labelTableName') }">labelTableName: {{ labelTableName }}</p>
        <p :class="{ 'keyError': keyIsError('labelColName') }">labelIdColName: {{ labelIdColName }}</p>
        <p :class="{ 'keyError': keyIsError('labelTimeColName') }">labelTimeColName: {{ labelTimeColName }}</p>
        <p :class="{ 'keyError': keyIsError('labelFieldName') }">labelColName: {{ labelColName }}</p>
        <p :class="{ 'keyError': keyIsError('labelRate') }">labelRate: {{ labelRate }}</p>
        <p :class="{ 'keyError': keyIsError('labelPositiveRate') }">labelPositiveRate: {{ labelPositiveRate }}</p>
      </div>
    </div>

    <div class="resultBlock">
      <div class="resultTitle mb-4">
        <div class="statusIconBox">
          <ExclamationIcon class="icon error" v-if="tabIsError(2) && isVerify" />
          <CheckIcon class="icon check" v-if="!tabIsError(2) && isVerify" />
        </div>
        <p>Feature Table</p>
      </div>
      <div class="resultContent">
        <p :class="{ 'keyError': keyIsError('featureDatabase') }">database: {{ database }}</p>
        <p :class="{ 'keyError': keyIsError('featureIncluded') }">included: {{ included }}</p>
        <p :class="{ 'keyError': keyIsError('featureExcluded') }">excluded: {{ excluded }}</p>
        <p :class="{ 'keyError': keyIsError('featureMaxNum') }">maxNum: {{ maxNum }}</p>
        <p :class="{ 'keyError': keyIsError('featureDateType') }">dateType: {{ dateType }}</p>
        <p :class="{ 'keyError': keyIsError('featureTimeType') }">timeType: {{ timeType }}</p>
        <p :class="{ 'keyError': keyIsError('featureNumericalType') }">numericalType: {{ numericalType }}</p>
        <p :class="{ 'keyError': keyIsError('featureBooleanType') }">booleanType: {{ booleanType }}</p>
        <p :class="{ 'keyError': keyIsError('featureCategoricalType') }">cateogrical: {{ cateogrical }}</p>
        <p :class="{ 'keyError': keyIsError('featureNumDistinctType') }">numDistinctCount: {{ numDistinctCount }}</p>
        <p :class="{ 'keyError': keyIsError('featureDistinctType') }">distinct: {{ distinct }}</p>
      </div>
    </div>

    <div class="resultBlock">
      <div class="resultTitle mb-4">
        <div class="statusIconBox">
          <ExclamationIcon class="icon error" v-if="tabIsError(3) && isVerify" />
          <CheckIcon class="icon check" v-if="!tabIsError(3) && isVerify" />
        </div>
        <p>Key Table</p>
      </div>
      <div class="resultContent">
        <p :class="{ 'keyError': keyIsError('keyTableName') }">keyTableName: {{ keyTableName }}</p>
        <p :class="{ 'keyError': keyIsError('keyIdCol') }">keyIdCol: {{ keyIdCol }}</p>
        <p :class="{ 'keyError': keyIsError('keyTimeCol') }">keyTimeCol: {{ keyTimeCol }}</p>
      </div>
    </div>
  </div>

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
  </div>
</div>
</template>

<script lang="ts" setup>
import { ref, computed, reactive } from 'vue'
import { useTumblebugStore } from '../../store'
import { ExclamationIcon, CheckIcon } from '@heroicons/vue/solid'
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
const getErrorKeys = computed(() => tumblebug.errors)
const getErrorKeysLen = computed(() => errorKeys.length)
const getErrorTableIndices = computed(() => tumblebug.errorTableIndices)

const tabIsError = (idx: number) => getErrorTableIndices.value.includes(idx)
const keyIsError = (target: string) => errorKeys.includes(target)

const handleErrorKey = () => {
  errorKeys.length = 0

  for (const [key, value] of Object.entries(getErrorKeys.value)) {
    if (value.isError) errorKeys.push(key)
  }
}

const handleErrorTab = () => {
  getErrorTableIndices.value.length = 0

  if (getErrorKeysLen.value === 0) {
    tumblebug.clearErrorTableIndices()
    return
  }

  const sparkHasErrorPattern = /spark[a-z]+/gi
  const labelHasErrorPattern = /label[a-z]+/gi
  const featureHasErrorPattern = /feature[a-z]+/gi
  const keyHasErrorPattern = /key[a-z]+/gi

  errorKeys.forEach(item => {
    if (sparkHasErrorPattern.test(item)) tumblebug.setErrorTableIndex(0)
    if (labelHasErrorPattern.test(item)) tumblebug.setErrorTableIndex(1)
    if (featureHasErrorPattern.test(item)) tumblebug.setErrorTableIndex(2)
    if (keyHasErrorPattern.test(item)) tumblebug.setErrorTableIndex(3)
  })
}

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
  await handleErrorKey()
  await handleErrorTab()

  if (getErrorKeysLen.value > 0) {
    isOpenAlertPopup.value = true
    return
  }

  isGenerate.value = true
  await tumblebug.generateCode()

  setTimeout(() => {
    isGenerate.value = false
    tumblebug.changeCurTabIdx(6)
  }, 1500)
}

</script>

<style scoped>
.exportWrapper {
  min-width: 1540px;
  width: 100%;
  @apply py-12 px-14 flex flex-col;
}

.pageTitle, .resultTitle {
  @apply text-2xl font-medium relative;
}

.resultBlocks {
  @apply flex justify-between w-9/12;
}

.generateBtnGroup {
  @apply
    flex justify-center items-center
    self-end;
}

.gererateBtn {
  @apply
    px-20 py-3 bg-white text-black
    border-2 border-black inline-block
    hover:bg-black hover:text-white
    duration-150;
}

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

.keyError {
  @apply text-alert duration-300;
}

.icon {
  @apply absolute top-1/2 -translate-y-1/2;
}
.icon.error {
  @apply w-6 h-6 text-alert -left-8;
}

.icon.check {
  color: #00EC00;
  @apply w-8 h-8 -left-10;
}

</style>
