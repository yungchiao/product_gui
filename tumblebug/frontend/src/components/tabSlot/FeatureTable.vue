<template>
<div class="flex flex-col">
  <div class="mb-8">
    <p class="font-medium leading-6 text-gray-900 text-xl mb-1">特徵搜尋範圍</p>
    <p class="font-normal text-gray-500	text-sm">Tumblebug 會搜尋環境中各種資料庫和資料表，您可以限制特定範圍來有效率地搜尋</p>
  </div>
  
  <!-- 彙整 -->
  <div class="mb-6">
    <div>
      <p class="font-medium leading-6 text-gray-900 text-lg mb-1">統計指標資料表(profiling)</p>
      <p class="font-normal text-gray-500	text-sm">先期分析彙整資料表的統計量，有助於加快 Tumblebug 搜尋速度</p>
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">是否採用統計指標資料表</p>
        <p class="font-normal text-gray-500	text-sm">是否使用已存在的 Profiling table 作為參照，若設定為 True 則使用 他人/自己 過去所計算的 profiling table 資訊，加快 Tumblebug 運 算速度</p>
      </div>
      <Switcher 
        :config="useProfilingTableConfig"
        :defVal="tumblebug.viewData.profilingIsEnabled"
        @changed="tumblebug.setProfilingIsEnabled"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm"><BookmarkAltIcon class="w-4 h-4 inline text-product-500"/> 輸出資料庫名稱</p>
        <p class="font-normal text-gray-500	text-sm">彙整與統計指標輸出的目標資料庫</p>
      </div>
      <Textarea 
        :config="outputDBConfig" 
        :defVal="tumblebug.viewData.profilingOutputDbName"
        @changed="tumblebug.setProfilingOutputDbName"
        :isError="tumblebug.errors.profilingOutputDbName.isError"
        :errorMessage="tumblebug.errors.profilingOutputDbName.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">資料表前綴</p>
        <p class="font-normal text-gray-500	text-sm">設定 profiling table 前贅字，會影響 profiling table 搜尋結果<br/>請注意：不建議一般使用者改動</p>
      </div>
      <Textarea 
        :config="tablePrefixConfig"
        :defVal="tumblebug.viewData.profilingTablePrefix" 
        @changed="tumblebug.setProfilingTablePrefix"
        :isError="tumblebug.errors.profilingTablePrefix.isError"
        :errorMessage="tumblebug.errors.profilingTablePrefix.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">輸出資料表後綴</p>
        <p class="font-normal text-gray-500	text-sm">統計指標資料表名稱的後綴</p>
      </div>
      <Textarea 
        :config="tableSuffixConfig"
        :defVal="tumblebug.viewData.profilingOutputTableSuffix"
        @changed="tumblebug.setProfilingOutputTableSuffix"
        :isError="tumblebug.errors.profilingOutputTableSuffix.isError"
        :errorMessage="tumblebug.errors.profilingOutputTableSuffix.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">每次隨時收集新的統計指標資料</p>
        <p class="font-normal text-gray-500	text-sm">除了現有的統計指標資訊，是否還計算新的資訊，如果要，會花費多一點時間，但會獲得更多資訊</p>
      </div>
      <Switcher 
        :config="collectInfoConfig"
        :defVal="tumblebug.viewData.profilingIsCollectinNewProfiles"
        @changed="tumblebug.setProfilingIsCollectinNewProfiles" />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">可參照的統計指標表</p>
        <p class="font-normal text-gray-500	text-sm">欲使用的參照表，如為 None 則使用所有具有特定前贅字的 profiling table。例如：‘btmp_cmd.tb_profiling_user1’, ‘btmp_cmd.tb_profiling_user2’，則使用這兩張 profiling 表格</p>
      </div>
      <Textarea 
        :config="referenceTablesConfig"
        :defVal="tumblebug.viewData.profilingRefTables"
        @changed="tumblebug.setProfilingRefTables"
        :isError="tumblebug.errors.profilingRefTables.isError"
        :errorMessage="tumblebug.errors.profilingRefTables.errorRes"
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
        <p class="font-medium text-gray-700	text-sm"><BookmarkAltIcon class="w-4 h-4 inline text-product-500"/> 要搜尋的資料庫</p>
        <p class="font-normal text-gray-500	text-sm">欲搜尋之資料庫 (DB) 列表，Tumblebug 只針對填入的資料庫進行搜尋</p>
      </div>
      <Textarea
        class="mb-4"
        :config="databaseConfig"
        :isDisabled="databaseDisabled"
        :defVal="tumblebug.viewData.featureDatabase"
        @changed="tumblebug.setFeatureDatabase"
        :isError="tumblebug.errors.featureDatabase.isError"
        :errorMessage="tumblebug.errors.featureDatabase.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">要搜尋的資料表</p>
        <p class="font-normal text-gray-500	text-sm">欲搜尋之資料表列表，應包含 db_name, table_name。若有設定，則只搜 尋指定資料表。反之，不寫的話，則使用所有可用之資料表</p>
      </div>
      <Textarea
        class="mb-4"
        :config="includedConfig"
        :isDisabled="includedDisabled"
        :defVal="tumblebug.viewData.featureIncluded"
        :compareVal="excluded"
        @changed="tumblebug.setFeatureIncluded"
        :isError="tumblebug.errors.featureIncluded.isError"
        :errorMessage="tumblebug.errors.featureIncluded.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">不要搜尋的資料表</p>
        <p class="font-normal text-gray-500	text-sm">欲排除之資料表列表，應包含 db_name, table_name。若有設定，則不搜 尋指定資料表，節省計算時間</p>
      </div>
      <Textarea
        :config="excludedConfig"
        :isDisabled="excludedDisabled"
        :defVal="tumblebug.viewData.featureExcluded"
        :compareVal="included"
        @changed="tumblebug.setFeatureExcluded"
        :isError="tumblebug.errors.featureExcluded.isError"
        :errorMessage="tumblebug.errors.featureExcluded.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2 mr-6">
        <p class="font-medium text-gray-700	text-sm">分散運行時，每組最大資料表數</p>
        <p class="font-normal text-gray-500	text-sm pr-2">特徵篩選時每組最大的資料表數量，預設值為 20，最低為 1. Tumblebug 進行特徵篩 選時會透過分組執行的方式進行加速，但每組資料表過多可能導致記憶體不足 (OOM)，若頻繁發生 OOM 問題，可以試著降低該數值，但可能因此增加運算 時間</p>
      </div>
      <NumberInput
        :config="maxNumConfig"
        :isDisabled="maxNumDisabled"
        :defVal="tumblebug.viewData.featureMaxNum"
        @changed="tumblebug.setFeatureMaxNum"
        :isError="tumblebug.errors.featureMaxNum.isError"
        :errorMessage="tumblebug.errors.featureMaxNum.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  </div>

  <!-- 特徵資料篩選條件 -->
  <div>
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
        :config="algoConfig"
        :isDisabled="false"
        :defVal="tumblebug.viewData.algorithmMinSu"
        @changed="tumblebug.setAlgorithmMinSu"
        :isError="tumblebug.errors.algorithmMinSu.isError"
        :errorMessage="tumblebug.errors.algorithmMinSu.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2 mr-6">
        <p class="font-medium text-gray-700	text-sm">日期資料 空值比率</p>
        <p class="font-normal text-gray-500	text-sm">若超過設定比率空值，該欄位會被 Tumblebug 濾掉</p>
      </div>
      <NumberInput
        :config="dateTypeConfig"
        :isDisabled="dateTypeDisabled"
        :defVal="tumblebug.viewData.featureDateType"
        @changed="tumblebug.setFeatureDateType"
        :isError="tumblebug.errors.featureDateType.isError"
        :errorMessage="tumblebug.errors.featureDateType.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2 mr-6">
        <p class="font-medium text-gray-700	text-sm">時間資料 空值比率</p>
        <p class="font-normal text-gray-500	text-sm">若超過設定比率空值，該欄位會被 Tumblebug 濾掉</p>
      </div>
      <NumberInput
        :config="timeTypeConfig"
        :isDisabled="timeTypeDisabled"
        :defVal="tumblebug.viewData.featureTimeType"
        @changed="tumblebug.setFeatureTimeType"
        :isError="tumblebug.errors.featureTimeType.isError"
        :errorMessage="tumblebug.errors.featureTimeType.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2 mr-6">
        <p class="font-medium text-gray-700	text-sm">數值資料 空值比率</p>
        <p class="font-normal text-gray-500	text-sm">若超過設定比率空值，該欄位會被 Tumblebug 濾掉</p>
      </div>
      <NumberInput
        :config="numericalTypeConfig"
        :isDisabled="numericalTypeDisabled"
        :defVal="tumblebug.viewData.featureNumericalType"
        @changed="tumblebug.setFeatureNumericalType"
        :isError="tumblebug.errors.featureNumericalType.isError"
        :errorMessage="tumblebug.errors.featureNumericalType.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2 mr-6">
        <p class="font-medium text-gray-700	text-sm">布林資料 空值比率</p>
        <p class="font-normal text-gray-500	text-sm">若超過設定比率空值，該欄位會被 Tumblebug 濾掉</p>
      </div>
      <NumberInput
        :config="booleanTypeConfig"
        :isDisabled="booleanTypeDisabled"
        :defVal="tumblebug.viewData.featureBooleanType"
        @changed="tumblebug.setFeatureBooleanType"
        :isError="tumblebug.errors.featureBooleanType.isError"
        :errorMessage="tumblebug.errors.featureBooleanType.errorRes"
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
        :config="categoricalTypeConfig"
        :isDisabled="categoricalTypeDisabled"
        :defVal="tumblebug.viewData.featureCateogrical"
        @changed="tumblebug.setFeatureCateogricalType"
        :isError="tumblebug.errors.featureCategoricalType.isError"
        :errorMessage="tumblebug.errors.featureCategoricalType.errorRes"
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
        :config="numDistinctTypeConfig"
        :isDisabled="numDistinctTypeDisabled"
        :defVal="tumblebug.viewData.featureNumDistinctCount"
        @changed="tumblebug.setFeatureNumDistinctCount"
        :isError="tumblebug.errors.featureCategoricalDistinctCount.isError"
        :errorMessage="tumblebug.errors.featureCategoricalDistinctCount.errorRes"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2 mr-6">
        <p class="font-medium text-gray-700	text-sm">類別資料 最大相異值比率</p>
        <p class="font-normal text-gray-500	text-sm">相異值比率太高會被濾掉</p>
      </div>
      <NumberInput
        :config="distinctTypeConfig"
        :isDisabled="distinctTypeDisabled"
        :defVal="tumblebug.viewData.featureDistinctRate"
        @changed="tumblebug.setFeatureDistinctRate"
        :isError="tumblebug.errors.featureCategoricalDistinctRate.isError"
        :errorMessage="tumblebug.errors.featureCategoricalDistinctRate.errorRes"
      />
    </div>
    <div class="h-0.5 w-full mt-5 bg-grey-200"></div>
  </div>
