<template>
<div class="flex flex-col">
  <div class="mb-8">
    <p class="font-medium leading-6 text-gray-900 text-xl mb-1">特徵搜尋範圍</p>
    <p class="font-normal text-gray-500	text-sm">Tumblebug 會搜尋環境中各種資料庫和資料表，您可以限制特定範圍來有效率地搜尋</p>
  </div>
  
  <!-- 彙整 -->
  <div class="mb-6">
    <div>
      <p class="font-medium leading-6 text-gray-900 text-lg mb-1">統計指標資料表(Profiling)</p>
      <p class="font-normal text-gray-500	text-sm">先期分析彙整資料表的統計量，有助於加快 Tumblebug 搜尋速度</p>
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">是否採用統計指標資料表</p>
        <p class="font-normal text-gray-500	text-sm">是否使用已存在的 Profiling table 作為參照，若啟用，則系統會讀取 他人/自己 過去所計算的 profiling table，因而加快 Tumblebug 運 算速度</p>
      </div>
      <Switcher 
        :defVal="mainStore.viewData.profilingIsEnabled"
        @changed="mainStore.setProfilingIsEnabled"
        :isError="mainStore.errors.profilingIsEnabled.isError"
        :errorMessage="mainStore.errors.profilingIsEnabled.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm"><Required/> 輸出資料庫名稱</p>
        <p class="font-normal text-gray-500	text-sm">指定一個彙整與統計指標輸出的目標資料庫</p>
      </div>
      <Textarea
        class="w-1/2"
        :placeholder="outputDbPlaceholder"
        :defVal="mainStore.viewData.profilingOutputDbName"
        :isError="mainStore.errors.profilingOutputDbName.isError"
        :errorMessage="mainStore.errors.profilingOutputDbName.errorRes"
        @changed="mainStore.setProfilingOutputDbName"
        data-cy="profilingOutputDbNameInput"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">資料表前綴</p>
        <p class="font-normal text-gray-500	text-sm">設定 profiling table 前贅字，會影響 profiling table 搜尋結果<br/><strong>請注意：不建議一般使用者改動</strong></p>
      </div>
      <Textarea
        class="w-1/2"
        :placeholder="tablePrefixPlaceholder"
        :defVal="mainStore.viewData.profilingTablePrefix" 
        :isError="mainStore.errors.profilingTablePrefix.isError"
        :errorMessage="mainStore.errors.profilingTablePrefix.errorRes"
        @changed="mainStore.setProfilingTablePrefix"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">輸出資料表後綴</p>
        <p class="font-normal text-gray-500	text-sm">統計指標資料表名稱的後綴</p>
      </div>
      <Textarea
        class="w-1/2"
        :placeholder="tableSuffixPlaceholder"
        :defVal="mainStore.viewData.profilingOutputTableSuffix"
        :isError="mainStore.errors.profilingOutputTableSuffix.isError"
        :errorMessage="mainStore.errors.profilingOutputTableSuffix.errorRes"
        @changed="mainStore.setProfilingOutputTableSuffix"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">運算時收集新的統計指標資料</p>
        <p class="font-normal text-gray-500	text-sm">除了現有的統計指標資訊，是否還計算新的資訊，如果要，會花費多一點時間，但會獲得更多資訊</p>
      </div>
      <Switcher 
        :defVal="mainStore.viewData.profilingIsCollectinNewProfiles"
        @changed="mainStore.setProfilingIsCollectinNewProfiles"
        :isError="mainStore.errors.profilingIsCollectinNewProfiles.isError"
        :errorMessage="mainStore.errors.profilingIsCollectinNewProfiles.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">可參照的統計指標表</p>
        <p class="font-normal text-gray-500	text-sm">欲使用的參照表，如為 None 則使用所有具有特定前贅字的 profiling table。例如： btmp_cmd.tb_profiling_user1, btmp_cmd.tb_profiling_user2，則使用這兩張 profiling 表格</p>
      </div>
      <Textarea
        class="w-1/2"
        :placeholder="referenceTablesPlaceholder"
        :defVal="mainStore.viewData.profilingRefTables"
        :isError="mainStore.errors.profilingRefTables.isError"
        :errorMessage="mainStore.errors.profilingRefTables.errorRes"
        @changed="mainStore.setProfilingRefTables"
      />
    </div>
  </div>

  <!-- 資料庫範圍 -->
  <div class="mb-6">
    <div>
      <p class="font-medium leading-6 text-gray-900 text-lg mb-1">資料庫搜尋範圍</p>
      <p class="font-normal text-gray-500	text-sm">您可以選定有趣的; 或是排除不適合的資料</p>
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm"><Required/> 要搜尋的資料庫</p>
        <p class="font-normal text-gray-500	text-sm">欲搜尋之資料庫 (DB) 列表，Tumblebug 只針對填入的資料庫進行搜尋</p>
      </div>
      <Textarea
        class="mb-4 w-1/2"
        :placeholder="databasePlaceholder"
        :isEnabled="databaseIsEnabled"
        :defVal="mainStore.viewData.featureDatabase"
        :isError="mainStore.errors.featureDatabase.isError"
        :errorMessage="mainStore.errors.featureDatabase.errorRes"
        @valueCommit="mainStore.setFeatureDatabase"
        data-cy="featureDatabaseInput"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">要搜尋的資料表</p>
        <p class="font-normal text-gray-500	text-sm">欲搜尋之資料表列表，應包含 db_name, table_name。若有設定，則只搜 尋指定資料表。反之，不寫的話，則使用所有可用之資料表</p>
      </div>
      <Textarea
        class="mb-4 w-1/2"
        :placeholder="includedPlaceholder"
        :isEnabled="includedIsEnabled"
        :defVal="mainStore.viewData.featureIncluded"
        :isError="mainStore.errors.featureIncluded.isError"
        :errorMessage="mainStore.errors.featureIncluded.errorRes"
        @valueCommit="mainStore.setFeatureIncluded"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">不要搜尋的資料表</p>
        <p class="font-normal text-gray-500	text-sm">欲排除之資料表列表，應包含 db_name, table_name。若有設定，則不搜 尋指定資料表，節省計算時間</p>
      </div>
      <Textarea
        class="w-1/2"
        :placeholder="excludedPlaceholder"
        :isEnabled="excludedIsEnabled"
        :defVal="mainStore.viewData.featureExcluded"
        :isError="mainStore.errors.featureExcluded.isError"
        :errorMessage="mainStore.errors.featureExcluded.errorRes"
        @valueCommit="mainStore.setFeatureExcluded"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2 mr-6">
        <p class="font-medium text-gray-700	text-sm">分散運行時，每組最大資料表數</p>
        <p class="font-normal text-gray-500	text-sm pr-2">特徵篩選時每組最大的資料表數量，預設值為 7，最低為 1. Tumblebug 進行特徵篩 選時會透過分組執行的方式進行加速，但每組資料表過多可能導致記憶體不足 (OOM)，若頻繁發生 OOM 問題，可以試著降低該數值，但可能因此增加運算 時間</p>
      </div>
      <NumberInput
        :min="maxNumMin"
        :max="maxNumMax"
        :step="maxNumStep"
        :isEnabled="isMaxNumEnabled"
        :defVal="mainStore.viewData.featureMaxNum"
        :isError="mainStore.errors.featureMaxNum.isError"
        :errorMessage="mainStore.errors.featureMaxNum.errorRes"
        @changed="mainStore.setFeatureMaxNum"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  </div>

  <div class="mb-6">
    <div>
      <p class="font-medium leading-6 text-gray-900 text-lg mb-1">自動特徵輸出</p>
      <p class="font-normal text-gray-500	text-sm">輸出 Tumblebug 最後計算出的特徵模型</p>
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-l">輸出的目錄路徑</p>
        <p class="font-normal text-gray-500	text-sm">指定一個給特徵模型物件落地的目錄，可供未來使用。如果不指定，系統會自動產生</p>
      </div>
      <TextInput
        class="mb-0 flex-1 pl-4 pr-2"
        :placeholder="outputPathPlaceholder"
        :isEnabled="true"
        :defVal="mainStore.viewData.modelOutputPath"
        :isError="mainStore.errors.modelOutputPath.isError"
        :errorMessage="mainStore.errors.modelOutputPath.errorRes"
        @changed="mainStore.setModelOutputPath"
      />
    </div>
  </div>

  <!-- 特徵資料篩選條件 -->
  <div class="mt-6">
    <div>
      <p class="font-medium text-lg">特徵資料篩選條件</p>
      <p class="font-normal	text-sm">有許多資料特徵的良率不高，我們可以根據一些條件先排除掉</p>
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2 mr-6">
        <p class="font-medium text-gray-700	text-sm">Tumblebug 特徵重要度門檻</p>
        <p class="font-normal text-gray-500	text-sm">特徵篩選時，第一階段篩選會針對特徵與 y (label) 計算指標，並只保留指標 大於此參數的欄位。
          提高此值可以加速演算法進行，但亦會減少回傳的特徵數量， 某些較難預測的標籤，甚至可能回傳 0 個特徵。此時便可以考慮降低此參數的數 值。</p>
      </div>
      <NumberInput
        :min="algoMin"
        :max="algoMax"
        :step="algoStep"
        :isEnabled="true"
        :defVal="mainStore.viewData.algorithmMinSu"
        :isError="mainStore.errors.algorithmMinSu.isError"
        :errorMessage="mainStore.errors.algorithmMinSu.errorRes"
        @changed="mainStore.setAlgorithmMinSu"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2 mr-6">
        <p class="font-medium text-gray-700	text-sm">日期資料 空值比率</p>
        <p class="font-normal text-gray-500	text-sm">若超過設定比率空值，該欄位會被 Tumblebug 濾掉</p>
      </div>
      <NumberInput
        :min="dateTypeMin"
        :max="dateTypeMax"
        :step="dateTypeStep"
        :isEnabled="isDateTypeEnabled"
        :defVal="mainStore.viewData.featureDateType"
        :isError="mainStore.errors.featureDateType.isError"
        :errorMessage="mainStore.errors.featureDateType.errorRes"
        @changed="mainStore.setFeatureDateType"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2 mr-6">
        <p class="font-medium text-gray-700	text-sm">時間資料 空值比率</p>
        <p class="font-normal text-gray-500	text-sm">若超過設定比率空值，該欄位會被 Tumblebug 濾掉</p>
      </div>
      <NumberInput
        :min="timeTypeMin"
        :max="timeTypeMax"
        :step="timeTypeStep"
        :isEnabled="isTimeTypeEnabled"
        :defVal="mainStore.viewData.featureTimeType"
        :isError="mainStore.errors.featureTimeType.isError"
        :errorMessage="mainStore.errors.featureTimeType.errorRes"
        @changed="mainStore.setFeatureTimeType"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2 mr-6">
        <p class="font-medium text-gray-700	text-sm">數值資料 空值比率</p>
        <p class="font-normal text-gray-500	text-sm">若超過設定比率空值，該欄位會被 Tumblebug 濾掉</p>
      </div>
      <NumberInput
        :min="numericalTypeMin"
        :max="numericalTypeMax"
        :step="numericalTypeStep"
        :isEnabled="isNumericalTypeEnabled"
        :defVal="mainStore.viewData.featureNumericalType"
        :isError="mainStore.errors.featureNumericalType.isError"
        :errorMessage="mainStore.errors.featureNumericalType.errorRes"
        @changed="mainStore.setFeatureNumericalType"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2 mr-6">
        <p class="font-medium text-gray-700	text-sm">布林資料 空值比率</p>
        <p class="font-normal text-gray-500	text-sm">若超過設定比率空值，該欄位會被 Tumblebug 濾掉</p>
      </div>
      <NumberInput
        :min="booleanTypeMin"
        :max="booleanTypeMax"
        :step="booleanTypeStep"
        :isEnabled="isBooleanTypeEnabled"
        :defVal="mainStore.viewData.featureBooleanType"
        :isError="mainStore.errors.featureBooleanType.isError"
        :errorMessage="mainStore.errors.featureBooleanType.errorRes"
        @changed="mainStore.setFeatureBooleanType"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2 mr-6">
        <p class="font-medium text-gray-700	text-sm">類別資料 空值比率</p>
        <p class="font-normal text-gray-500	text-sm">若超過設定比率空值，該欄位會被 Tumblebug 濾掉</p>
      </div>
      <NumberInput
        class="mb-4"
        :min="categoricalTypeMin"
        :max="categoricalTypeMax"
        :step="categoricalTypeStep"
        :isEnabled="isCategoricalTypeEnabled"
        :defVal="mainStore.viewData.featureCateogrical"
        :isError="mainStore.errors.featureCategoricalType.isError"
        :errorMessage="mainStore.errors.featureCategoricalType.errorRes"
        @changed="mainStore.setFeatureCateogricalType"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2 mr-6">
        <p class="font-medium text-gray-700	text-sm">類別資料 最大相異值數量</p>
        <p class="font-normal text-gray-500	text-sm">太多相異值會被濾掉</p>
      </div>
      <NumberInput
        class="mb-4"
        :min="numDistinctTypeMin"
        :max="numDistinctTypeMax"
        :step="numDistinctTypeStep"
        :isEnabled="isNumDistinctTypeEnabled"
        :defVal="mainStore.viewData.featureNumDistinctCount"
        :isError="mainStore.errors.featureCategoricalDistinctCount.isError"
        :errorMessage="mainStore.errors.featureCategoricalDistinctCount.errorRes"
        @changed="mainStore.setFeatureNumDistinctCount"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2 mr-6">
        <p class="font-medium text-gray-700	text-sm">類別資料 最大相異值比率</p>
        <p class="font-normal text-gray-500	text-sm">相異值比率太高會被濾掉</p>
      </div>
      <NumberInput
        :min="disinctTypeMin"
        :max="disinctTypeMax"
        :step="disinctTypeStep"
        :isEnabled="isDistinctTypeEnabled"
        :defVal="mainStore.viewData.featureDistinctRate"
        :isError="mainStore.errors.featureCategoricalDistinctRate.isError"
        :errorMessage="mainStore.errors.featureCategoricalDistinctRate.errorRes"
        @changed="mainStore.setFeatureDistinctRate"
      />
    </div>
    <div class="h-0.5 w-full mt-5 bg-grey-200"></div>
  </div>
