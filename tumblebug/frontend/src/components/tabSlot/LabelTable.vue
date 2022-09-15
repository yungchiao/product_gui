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

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm"><Required/> 標籤資料表的名稱 </p>
        <p class="font-normal text-gray-500	text-sm">環境中資料表的全名，需要包含資料庫的名字</p>
      </div>
      <Textarea
        :placeholder="featureTableNamePlaceholder"
        :isEnabled="isFeatureTableNameEnabled"
        :defVal="tumblebug.viewData.labelTableName"
        :errorMessage="tumblebug.errors.labelTableName.errorRes"
        :isError="tumblebug.errors.labelTableName.isError"
        @changed="tumblebug.setLabelTableName"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5"><Required/> 標籤欄位的名稱</p>
        <p class="font-normal text-gray-500	text-sm">目標資料集的標籤欄位，例如：”label”。欄位應只有 0 或 1 數值</p>
      </div>
      <Textarea
        :placeholder="featureLabelColNamePlaceholder"
        :isEnabled="isFeatureLabelColNameEnabled"
        :defVal="tumblebug.viewData.labelFieldName"
        :isError="tumblebug.errors.labelFieldName.isError"
        :errorMessage="tumblebug.errors.labelFieldName.errorRes"
        @changed="tumblebug.setLabelFieldName"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5"><Required/> 目標 ID 欄位名稱</p>
        <p class="font-normal text-gray-500	text-sm">蒐集資料需要的 id 欄位名稱，將以此欄位 join 資料，可為一個或多個， 例如：“id_1”, “id_2”。注意 Tumblebug 只會蒐集具有使用者設定 之 id 欄位的資料表
          用於聚合各種特中資料比的主要鍵之名稱，例如 customer_id 常用於銀行客戶的專案</p>
      </div>
      <Textarea
        :placeholder="featureColNamePlaceholder"
        :isEnabled="isFeatureColNameEnabled"
        :defVal="tumblebug.viewData.labelTargetColumnName"
        :isError="tumblebug.errors.labelTargetColName.isError"
        :errorMessage="tumblebug.errors.labelTargetColName.errorRes"
        @changed="tumblebug.setLabelTargetColumnName"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5"><Required/> 資料時間區間欄位的名稱</p>
        <p class="font-normal text-gray-500	text-sm">目標資料集標註時間區間 (partition) 的欄位名稱。例如：”yyyymm”</p>
      </div>
      <Textarea
        :placeholder="featureTimeColNamePlaceholder"
        :isEnabled="isFeatureTimeColNameEnabled"
        :defVal="tumblebug.viewData.labelTimeColName"
        :isError="tumblebug.errors.labelTimeColName.isError"
        :errorMessage="tumblebug.errors.labelTimeColName.errorRes"
        @changed="tumblebug.setLabelTimeColName"
      />
    </div>

    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5">特徵資料篩選抽樣比率</p>
        <p class="font-normal text-gray-500	text-sm">針對特徵篩選資料表的抽樣比率，範圍介於 (0, 1]，設定為 1 則不抽樣。 當資料量較大時，
          通常會使用抽樣，使 Tumblebug 大幅加速</p>
      </div>
      <NumberInput
        :min="featureRateMin"
        :max="featureRateMax"
        :step="featureRateStep"
        :isEnabled="isFeatureRateEnabled"
        :defVal="tumblebug.viewData.labelRate"
        :isError="tumblebug.errors.labelRate.isError"
        :errorMessage="tumblebug.errors.labelRate.errorRes"
        @changed="tumblebug.setLabelRate"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5">正樣本抽樣比率</p>
        <p class="font-normal text-gray-500	text-sm">遇到資料不平衡 (Imbalanced Data) 問題時，可以針對特徵篩選資料表的
          正樣本進行抽樣(或重複抽樣)，使正樣本比率達到目標設定。應設定為 0 至 0.5，設定為 0 則不抽樣。</p>
      </div>
      <NumberInput
        :min="featurePositiveRateMin"
        :max="featurePositiveRateMax"
        :step="featurePositiveRateStep"
        :isEnabled="isFeaturePositiveRateEnabled"
        :defVal="tumblebug.viewData.labelPositiveRate"
        :isError="tumblebug.errors.labelPositiveRate.isError"
        :errorMessage="tumblebug.errors.labelPositiveRate.errorRes"
        @changed="tumblebug.setLabelPositiveRate"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  </div>

  <!-- 特徵資料聚合設定 -->
  <div>
    <div>
      <p class="font-medium leading-6 text-gray-900  text-lg mb-1">特徵資料聚合設定</p>
      <p class="font-normal text-gray-500	text-sm">完成特徵篩選的步驟之後，需要設定 Key Table Config，讓 Tumblebug 能根據設定產出最終的搜尋特徵表。</p>
      <p class="font-normal text-gray-500	text-sm">請注意: 不同於資料標籤設定, key table 可以不用包含 標籤欄位</p>
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5"><Required/> 完整資料表名稱</p>
        <p class="font-normal text-gray-500	text-sm">進行特徵產表的目標資料表，須包含 DB 名稱。例如： ‘db1.my_table’。跟 Label Table 的設定相同</p>
      </div>
      <Textarea
        :placeholder="keyTableNamePlaceholder"
        :isEnabled="isKeyTableNameEnabled"
        :defVal="tumblebug.viewData.keyTableName"
        :isError="tumblebug.errors.keyTableName.isError"
        :errorMessage="tumblebug.errors.keyTableName.errorRes"
        @changed="tumblebug.setKeyTableName"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5"><Required/> 目標 ID 欄位名稱</p>
        <p class="font-normal text-gray-500	text-sm">蒐集資料需要的 id 欄位名稱，將以此欄位 join 資料，可為一個或多個， 例如：“id_1”, “id_2”。跟 Label Table 的設定相同</p>
      </div>
      <Textarea
        :placeholder="keyIdColPlaceholder"
        :isEnabled="isKeyIdColEnabled"
        :defVal="tumblebug.viewData.labelTargetColumnName"
        :isError="tumblebug.errors.keyIdCol.isError"
        :errorMessage="tumblebug.errors.keyIdCol.errorRes"
        @changed="tumblebug.setKeyIdCol"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm mb-0.5"><Required/> 資料時間區間欄位的名稱</p>
        <p class="font-normal text-gray-500	text-sm">目標資料集標註時間區間 (partition) 的欄位名稱。例如：”yyyymm”。跟 Label Table 的設定相同</p>
      </div>
      <Textarea
        :placeholder="keyTimeColPlaceholder"
        :isEnabled="isKeyTimeColEnabled"
        :defVal="tumblebug.viewData.labelTimeColName"
        :isError="tumblebug.errors.keyTimeCol.isError"
        :errorMessage="tumblebug.errors.keyTimeCol.errorRes"
        @changed="tumblebug.setKeyTimeCol"
      />
    </div>
    <div class="h-0.5 w-full mt-5 bg-grey-200"></div>
  </div>
