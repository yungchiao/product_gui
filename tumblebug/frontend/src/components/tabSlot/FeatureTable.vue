<template>
<div class="flex flex-col">
  <div class="mb-8">
    <p class="font-medium leading-6 text-gray-900 text-lg mb-1">特徵搜尋範圍</p>
    <p class="font-normal text-gray-500	text-sm">Tumblebug 會搜尋環境中各種資料庫和資料表，您可以限制特定範圍來有效率地搜尋</p>
  </div>
  
  <!-- 彙整 -->
  <div class="mb-6">
    <div>
      <p class="font-medium leading-6 text-gray-900 text-lg mb-1">彙整(profiling)</p>
      <p class="font-normal text-gray-500	text-sm">先期分析彙整資料表的體質，有助於加快未來的搜尋速度</p>
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">是否採用彙整資料表</p>
        <p class="font-normal text-gray-500	text-sm">use_profile_table</p>
      </div>
      <Switcher 
      :config="useProfilingTableConfig"
      :defVal="tumblebug.viewData.profilingIsEnabled"
      @changed="tumblebug.setProfilingIsEnabled"
       />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">輸出資料庫名稱</p>
        <p class="font-normal text-gray-500	text-sm">寫出彙整資訊 (output_profiling_db)</p>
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

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">資料表前綴</p>
        <p class="font-normal text-gray-500	text-sm">profiling_table_prefix</p>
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

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">輸出資料表後綴</p>
        <p class="font-normal text-gray-500	text-sm">output_profiling_table_suffix</p>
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

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">每次隨時收集新的彙整資料</p>
        <p class="font-normal text-gray-500	text-sm">collect_new_profiling_info</p>
      </div>
      <Switcher 
      :config="collectInfoConfig"
      :defVal="tumblebug.viewData.profilingIsCollectinNewProfiles"
      @changed="tumblebug.setProfilingIsCollectinNewProfiles" />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">可參照的彙整表</p>
        <p class="font-normal text-gray-500	text-sm">reference_profiling_tables</p>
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
      <p class="font-medium leading-6 text-gray-900 text-lg mb-1">資料庫範圍</p>
      <p class="font-normal text-gray-500	text-sm">選定有趣的或是排除不適合的資料</p>
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">要搜尋的資料庫</p>
        <p class="font-normal text-gray-500	text-sm">Tumblebug 會搜尋每個資料庫裡面所有資料表</p>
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

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">要搜尋的資料表</p>
        <p class="font-normal text-gray-500	text-sm">必定要搜尋的資料表，須包含資料庫名稱才能區隔</p>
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

    <div class="flex items-start w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">不要搜尋的資料表</p>
        <p class="font-normal text-gray-500	text-sm">必定不能碰的資料表，通常跟專案很有關係</p>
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
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">分散運行時，每組最大資料表數</p>
        <p class="font-normal text-gray-500	text-sm">Tumblebug 會分頭表搜尋，每個小 Tumblebug 會<br />處理特定數量的資料表</p>
      </div>
      <NumberInput
        :config="maxNumConfig"
        :isDisabled="maxNumDisabled"
        :defVal="tumblebug.viewData.featureMaxNum"
        @changed="tumblebug.setFeatureMaxNum"
        @isError="tumblebug.setFeatureMaxNumError"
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
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">日期資料 空值比率</p>
        <p class="font-normal text-gray-500	text-sm">若超過設定比率空值，該欄位會被 Tumblebug 濾掉</p>
      </div>
      <NumberInput
        :config="dateTypeConfig"
        :isDisabled="dateTypeDisabled"
        :defVal="tumblebug.viewData.featureDateType"
        @changed="tumblebug.setFeatureDateType"
        @isError="tumblebug.setFeatureDateTypeError"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">時間資料 空值比率</p>
        <p class="font-normal text-gray-500	text-sm">若超過設定比率空值，該欄位會被 Tumblebug 濾掉</p>
      </div>
      <NumberInput
        :config="timeTypeConfig"
        :isDisabled="timeTypeDisabled"
        :defVal="tumblebug.viewData.featureTimeType"
        @changed="tumblebug.setFeatureTimeType"
        @isError="tumblebug.setFeatureTimeTypeError"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">數值資料 空值比率</p>
        <p class="font-normal text-gray-500	text-sm">若超過設定比率空值，該欄位會被 Tumblebug 濾掉</p>
      </div>
      <NumberInput
        :config="numericalTypeConfig"
        :isDisabled="numericalTypeDisabled"
        :defVal="tumblebug.viewData.featureNumericalType"
        @changed="tumblebug.setFeatureNumericalType"
        @isError="tumblebug.setFeatureNumericalTypeError"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">布林資料 空值比率</p>
        <p class="font-normal text-gray-500	text-sm">若超過設定比率空值，該欄位會被 Tumblebug 濾掉</p>
      </div>
      <NumberInput
        :config="booleanTypeConfig"
        :isDisabled="booleanTypeDisabled"
        :defVal="tumblebug.viewData.featureBooleanType"
        @changed="tumblebug.setFeatureBooleanType"
        @isError="tumblebug.setFeatureBooleanTypeError"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">類別資料 空值比率</p>
        <p class="font-normal text-gray-500	text-sm">若超過設定比率空值，該欄位會被 Tumblebug 濾掉</p>
      </div>
      <NumberInput
        class="mb-4"
        :config="categoricalTypeConfig"
        :isDisabled="categoricalTypeDisabled"
        :defVal="tumblebug.viewData.featureCateogrical"
        @changed="tumblebug.setFeatureCateogricalType"
        @isError="tumblebug.setFeatureCategoricalTypeError"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">類別資料 最大相異值數量</p>
        <p class="font-normal text-gray-500	text-sm">太多相異值會被濾掉</p>
      </div>
      <NumberInput
        class="mb-4"
        :config="numDistinctTypeConfig"
        :isDisabled="numDistinctTypeDisabled"
        :defVal="tumblebug.viewData.featureNumDistinctCount"
        @changed="tumblebug.setFeatureNumDistinctCount"
        @isError="tumblebug.setFeatureNumDistinctCountError"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center w-full">
      <div class="w-1/2">
        <p class="font-medium text-gray-700	text-sm">類別資料 最大相異值比率</p>
        <p class="font-normal text-gray-500	text-sm">相異值比率太高會被濾掉</p>
      </div>
      <NumberInput
        :config="distinctTypeConfig"
        :isDisabled="distinctTypeDisabled"
        :defVal="tumblebug.viewData.featureDistinctRate"
        @changed="tumblebug.setFeatureDistinctRate"
        @isError="tumblebug.setFeatureDistinctTypeError"
      />
    </div>
    <div class="h-0.5 w-full mt-5 bg-grey-200"></div>
  </div>
</div>

</template>

<script lang="ts" setup>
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
  max: 100,
  step: 1,
  isRequired: false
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

const maxNum = computed(() => tumblebug.viewData.featureMaxNum)
const dateType = computed(() => tumblebug.viewData.featureDateType)
const timeType = computed(() => tumblebug.viewData.featureTimeType)
const numericalType = computed(() => tumblebug.viewData.featureNumericalType)
const booleanType = computed(() => tumblebug.viewData.featureBooleanType)
const cateogrical = computed(() => tumblebug.viewData.featureCateogrical)
const numDistinctCount = computed(() => tumblebug.viewData.featureNumDistinctCount)
const distinct = computed(() => tumblebug.viewData.featureDistinctRate)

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
  placeholder: "資料表後綴字，用於區分，比如： my_test",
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

const userTableDisabled = ref<boolean>(false)
const outputDBDisabled = ref<boolean>(false)
const tabelPrefixDisabled = ref<boolean>(false)
const tableSuffixDisabled = ref<boolean>(false)
const collectInfoDisabled = ref<boolean>(false)
const referenceTablesDisabled = ref<boolean>(false)

</script>

<style scoped>
.featureTableWrapper {
  @apply flex flex-col;
}

</style>