</div>

</template>

<script lang="ts" setup>
import { BookmarkAltIcon } from '@heroicons/vue/outline'
import { ref, computed, reactive } from 'vue'
import { Textarea, NumberInput, Switcher } from '../../../../../common/frontend/src/components'
import { useTumblebugStore } from '../../store'
import getValidator from '../../../../../common/frontend/src/validator'

const tumblebug = useTumblebugStore()
const database = computed(() => tumblebug.viewData.featureDatabase)
const included = computed(() => tumblebug.viewData.featureIncluded)
const excluded = computed(() => tumblebug.viewData.featureExcluded)

// database range
const databaseConfig = reactive({
  errorText: { typeError: "請輸入英文、數字、底線符號(_)、點符號(.)、#、$" },
  isRequired: false,
  placeholder: "例子: vp_bank, scjic, database5",
  validator: (val: string) => {
    return getValidator("FeatureDatabase").validate(val);
  }
})

const includedConfig = reactive({
  errorText: {
    typeError: "請輸入英文、數字、底線符號(_)、點符號(.)",
    sameError: "有與不要搜尋資料表相同內容"
  },
  isRequired: false,
  placeholder: "例子: my_table, her_table, his_table",
  // validator: (val: string) => {
  //   return getValidator("FeatureIncluded").validate(val)
  // },
  // validator2: (val: string, compareVal: string) => {
  //   return getValidator("CompareDataIsSame").validate({val, compareVal})
  // }
})

