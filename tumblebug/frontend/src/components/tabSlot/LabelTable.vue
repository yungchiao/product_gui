<template>
<div class="flex flex-col">
  <div class="mb-16">
    <p class="font-medium leading-6 text-gray-900 text-xl mb-1">資料標籤設定與您的聚合資料表</p>
    <p class="font-normal text-gray-500	text-sm">根據專案的需求，您需要準備一個具有標籤的資料表，Tumblebug 會根據您的標籤<br />搜尋茫茫資料海和聚合最後的客戶資料</p>
  </div>

  <!-- 資料標籤設定 -->
  <div class="mb-24">
    <div>
      <p class="font-medium leading-6 text-gray-900 text-lg mb-1">資料標籤設定</p>
      <p class="font-normal text-gray-500	text-sm">根據您要解決的「二分類」問題，設定資料表的位置給 Tumblebug 吧！</p>
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm"><BookmarkAltIcon class="w-4 h-4 inline text-product-500"/> 標籤資料表的名稱 </p>
        <p class="font-normal text-gray-500	text-sm">環境中資料表的全名，需要包含資料庫的名字</p>
      </div>
      <Textarea
        :config="featureTableNameConfig"
        :isDisabled="featureTableNameDisabled"
        :defVal="tumblebug.viewData.labelTableName"
        @changed="tumblebug.setLabelTableName"
        :errorMessage="tumblebug.errors.labelTableName.errorRes"
        :isError="tumblebug.errors.labelTableName.isError"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5"><BookmarkAltIcon class="w-4 h-4 inline text-product-500"/> 標籤欄位的名稱</p>
        <p class="font-normal text-gray-500	text-sm">目標資料集的標籤欄位，例如：”label”。欄位應只有 0 或 1 數值</p>
      </div>
      <Textarea
        :config="featureLabelColNameConfig"
        :isDisabled="featureLabelColNameDisabled"
        :defVal="tumblebug.viewData.labelFieldName"
        @changed="tumblebug.setLabelFieldName"
        :isError="tumblebug.errors.labelFieldName.isError"
        :errorMessage="tumblebug.errors.labelFieldName.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5"><BookmarkAltIcon class="w-4 h-4 inline text-product-500"/> 目標 ID 欄位名稱</p>
        <p class="font-normal text-gray-500	text-sm">蒐集資料需要的 id 欄位名稱，將以此欄位 join 資料，可為一個或多個， 例如：[“id_1”, “id_2”]。注意 Tumblebug 只會蒐集具有使用者設定 之 id 欄位的資料表
          用於聚合各種特中資料比的主要鍵之名稱，例如 customer_id 常用於銀行客戶的專案</p>
      </div>
      <Textarea
        :config="featureColNameConfig"
        :isDisabled="featureColNameDisabled"
        :defVal="tumblebug.viewData.labelTargetColumnName"
        @changed="tumblebug.setLabelTargetColumnName"
        :isError="tumblebug.errors.labelTargetColName.isError"
        :errorMessage="tumblebug.errors.labelTargetColName.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5"><BookmarkAltIcon class="w-4 h-4 inline text-product-500"/> 資料時間區間欄位的名稱</p>
        <p class="font-normal text-gray-500	text-sm">目標資料集標註時間區間 (partition) 的欄位名稱。例如：”yyyymm”</p>
      </div>
      <Textarea
        :config="featureTimeColNameConfig"
        :isDisabled="featureTimeColNameDisabled"
        :defVal="tumblebug.viewData.labelTimeColName"
        @changed="tumblebug.setLabelTimeColName"
        :isError="tumblebug.errors.labelTimeColName.isError"
        :errorMessage="tumblebug.errors.labelTimeColName.errorRes"
      />
    </div>

    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5">特徵資料篩選抽樣比率</p>
        <p class="font-normal text-gray-500	text-sm">針對特徵篩選資料表的抽樣比率，範圍介於 (0, 1]，設定為 1 則不抽樣。 當資料量較大時，
          通常會使用抽樣，使 Tumblebug 大幅加速</p>
      </div>
      <NumberInput
        :config="featureRateConfig"
        :isDisabled="featureRateDisabled"
        :defVal="tumblebug.viewData.labelRate"
        @changed="tumblebug.setLabelRate"
        @isError="tumblebug.setLabelRateError"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5">正樣本抽樣比率</p>
        <p class="font-normal text-gray-500	text-sm">遇到資料不平衡 (Imbalanced Data) 問題時，可以針對特徵篩選資料表的
          正樣本進行抽樣(或重複抽樣)，使正樣本比率達到目標設定。應設定為 0 至 0.5，設定為 0 則不抽樣。</p>
      </div>
      <NumberInput
        :config="featurePositiveRateConfig"
        :isDisabled="featurePositiveRateDisabled"
        :defVal="tumblebug.viewData.labelPositiveRate"
        @changed="tumblebug.setLabelPositiveRate"
        @isError="tumblebug.setLabelPositiveRateError"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  </div>

  <!-- 特徵資料聚合設定 -->
  <div>
    <div>
      <p class="font-medium leading-6 text-gray-900  text-lg mb-1">特徵資料聚合設定</p>
      <p class="font-normal text-gray-500	text-sm">資料主鍵用於關聯所有重要的特徵資料集</p>
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5"><BookmarkAltIcon class="w-4 h-4 inline text-product-500"/> 完整資料表名稱</p>
        <p class="font-normal text-gray-500	text-sm">進行特徵產表的目標資料表，須包含 DB 名稱。例如： ‘db1.my_table’。跟 Label Table 的設定相同</p>
      </div>
      <Textarea
        :config="keyTableNameConfig"
        :isDisabled="keyTableNameDisabled"
        :defVal="tumblebug.viewData.keyTableName"
        @changed="tumblebug.setKeyTableName"
        :isError="tumblebug.errors.keyTableName.isError"
        :errorMessage="tumblebug.errors.keyTableName.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5"><BookmarkAltIcon class="w-4 h-4 inline text-product-500"/> 目標 ID 欄位名稱</p>
        <p class="font-normal text-gray-500	text-sm">蒐集資料需要的 id 欄位名稱，將以此欄位 join 資料，可為一個或多個， 例如：[“id_1”, “id_2”]。跟 Label Table 的設定相同</p>
      </div>
      <Textarea
        :config="keyIdColConfig"
        :isDisabled="keyIdColDisabled"
        :defVal="tumblebug.viewData.labelTargetColumnName"
        @changed="tumblebug.setKeyIdCol"
        :isError="tumblebug.errors.keyIdCol.isError"
        :errorMessage="tumblebug.errors.keyIdCol.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5"><BookmarkAltIcon class="w-4 h-4 inline text-product-500"/> 資料時間區間欄位的名稱</p>
        <p class="font-normal text-gray-500	text-sm">目標資料集標註時間區間 (partition) 的欄位名稱。例如：”yyyymm”。跟 Label Table 的設定相同</p>
      </div>
      <Textarea
        :config="keyTimeColConfig"
        :isDisabled="keyTimeColDisabled"
        :defVal="tumblebug.viewData.labelTimeColName"
        @changed="tumblebug.setKeyTimeCol"
        :isError="tumblebug.errors.keyTimeCol.isError"
        :errorMessage="tumblebug.errors.keyTimeCol.errorRes"
      />
    </div>
    <div class="h-0.5 w-full mt-5 bg-grey-200"></div>
  </div>