</div>

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Textarea, NumberInput, Switcher } from '../../../../../common/frontend/src/components'
import { useTumblebugStore } from '../../store'
import Required from '../Required.vue'
import TextInput from '../../../../../common/frontend/src/components/TextInput.vue';

const mainStore = useTumblebugStore()

const databasePlaceholder = ref<string>("例子: vp_bank, scjic, database5")
const includedPlaceholder = ref<string>("例子: my_table, her_table, his_table")
const excludedPlaceholder = ref<string>("例子: not_my_table, not_her_table, not_his_table")
const outputPathPlaceholder = ref<string>("例子: tb_20220928, foobar/tb/out")

const databaseIsEnabled = ref<boolean>(true)
const includedIsEnabled = ref<boolean>(true)
const excludedIsEnabled = ref<boolean>(true)

const maxNumMin = ref<number>(1)
const maxNumMax = ref<number>(100)
const maxNumStep = ref<number>(1)

const algoMin = ref<number>(0.01)
const algoMax = ref<number>(1)
const algoStep = ref<number>(0.01)

const dateTypeMin = ref<number>(0.01)
const dateTypeMax = ref<number>(1)
const dateTypeStep = ref<number>(0.01)

const timeTypeMin = ref<number>(0.01)
const timeTypeMax = ref<number>(1)
const timeTypeStep = ref<number>(0.01)