const excludedConfig = reactive({
  errorText: {
    typeError: "請輸入英文、數字、底線符號(_)、點符號(.)",
    sameError: "有與要搜尋資料表相同內容"
  },
  isRequired: false,
  placeholder: "例子: not_my_table, not_her_table, not_his_table",
  // validator: (val: string) => {
  //   return getValidator("FeatureExcluded").validate(val)
  // },
  // validator2: (val: string, compareVal: string) => {
  //   return getValidator("CompareDataIsSame").validate({val, compareVal})
  // }
})

const databaseDisabled = ref<boolean>(false)
const includedDisabled = ref<boolean>(false)
const excludedDisabled = ref<boolean>(false)

// filter condition
const maxNumConfig = reactive({
  min: 1,
  max: 20,
  step: 1,
  isRequired: false
})

const algoConfig = reactive({
  min: 0.01,
  max: 1,
  step: 0.01,
  isRequired: true
})

const dateTypeConfig = reactive({
  min: 0.01,
  max: 1,
  step: 0.01,
  isRequired: false
})

const timeTypeConfig = reactive({
  min: 0.01,
  max: 1,
  step: 0.01,
  isRequired: false
})

const numericalTypeConfig = reactive({
  min: 0.01,
  max: 1,
  step: 0.01,
  isRequired: false
})

