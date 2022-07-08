<template>
<div class="featureTableWrapper">
  <div class="configBlocks mr-6">
    <div class="configBlock mb-10">
      <div class="configTitle">The databases and tables to search</div>
      <div class="configContents">
        <div class="configContent">
          <TextInput
            :config="textConfig1"
            :isDisabled="textDisabled1"
            @changed="getTextResult1"
            class="mb-4"
          />
          <TextInput
            :config="textConfig2"
            :isDisabled="textDisabled2"
            @changed="getTextResult2"
            class="mb-4"
          />
          <TextInput
            :config="textConfig3"
            :isDisabled="textDisabled3"
            @changed="getTextResult3"
          />
        </div>
        <div class="configContent">
          <div class="numberInputGroup mx-10">
            <div class="groupTitle">
              <p class="mb-1">max num dataframes per selection</p>
            </div>
            <NumberInput
              :config="numberConfig"
              :isDisabled="numDisabled"
              @changed="getNumResult"
            />
          </div>
        </div>
      </div>
    </div>
    <div class="configBlock">
      <div class="configTitle">Feature column filters</div>
      <div class="configContents">
        <div class="configContent">
          <div class="groupFrame mb-8" data-title="Data">
            <TextInput
              :config="dateTypeConfig"
              :isDisabled="dateTypeDisabled"
              @changed="getDateTypeResult"
            />
          </div>
          <div class="groupFrame mb-8" data-title="Time">
            <TextInput
              :config="timeTypeConfig"
              :isDisabled="timeTypeDisabled"
              @changed="getTimeTypeResult"
            />
          </div>
          <div class="groupFrame mb-8" data-title="Numerical">
            <TextInput
              :config="numericalTypeConfig"
              :isDisabled="numericalTypeDisabled"
              @changed="getNumericalResult"
            />
          </div>
        </div>
        <div class="configContent">
          <div class="groupFrame mx-4" data-title="Boolean">
            <TextInput
              :config="booleanTypeConfig"
              :isDisabled="booleanTypeDisabled"
              @changed="getBooleanTypeResult"
            />
          </div>
        </div>
        <div class="configContent">
          <div class="groupFrame flex flex-col" data-title="Categorical">
            <TextInput
              :config="categoricalTypeConfig"
              :isDisabled="categoricalTypeDisabled"
              @changed="getCategoricalResult"
              class="mb-4"
            />
            <TextInput
              :config="numDistinctTypeConfig"
              :isDisabled="numDistinctTypeDisabled"
              @changed="getNumDistinctResult"
              class="mb-4"
            />
            <TextInput
              :config="distinctTypeConfig"
              :isDisabled="distinctTypeDisabled"
              @changed="getDistinctResult"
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
import { ref, reactive } from 'vue'
import { TextInput, NumberInput } from '../../../../../common/frontend/src/components'

const searchResults = reactive({
  key1: "",
  key2: "",
  key3: "",
  key4: 0
})

const filterResults = reactive({
  key1: "",
  key2: "",
  key3: "",
  key4: "",
  key5: "",
  key6: "",
  key7: ""
})

const textConfig1 = {
  inputGroupTitle: "use datebases",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
}

const textConfig2 = {
  inputGroupTitle: "inclued tables",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
}

const textConfig3 = {
  inputGroupTitle: "exclued tables",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
}

const textDisabled1 = ref<boolean>(false)
const textDisabled2 = ref<boolean>(false)
const textDisabled3 = ref<boolean>(false)

const getTextResult1 = (val: string) => {}
const getTextResult2 = (val: string) => {}
const getTextResult3 = (val: string) => {}

const numberConfig = {
  min: 0,
  max: 100,
  step: 1
}

const numDisabled = ref<boolean>(false)
const getNumResult = (val: number) => {}

const dateTypeConfig = {
  inputGroupTitle: "% Null Value",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
}

const timeTypeConfig = {
  inputGroupTitle: "% Null Value",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
}

const numericalTypeConfig = {
  inputGroupTitle: "% Null Value",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
}

const booleanTypeConfig = {
  inputGroupTitle: "% Null Value",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
}

const categoricalTypeConfig = {
  inputGroupTitle: "% Null Value",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
}

const numDistinctTypeConfig = {
  inputGroupTitle: "Num Distinct Counter",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
}

const distinctTypeConfig = {
  inputGroupTitle: "% Distinct",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
}

const dateTypeDisabled = ref<boolean>(false)
const timeTypeDisabled = ref<boolean>(false)
const numericalTypeDisabled = ref<boolean>(false)
const booleanTypeDisabled = ref<boolean>(false)
const categoricalTypeDisabled = ref<boolean>(false)
const numDistinctTypeDisabled = ref<boolean>(false)
const distinctTypeDisabled = ref<boolean>(false)

const getDateTypeResult = (val: string) => {}
const getTimeTypeResult = (val: string) => {}
const getNumericalResult = (val: string) => {}
const getBooleanTypeResult = (val: string) => {}
const getCategoricalResult = (val: string) => {}
const getNumDistinctResult = (val: string) => {}
const getDistinctResult = (val: string) => {}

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