</div>

</template>

<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import {
  Textarea,
  NumberInput
} from '../../../../../common/frontend/src/components'

import { useTumblebugStore } from '../../store'
import { SunIcon, BookmarkAltIcon } from '@heroicons/vue/outline'


const tumblebug = useTumblebugStore()

// keyTable
const keyTableNameConfig = reactive({
  errorText: { typeError: "請輸入英文、數字、底線符號(_)、點符號(.)" },
  placeholder: "例子: vp_bank.temp123",
  isRequired: true,
  // validator: (val: string) => {
  //   return getValidator("KeyTableName").validate(val).length > 0;
  // }
})

const keyIdColConfig = reactive({
  errorText: { typeError: "請輸入英文、數字、底線符號(_)" },
  placeholder: "例子: customer_id",
  isRequired: true,
  // validator: (val: string) => {
  //   return getValidator("KeyIdCol").validate(val).length > 0;
  // }
})

const keyTimeColConfig = reactive({
  errorText: { typeError: "請輸入英文、數字、底線符號(_)" },
  placeholder: "例子: 202207(yyyymm)",
  isRequired: true,
  // validator: (val: string) => {
  //   return getValidator("KeyTimeCol").validate(val).length > 0;
  // }
})


// FIXME: 統一變數的意義為 isEnabled , true == 可用; false  == 不可用
// 現在這裡是 disabled == true == 不可用. 跟其他地方不統一
const keyTableNameDisabled = ref<boolean>(true) // key table 會綁定 label table.
const keyIdColDisabled = ref<boolean>(true); // key table 會綁定 label table. 
const keyTimeColDisabled = ref<boolean>(true); // key table 會綁定 label table. 

// featureTable
const featureTableNameConfig = reactive({
  errorText: { typeError: "請輸入英文、數字、底線符號(_)、點符號(.)" },
  placeholder: "例子： vp_bank.tmep_table_abc",
  isRequired: true,
  // validator: (val: string) => {
  //   return getValidator("LabelTableName").validate(val).length > 0;
  // }
})

const featureColNameConfig = reactive({
  errorText: { typeError: "請輸入英文、數字、底線符號(_)" },
  placeholder: "例子: customer_id",
  isRequired: true,
  // validator: (val: string) => {
  //   return getValidator("LabelColName").validate(val).length > 0;
  // }
})

const featureTimeColNameConfig = reactive({
  errorText: { typeError: "請輸入英文、數字、底線符號(_)" },
  placeholder: "例子: yyyymm",
  isRequired: true,
  // validator: (val: string) => {
  //   return getValidator("LabelTimeColName").validate(val).length > 0;
  // }
})

const featureLabelColNameConfig = reactive({
  errorText: { typeError: "請輸入英文、數字、底線符號(_)" },
  placeholder: "例子: y_label",
  isRequired: true,
  // validator: (val: string) => {
  //   return getValidator("LabelFieldName").validate(val).length > 0;
  // }
})

// const featureTableName = computed(() => tumblebug.viewData.labelTableName)
// const featureColName = computed(() => tumblebug.viewData.labelTargetColumnName)
// const featureTimeColName = computed(() => tumblebug.viewData.labelTimeColName)
// const featureLabelColName = computed(() => tumblebug.viewData.labelFieldName)
// const featureRate = computed(() => tumblebug.viewData.labelRate)
// const featurePositiveRate = computed(() => tumblebug.viewData.labelPositiveRate)

const featureTableNameDisabled = ref<boolean>(false)
const featureColNameDisabled = ref<boolean>(false)
const featureTimeColNameDisabled = ref<boolean>(false)
const featureLabelColNameDisabled = ref<boolean>(false)

const featureRateConfig = reactive({
  min: 0,
  max: 1,
  step: 0.01,
  isRequired: false
})

const featurePositiveRateConfig = reactive({
  min: 0,
  max: 0.5,
  step: 0.01,
  isRequired: false
})

const featureRateDisabled = ref<boolean>(false)
const featurePositiveRateDisabled = ref<boolean>(false)

</script>