const booleanTypeConfig = reactive({
  min: 0.01,
  max: 1,
  step: 0.01,
  isRequired: false
})

const categoricalTypeConfig = reactive({
  min: 0.01,
  max: 1,
  step: 0.01,
  isRequired: false
})

const numDistinctTypeConfig = reactive({
  min: 1,
  max: 255,
  step: 1,
  isRequired: false
})

const distinctTypeConfig = reactive({
  min: 0.01,
  max: 1,
  step: 0.01,
  isRequired: false
})

const maxNumDisabled = ref<boolean>(false)
const dateTypeDisabled = ref<boolean>(false)
const timeTypeDisabled = ref<boolean>(false)
const numericalTypeDisabled = ref<boolean>(false)
const booleanTypeDisabled = ref<boolean>(false)
const categoricalTypeDisabled = ref<boolean>(false)
const numDistinctTypeDisabled = ref<boolean>(false)
const distinctTypeDisabled = ref<boolean>(false)


const useProfilingTableConfig = reactive({
  errorText: ""
})

const outputDBConfig = reactive({
  errorText: { typeError: "" },
  isRequired: false,
  placeholder: "要寫出彙整結果的目標資料庫",
  // validator: () => {}
})

const tablePrefixConfig = reactive({
  errorText: { typeError: "" },
  isRequired: false,
  placeholder: "資料表前綴, 比如: abc_pro_",
  // validator: () => {}
})

const tableSuffixConfig = reactive({
  errorText: { typeError: "" },
  isRequired: false,
  placeholder: "資料表後綴字，用於區分，比如： 00801995_cn_test",
  // validator: () => {}
})

const collectInfoConfig = reactive({
  errorText: ""
})

const referenceTablesConfig = reactive({
  errorText: { typeError: "" },
  isRequired: false,
  placeholder: "參照已經做好彙整的資料表"
})


</script>
