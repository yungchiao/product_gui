<template>
<div class="flex flex-col">
  <div>
    <p class="font-medium leading-6 text-gray-900 text-xl mb-1">資料與標籤</p>
    <p class="font-normal text-gray-500	text-sm">設定您的訓練資料和預測標籤; 請注意標籤資料是 1 或 0</p>
  </div>

  <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  <div class="flex items-center w-full">
    <div class="w-1/3">
      <p class="font-medium text-gray-700	text-sm"><Required/> 訓練資料</p>
      <p class="font-normal text-gray-500	text-sm">可輸入 SQL, 資料表名稱</p>
    </div>
    <div class="w-2/3">
      <Textarea
        class="w-full mb-1"
        :defVal="mainStore.viewData.trainingData"
        :isError="mainStore.errors.trainingData.isError"
        :errorMessage="mainStore.errors.trainingData.errorRes"
        :placeholder="traindDataPlaceholder"
        @changed="mainStore.setDataSettingTrainingData"
      />
      <div class="flex items-center">
        <Switcher
          class="mr-3"
          :defVal="mainStore.viewData.isRandomSplitForTestingData"
          @changed="mainStore.setDataSettingSplitForTestingData"
        />
        <p class="text-gray-600 text-sm">訓練資料隨機切分 8:2 作為測試資料</p>
      </div>
    </div>
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center w-full">
    <div class="w-1/3">
      <p class="font-medium text-gray-700	text-sm">測試資料</p>
      <p class="font-normal text-gray-500	text-sm">可輸入 SQL, 資料表名稱</p>
    </div>

    <div class="w-2/3">
      <Textarea
        class="w-full"
        :defVal="mainStore.viewData.testingData"
        :isEnabled="!mainStore.viewData.isRandomSplitForTestingData"
        @changed="mainStore.setDataSettingTestData"
      />
    </div>
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center w-full">
    <div class="w-1/3">
      <p class="font-medium text-gray-700	text-sm"><Required /> 標籤欄位</p>
      <p class="font-normal text-gray-500	text-sm">
        標籤欄位的名字<br />
        資料需要 1 或 0
      </p>
    </div>
    <TextInput
      class="w-2/3"
      :defVal="mainStore.viewData.labelCol"
      :isError="mainStore.errors.labelCol.isError"
      :errorMessage="mainStore.errors.labelCol.errorRes"
      :placeholder="labelColPlaceholder"
      @changed="mainStore.setDataSettingLabelColData"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center w-full">
    <div class="w-1/3">
      <p class="font-medium text-gray-700	text-sm">指定特徵</p>
      <p class="font-normal text-gray-500	text-sm">
        只挑選特定欄位訓練<br />
        如果不填代表全部特徵都會用到
      </p>
    </div>
    <Textarea
      class="w-2/3"
      :defVal="mainStore.viewData.includedFeatures"
      :placeholder="includedFeaturesPlaceholder"
      @changed="mainStore.setDataSettingIncludedFeatures"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center w-full">
    <div class="w-1/3">
      <p class="font-medium text-gray-700	text-sm">排除特徵</p>
      <p class="font-normal text-gray-500	text-sm">特定欄位不要進入訓練</p>
    </div>
    <Textarea
      class="w-2/3"
      :defVal="mainStore.viewData.excludedFeatures"
      :placeholder="excludedFeaturesPlaceholder"
      @changed="mainStore.setDataSettingExcludedFeatures"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>
</div>
</template>

<script lang="ts" setup>
import { TextInput, Textarea, Switcher } from '../../../../../common/frontend/src/components'
import { useAutoMLabStore } from '../../store'
import Required from '../Required.vue'

const mainStore = useAutoMLabStore()

const traindDataPlaceholder = "例子: SELECT label, customer_id, age, balance FROM table1"
const labelColPlaceholder = "label"
const includedFeaturesPlaceholder = "例子:  foo, bar, abc, ded"
const excludedFeaturesPlaceholder = "例子: column1, col2"

</script>