const numericalTypeMin = ref<number>(0.01)
const numericalTypeMax = ref<number>(1)
const numericalTypeStep = ref<number>(0.01)

const booleanTypeMin = ref<number>(0.01)
const booleanTypeMax = ref<number>(1)
const booleanTypeStep = ref<number>(0.01)

const categoricalTypeMin = ref<number>(0.01)
const categoricalTypeMax = ref<number>(1)
const categoricalTypeStep = ref<number>(0.01)

const numDistinctTypeMin = ref<number>(2)
const numDistinctTypeMax = ref<number>(100)
const numDistinctTypeStep = ref<number>(1)

const disinctTypeMin = ref<number>(0)
const disinctTypeMax = ref<number>(1)
const disinctTypeStep = ref<number>(0.01)

const outputDbPlaceholder = "要寫出彙整結果的目標資料庫"
const tablePrefixPlaceholder = ref<string>("資料表前綴, 比如: abc_pro_")
const tableSuffixPlaceholder = ref<string>("資料表後綴字，用於區分，比如： 00801995_cn_test")
const referenceTablesPlaceholder = ref<string>("參照已經做好彙整的資料表")

const isMaxNumEnabled = ref<boolean>(true)
const isDateTypeEnabled = ref<boolean>(true)
const isTimeTypeEnabled = ref<boolean>(true)
const isNumericalTypeEnabled = ref<boolean>(true)
const isBooleanTypeEnabled = ref<boolean>(true)
const isCategoricalTypeEnabled = ref<boolean>(true)
const isNumDistinctTypeEnabled = ref<boolean>(true)
const isDistinctTypeEnabled = ref<boolean>(true)

</script>
