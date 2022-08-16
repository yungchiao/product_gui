<template>
<div class="featureTableWrapper">
  <div class="configBlocks mr-6">
    <div class="configBlock mb-10">
      <div class="configTitle">設定您要搜尋的資料庫與資料表範圍</div>
      <div class="configContents">
        <div class="configContent">
          <Textarea
            class="mb-4"
            :config="databaseConfig"
            :isDisabled="databaseDisabled"
            :defVal="database"
            @changed="tumblebug.setFeatureDatabase"
            @isError="tumblebug.setFeatureDatabaseError"
          />
          <Textarea
            class="mb-4"
            :config="includedConfig"
            :isDisabled="includedDisabled"
            :defVal="included"
            @changed="tumblebug.setFeatureIncluded"
            @isError="tumblebug.setFeatureIncludedError"
          />
          <Textarea
            :config="excludedConfig"
            :isDisabled="excludedDisabled"
            :defVal="excluded"
            @changed="tumblebug.setFeatureExcluded"
            @isError="tumblebug.setFeatureExcludedError"
          />
        </div>
        <div class="configContent">
          <div class="numberInputGroup mx-10">
            <div class="groupTitle">
              <p class="mb-1">每組最大的資料表數量</p>
            </div>
            <NumberInput
              :config="maxNumConfig"
              :isDisabled="maxNumDisabled"
              :defVal="maxNum"
              @changed="tumblebug.setFeatureMaxNum"
              @isError="tumblebug.setFeatureMaxNumError"
            />
          </div>
        </div>
      </div>
    </div>
    <div class="configBlock">
      <div class="configTitle">特徵欄位篩選條件</div>
      
      
      <div class="configContents">
        <div class="configContent">
          <div class="groupFrame mb-8" data-title="Data">
            <p class="text-xs py-2 text-grey-500">空值比率門檻，超過設定比率的欄位會被濾掉，不納入特徵搜尋流程</p>
            <NumberInput
              :config="dateTypeConfig"
              :isDisabled="dateTypeDisabled"
              :defVal="dateType"
              @changed="tumblebug.setFeatureDateType"
              @isError="tumblebug.setFeatureDateTypeError"
            />
          </div>
          <div class="groupFrame mb-8" data-title="Time">
            <p class="text-xs py-2 text-grey-500">空值比率門檻，超過設定比率的欄位會被濾掉，不納入特徵搜尋流程</p>
            <NumberInput
              :config="timeTypeConfig"
              :isDisabled="timeTypeDisabled"
              :defVal="timeType"
              @changed="tumblebug.setFeatureTimeType"
              @isError="tumblebug.setFeatureTimeTypeError"
            />
          </div>
          <div class="groupFrame mb-8" data-title="Numerical">
            <p class="text-xs py-2 text-grey-500">空值比率門檻，超過設定比率的欄位會被濾掉，不納入特徵搜尋流程</p>
            <NumberInput
              :config="numericalTypeConfig"
              :isDisabled="numericalTypeDisabled"
              :defVal="numericalType"
              @changed="tumblebug.setFeatureNumericalType"
              @isError="tumblebug.setFeatureNumericalTypeError"
            />
          </div>
        </div>
        <div class="configContent">
          <div class="groupFrame mx-4" data-title="Boolean">
            <p class="text-xs py-2 text-grey-500">空值比率門檻，超過設定比率的欄位會被濾掉，不納入特徵搜尋流程</p>
            <NumberInput
              :config="booleanTypeConfig"
              :isDisabled="booleanTypeDisabled"
              :defVal="booleanType"
              @changed="tumblebug.setFeatureBooleanType"
              @isError="tumblebug.setFeatureBooleanTypeError"
            />
          </div>
        </div>
        <div class="configContent">
          <div class="groupFrame flex flex-col" data-title="Categorical">
            <p class="text-xs py-2 text-grey-500">空值比率門檻，超過設定比率的欄位會被濾掉，不納入特徵搜尋流程</p>
            <NumberInput
              class="mb-4"
              :config="categoricalTypeConfig"
              :isDisabled="categoricalTypeDisabled"
              :defVal="cateogrical"
              @changed="tumblebug.setFeatureCateogricalType"
              @isError="tumblebug.setFeatureCategoricalTypeError"
            />
            <p class="text-xs py-2 text-grey-500">最高相異值數量，超過門檻者會被濾掉</p>
            <NumberInput
              class="mb-4"
              :config="numDistinctTypeConfig"
              :isDisabled="numDistinctTypeDisabled"
              :defVal="numDistinctCount"
              @changed="tumblebug.setFeatureNumDistinctCount"
              @isError="tumblebug.setFeatureNumDistinctCountError"
            />
            <p class="text-xs py-2 text-grey-500">相異值比率，超過門檻者會被濾掉</p>
            <NumberInput
              :config="distinctTypeConfig"
              :isDisabled="distinctTypeDisabled"
              :defVal="distinct"
              @changed="tumblebug.setFeatureDistinctType"
              @isError="tumblebug.setFeatureDistinctTypeError"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="configDes">
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae, accusantium temporibus molestiae optio excepturi qui harum iusto amet. Illum earum perspiciatis quia maiores possimus non minus delectus harum exercitationem repudiandae vitae ab maxime temporibus cupiditate, numquam eaque adipisci in distinctio vel commodi quasi accusantium minima? Voluptate asperiores consectetur iste autem modi ducimus eum est velit voluptates quas? Sequi deleniti eius doloremque qui inventore laborum labore et. Sit quaerat placeat odit, at cupiditate, sunt minima perspiciatis pariatur dolore architecto commodi, similique natus porro. Natus repellat doloribus nihil itaque totam dolor aspernatur, consectetur possimus odit id hic fugiat porro velit molestiae qui?
  </div>
