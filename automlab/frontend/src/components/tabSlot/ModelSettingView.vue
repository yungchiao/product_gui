<template>
<div class="flex flex-col">
  <div>
    <p class="font-medium leading-6 text-gray-900 text-xl mb-1">模型訓練設定</p>
    <p class="font-normal text-gray-500	text-sm">使用演算法，訓練次數和時間使用上限，以及，模型的效能目標</p>
  </div>

  <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  <div class="flex items-center w-full">
    <div class="w-1/3">
      <p class="font-medium text-gray-700	text-sm"><Required/> 演算法</p>
      <p class="font-normal text-gray-500	text-sm">至少一個</p>
    </div>
    <div class="flex flex-col w-2/3">
      <div class="flex flex-col" v-for="(item, idx) in mainStore.modelSettingAlgorithms">
        <div class="flex">
          <Checkbox
            class="text-sm"
            :class="[idx < mainStore.modelSettingAlgorithms.length - 1 ? 'mb-5' : '']"
            :name="item.name"
            :labelName="item.labelName"
            :defVal="item.isChecked"
            checkedColor="bg-sky-600"
            @changed="mainStore.setModelSettingAlgorithms"
          />
          <p v-if="item.name === 'LightGBM'" class="text-gray-500 text-sm">(*您必須要具備 mmlSpark 套件)</p>
        </div>
        <div v-if="item.name === 'LightGBM' && item.isChecked" class="ml-5 mb-3">
          <div class="mb-3">
            <p class="text-sm text-gray-500 font-medium mb-2.5">MMLSpark 版本名稱</p>
            <div>
              <input type="text" 
                name="mmlsparkversion" 
                id="mmlsparkversion" 
                class="block w-full rounded-md border-0 py-1.5 px-2 text-gray-700 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-1 focus:ring-inset focus:ring-product-600 sm:text-sm sm:leading-6" 
                placeholder="MMLSpark 版號"
                :value="mainStore.viewData.sparkJarPackage"
                @input="event => mainStore.setSparkJarPackage( (event.target as HTMLInputElement)?.value)"
                 />
            </div>
          </div>
          <div>
            <p class="text-sm text-gray-500 font-medium mb-2.5">MMLSpark 檔案庫位置</p>
            <Textarea
              class="w-full"
              :defVal="mainStore.viewData.sparkJarRepositories"
              @changed="mainStore.setSparkJarRepositories"
            />
          </div>
        </div>
      </div>
      <p
        class="text-alert text-xs mt-4"
        v-if="mainStore.viewData.algorithms.length === 0"
      >請至少選擇一個演算法</p>
    </div>
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center w-full">
    <div class="w-1/3">
      <p class="font-medium text-gray-700	text-sm">進行幾個世代</p>
      <p class="font-normal text-gray-500	text-sm">
        最少一次<br />
        一個世代會用所有演算法各訓練一次
      </p>
    </div>
    <TextInput
      class="w-2/3"
      :defVal="mainStore.viewData.numGenerations"
      @changed="mainStore.setModelSettingNumGenerations"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center w-full">
    <div class="w-1/3">
      <p class="font-medium text-gray-700	text-sm">訓練時間上限</p>
      <p class="font-normal text-gray-500	text-sm">
        超過時間，會強制停止訓練<br />
        並回傳當前最好的模型結果
      </p>
    </div>
    <TextInput
      class="w-2/3"
      :defVal="mainStore.viewData.timeout"
      :isError="mainStore.errors.timeout.isError"
      :errorMessage="mainStore.errors.timeout.errorRes"
      :placeholder="MAX_TIMEOUT"
      @changed="mainStore.setModelSettingTimeout"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center w-full">
    <div class="w-1/3">
      <p class="font-medium text-gray-700	text-sm">模型效度標準</p>
      <p class="font-normal text-gray-500	text-sm">
        設定訓練成功與否的標準<br />
        如輸入 0 表示不設標準
      </p>
    </div>
    <div class="w-2/3">
      <div class="flex mb-5">
        <p class="w-1/4 text-sm text-gray-700">AUC</p>
        <TextInput
          class="w-1/4"
          :defVal="mainStore.viewData.modelPeformanceRequirements.auc"
          @changed="mainStore.setModelSettingModelPeformanceRequirementsAUC"
        />
      </div>
      <div class="flex mb-5">
        <p class="w-1/4 text-sm text-gray-700">F1</p>
        <TextInput
          class="w-1/4"
          :defVal="mainStore.viewData.modelPeformanceRequirements.f1"
          @changed="mainStore.setModelSettingModelPeformanceRequirementsF1"
        />
      </div>
      <div class="flex mb-5">
        <p class="w-1/4 text-sm text-gray-700">Recall</p>
        <TextInput
          class="w-1/4"
          :defVal="mainStore.viewData.modelPeformanceRequirements.recall"
          @changed="mainStore.setModelSettingModelPeformanceRequirementsRecall"
        />
      </div>
      <div class="flex mb-5">
        <p class="w-1/4 text-sm text-gray-700">Precision</p>
        <TextInput
          class="w-1/4"
          :defVal="mainStore.viewData.modelPeformanceRequirements.precision"
          @changed="mainStore.setModelSettingModelPeformanceRequirementsPrecision"
        />
      </div>
      <div class="flex">
        <p class="w-1/4 text-sm text-gray-700">ACC</p>
        <TextInput
          class="w-1/4"
          :defVal="mainStore.viewData.modelPeformanceRequirements.acc"
          @changed="mainStore.setModelSettingModelPeformanceRequirementsACC"
        />
      </div>
    </div>
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>
</div>
</template>

<script lang="ts" setup>
import { TextInput, Checkbox, Textarea } from '../../../../../common/frontend/src/components'
import { useAutoMLabStore, MAX_TIMEOUT } from '../../store/index'
import Required from '../Required.vue'

const mainStore = useAutoMLabStore()

</script>