</div>

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import {
  Textarea,
  NumberInput
} from '../../../../../common/frontend/src/components'

import { useTumblebugStore } from '../../store'
import Required from '../Required.vue';

const tumblebug = useTumblebugStore()

// keyTable
const keyTableNamePlaceholder = ref<string>("例子: vp_bank.temp123")
const keyIdColPlaceholder = ref<string>("例子: customer_id")
const keyTimeColPlaceholder = ref<string>("例子: 202207(yyyymm)")

const isKeyTableNameEnabled = ref<boolean>(true) // key table 會綁定 label table.
const isKeyIdColEnabled = ref<boolean>(true); // key table 會綁定 label table. 
const isKeyTimeColEnabled = ref<boolean>(true); // key table 會綁定 label table. 

// featureTable
const featureTableNamePlaceholder = ref<string>("例子： vp_bank.temp_table_abc")
const featureColNamePlaceholder = ref<string>("例子: customer_id")
const featureTimeColNamePlaceholder = ref<string>("例子: yyyymm")
const featureLabelColNamePlaceholder = ref<string>("例子: y_label")

const isFeatureTableNameEnabled = ref<boolean>(true)
const isFeatureColNameEnabled = ref<boolean>(true)
const isFeatureTimeColNameEnabled = ref<boolean>(true)
const isFeatureLabelColNameEnabled = ref<boolean>(true)

const featureRateMin = ref<number>(0)
const featureRateMax = ref<number>(1)
const featureRateStep = ref<number>(0.01)

const featurePositiveRateMin = ref<number>(0)
const featurePositiveRateMax = ref<number>(0.5)
const featurePositiveRateStep = ref<number>(0.01)

const isFeatureRateEnabled = ref<boolean>(true)
const isFeaturePositiveRateEnabled = ref<boolean>(true)

</script>
