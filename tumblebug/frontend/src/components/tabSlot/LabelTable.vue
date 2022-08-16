<template>
<div class="labelTableWrapper">
  <div class="configBlock">
    <div class="inputGroup">
      <Textarea
        :config="tableNameConfig"
        :isDisabled="tableNameDisabled"
        :defVal="tableName"
        @changed="tumblebug.setLabelTableName"
        @isError="tumblebug.setLabelTableNameError"
      >
        <template #hint>
          <ToolTips>
            <template #tooltip>
              完整的資料表名稱，當系統存在多個資料庫時，名稱必須包含資料庫名
            </template>
          </ToolTips>
        </template>
      </Textarea>
    </div>
    <div class="inputGroup">
      <Textarea
        :config="colNameConfig"
        :isDisabled="colNameDisabled"
        :defVal="colName"
        @changed="tumblebug.setLabelColName"
        @isError="tumblebug.setLabelColNameError"
      >
        <template #hint>
          <ToolTips>
            <template #tooltip>
              Id 欄位用於 join 其他資料表
            </template>
          </ToolTips>
        </template>
      </Textarea>
    </div>
    <div class="inputGroup">
      <Textarea
        :config="timeColNameConfig"
        :isDisabled="timeColNameDisabled"
        :defVal="timeColName"
        @changed="tumblebug.setLabelTimeColName"
        @isError="tumblebug.setLabelTimeColNameError"
      >
        <template #hint>
          <ToolTips>
            <template #tooltip>
              empty
            </template>
          </ToolTips>
        </template>
      </Textarea>
    </div>
  </div>
  <div class="configBlock mx-12">
    <div class="inputGroup">
      <Textarea
        :config="labelColNameConfig"
        :isDisabled="labelColNameDisabled"
        :defVal="labelColName"
        @changed="tumblebug.setLabelFieldName"
        @isError="tumblebug.setLabelFieldNameError"
      >
        <template #hint>
          <ToolTips>
            <template #tooltip>
              empty
            </template>
          </ToolTips>
        </template>
      </Textarea>
    </div>
    <div class="numberInputGroup">
      <div class="groupTitle">
        <h3>針對特徵篩選資料表的抽樣比率</h3>
        <ToolTips>
          <template #tooltip>
            <p>應設定為 0 至 1 的浮點數值，設定為 1 則不抽樣。 </p>
          </template>
        </ToolTips>
      </div>
      <NumberInput
        :config="rateConfig"
        :isDisabled="rateDisabled"
        :defVal="rate"
        @changed="tumblebug.setLabelRate"
        @isError="tumblebug.setLabelRateError"
      />
    </div>
    <div class="numberInputGroup">
      <div class="groupTitle">
        <p>正樣本進行抽樣比率</p>
        <ToolTips>
          <template #tooltip>
            <p class="break-normal">應設定為 0 至 0.5 的 float 值，設定為 None 則不抽樣。 
              <p>分類問題中，通常正樣本比率會低於負樣本，即所謂資料不平衡(Imbalanced Data)問題。當正樣本比率過低，可能造成搜尋出的特徵較不具代表性，使用可以視情況調整</p></p>
          </template>
        </ToolTips>
      </div>
      <NumberInput
        :config="positiveRateConfig"
        :isDisabled="positiveRateDisabled"
        :defVal="positiveRate"
        @changed="tumblebug.setLabelPositiveRate"
        @isError="tumblebug.setLabelPositiveRateError"
      />
    </div>
  </div>
  <div class="configDes">
    
      <h2 class="text-xl">Label Table 的意義</h2>
      <p class="text-s text-grey-500">從 Hive 讀取前處理資訊 (Profiling Table)，並依此篩選資料表與欄位。亦可能需要進行前處理補算任務 </p>
      <p class="text-s text-grey-500">從 Hive 讀取特徵蒐集所需資料表 (FeatureTable) 與使用者提供之資料表 (Label Table)，並進行分組、抽樣</p>
    
    
  </div>
</div>

</template>

<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import {
  Textarea,
  NumberInput,
  ToolTips
} from '../../../../../common/frontend/src/components'

import { useTumblebugStore } from '../../store'

const tumblebug = useTumblebugStore()

// name type config
const tableNameConfig = reactive({
  textareaGroupTitle: "標籤資料表的名稱",
  errorText: "請輸入英文、數字、底線符號(_)、點符號(.)",
  placeholder: "例子： vp_bank.tmep_table_abc",
  isRequired: true,
  validator: (val: string) => {
    const verifyPattern = /^(([a-z0-9_.]+, )*)([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    return hasError && len > 0
  }
})

const colNameConfig = reactive({
  textareaGroupTitle: "目標 Id 的欄位名稱",
  errorText: "請輸入英文、數字、底線符號(_)",
  placeholder: "例子: customer_id",
  isRequired: true,
  validator: (val: string) => {
    const verifyPattern = /^(([a-z0-9_.]+, )*)([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    return hasError && len > 0
  }
})

const timeColNameConfig = reactive({
  textareaGroupTitle: "時間欄位名稱",
  errorText: "請輸入英文、數字、底線符號(_)",
  placeholder: "例子: yyyymm",
  isRequired: true,
  validator: (val: string) => {
    const verifyPattern = /^[a-z0-9_]+$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    return hasError && len > 0
  }
})

const labelColNameConfig = reactive({
  textareaGroupTitle: "標籤欄位名稱",
  errorText: "請輸入英文、數字、底線符號(_)",
  placeholder: "例子: y_label",
  isRequired: true,
  validator: (val: string) => {
    const verifyPattern = /^[a-z0-9_]+$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    return hasError && len > 0
  }
})

const tableName = computed(() => tumblebug.viewData.labelTableName)
const colName = computed(() => tumblebug.viewData.labelColName)
const timeColName = computed(() => tumblebug.viewData.labelTimeColName)
const labelColName = computed(() => tumblebug.viewData.labelFieldName)
const rate = computed(() => tumblebug.viewData.labelRate)
const positiveRate = computed(() => tumblebug.viewData.labelPositiveRate)

const tableNameDisabled = ref<boolean>(false)
const colNameDisabled = ref<boolean>(false)
const timeColNameDisabled = ref<boolean>(false)
const labelColNameDisabled = ref<boolean>(false)

// rate type config
const rateConfig = reactive({
  min: 0,
  max: 1,
  step: 0.01,
  isRequired: false
})

const positiveRateConfig = reactive({
  min: 0,
  max: 0.5,
  step: 0.01,
  isRequired: false
})

const rateDisabled = ref<boolean>(false)
const positiveRateDisabled = ref<boolean>(false)

</script>

<style scoped>
.labelTableWrapper {
  min-width: 1540px;
  width: 100%;
  @apply
    flex justify-start items-start
    py-12 px-14;
}

.groupTitle {
  @apply flex justify-start items-center mb-3;
}

.groupTitle > p {
  @apply mr-1;
}

.configDes {
  width: 300px;
}

.inputGroup {
  @apply mb-5;
}

.numberInputGroup {
  @apply mb-9;
}

</style>
