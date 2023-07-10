<template>
<div class="flex flex-col">
  <div>
    <p class="font-medium leading-6 text-gray-900 text-xl mb-1">其他設定</p>
    <p class="font-normal text-gray-500	text-sm">進階使用設定</p>
  </div>

  <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  <div class="flex items-center w-full">
    <div class="w-1/3">
      <p class="font-medium text-gray-700	text-sm">最大類別數量</p>
      <p class="font-normal text-gray-500	text-sm">
        自動略過超過此數量的欄位
      </p>
    </div>
    <TextInput
      class="w-2/3"
      :defVal="autoML.viewData.maxTypeNum"
      @changed="autoML.setOtherSettingMaxTypeNum"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center w-full">
    <div class="w-1/3">
      <p class="font-medium text-gray-700	text-sm">使用 SMOTE</p>
      <p class="font-normal text-gray-500	text-sm">
        (Synthetic Minority<br />
        Over-sampling Technique)<br />
        比較優秀的資料平衡方式<br />
        但是運算時間較久
      </p>
    </div>
    <Switcher
      class="mr-3"
      :defVal="autoML.viewData.useSmote"
      @changed="autoML.setOtherSettingUseSmote"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center w-full">
    <div class="w-1/3">
      <p class="font-medium text-gray-700	text-sm">輸出變數分佈圖</p>
      <p class="font-normal text-gray-500	text-sm">
        完成訓練後<br />
        在 Jupyter Notebook 上<br />
        顯示分佈圖與 Confusion Matrix
      </p>
    </div>
    <Switcher
      class="mr-3"
      :defVal="autoML.viewData.isOutputVariableDistribution"
      @changed="autoML.setOtherSettingIsOutputVariableDistribution"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center w-full">
    <div class="w-1/3">
      <p class="font-medium text-gray-700	text-sm">MML Spark Jar<br />Package 名稱</p>
      <p class="font-normal text-gray-500	text-sm">
        啟用 Spark LightGBM 必須輸入
      </p>
    </div>
    <TextInput
      class="w-2/3"
      :defVal="autoML.viewData.sparkJarPackage"
      @changed="autoML.setOtherSettingSparkJarPackage"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center w-full">
    <div class="w-1/3">
      <p class="font-medium text-gray-700	text-sm">MML Spark Jar<br />Repositories 位置</p>
      <p class="font-normal text-gray-500	text-sm">
        讀取 Jar 儲存庫位置<br />
        可輸入多組，用逗號分開
      </p>
    </div>
    <Textarea
      class="w-2/3"
      :defVal="autoML.viewData.sparkJarRepositories"
      @changed="autoML.setOtherSettingSparkJarRepositories"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>
</div>
</template>

<script lang="ts" setup>
import { TextInput, Textarea, Switcher } from '../../../../../common/frontend/src/components'
import { useAutoMLabStore } from '../../store'

const autoML = useAutoMLabStore()

</script>