</div>
</template>

<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import { Textarea, NumberInput } from '../../../../../common/frontend/src/components'
import { useTumblebugStore } from '../../store'

const tumblebug = useTumblebugStore()

// database range
const databaseConfig = reactive({
  textareaGroupTitle: "要搜尋的資料庫",
  errorText: "請輸入英文、數字、底線符號(_)、點符號(.)",
  isRequired: false,
  placeholder: "例子: vp_bank, scjic, database5",
  validator: (val: string) => {
    const verifyPattern1 = /^(([a-z0-9_.]+, )*)([a-z0-9_.]+)$/gi
    const hasError = !verifyPattern1.test(val)
    const len = val.length

    return hasError && len > 0
  }
})

const includedConfig = reactive({
  textareaGroupTitle: "要搜尋的資料表",
  errorText: "請輸入英文、數字、底線符號(_)",
  isRequired: false,
  placeholder: "例子: my_table, her_table, his_table",
  validator: (val: string) => {
    const verifyPattern = /^(([a-z0-9_]+, )*)([a-z0-9_]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    return hasError && len > 0
  }
})

const excludedConfig = reactive({
  textareaGroupTitle: "不要搜尋的資料表",
  errorText: "請輸入英文、數字、底線符號(_)",
  isRequired: false,
  placeholder: "例子: not_my_table, not_her_table, not_his_table",
  validator: (val: string) => {
    const verifyPattern = /^(([a-z0-9_]+, )*)([a-z0-9_]+)$/gi
    const hasError = !verifyPattern.test(val)
    const len = val.length

    return hasError && len > 0
  }
})

const database = computed(() => tumblebug.viewData.featureDatabase)
const included = computed(() => tumblebug.viewData.featureIncluded)
const excluded = computed(() => tumblebug.viewData.featureExcluded)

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
const distinct = computed(() => tumblebug.viewData.featureDistinct)

const maxNumDisabled = ref<boolean>(false)
const dateTypeDisabled = ref<boolean>(false)
const timeTypeDisabled = ref<boolean>(false)
const numericalTypeDisabled = ref<boolean>(false)
const booleanTypeDisabled = ref<boolean>(false)
const categoricalTypeDisabled = ref<boolean>(false)
const numDistinctTypeDisabled = ref<boolean>(false)
const distinctTypeDisabled = ref<boolean>(false)

</script>

<style scoped>
.featureTableWrapper {
  min-width: 1540px;
  width: 100%;
  @apply py-12 px-14 flex;
}

.configContents {
  @apply flex;
}

.configContent {
  @apply flex flex-col;
}

.configTitle {
  @apply mb-6 text-2xl font-normal;
}

.configDes {
  @apply w-96;
}

.groupFrame {
  width: 220px;
  @apply
    border-2 border-black
    pt-6 px-2 pb-2 relative;
}

.groupFrame:after {
  content: attr(data-title)" Type";
  left: 6px;
  @apply
    bg-white px-2 -top-4 absolute
    inline-block whitespace-nowrap;
}
</style>