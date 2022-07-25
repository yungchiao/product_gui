<template>
<div class="labelTableWrapper">
  <div class="configBlock">
    <div class="inputGroup">
      <Textarea
        :config="textareaConfig1"
        :isDisabled="textareaDisabled1"
        @changed="getTextareaResult1"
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
        :config="textareaConfig2"
        :isDisabled="textareaDisabled2"
        @changed="getTextareaResult2"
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
        :config="textareaConfig3"
        :isDisabled="textareaDisabled3"
        @changed="getTextareaResult3"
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
        :config="textareaConfig4"
        :isDisabled="textareaDisabled4"
        @changed="getTextareaResult4"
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
        :config="numberConfig1"
        :isDisabled="numDisabled1"
        @changed="getNumResult1"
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
        :config="numberConfig2"
        :isDisabled="numDisabled2"
        @changed="getNumResult2"
      />
    </div>
  </div>
  <div class="configDes">
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium accusamus distinctio quis eos architecto qui maiores earum placeat animi? Non voluptatum reprehenderit soluta voluptatibus eaque, ad harum natus nobis, officiis culpa recusandae aliquid consequuntur optio temporibus odio, ipsam est! Officiis veritatis aut quos quaerat sint beatae hic libero modi voluptate corporis nobis temporibus quia, corrupti quam eveniet? Corrupti et neque totam cumque quisquam reprehenderit accusantium. Mollitia perspiciatis illo reiciendis ad aperiam! Fugit ipsam eligendi illo voluptatibus eius voluptate inventore eum aut amet corrupti rerum suscipit distinctio blanditiis deserunt vitae sit deleniti quisquam, voluptatum fugiat itaque saepe sint earum. Aut, non?</p>
  </div>
</div>

</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import {
  Textarea,
  NumberInput,
  ToolTips
} from '../../../../../common/frontend/src/components'

// finel results
const results = reactive({
  key1: "",
  key2: "",
  key3: "",
  key4: "",
  key5: 0,
  key6: 0
})

// textInput config
const textareaConfig1 = reactive({
  textareaGroupTitle: "標籤資料表的名稱",
  errorText: "請輸入正確格式",
  placeholder: "例子： vp_bank.tmep_table_abc",
  validator: () => { console.log("validator") }
})

const textareaConfig2 = reactive({
  textareaGroupTitle: "目標 Id 的欄位名稱",
  errorText: "請輸入正確格式",
  placeholder: "例子: customer_id",
  validator: () => { console.log("validator") }
})

const textareaConfig3 = reactive({
  textareaGroupTitle: "時間欄位名稱",
  errorText: "請輸入正確格式",
  placeholder: "例子: yyyymm",
  validator: () => { console.log("validator") }
})

const textareaConfig4 = reactive({
  textareaGroupTitle: "標籤欄位名稱",
  errorText: "請輸入正確格式",
  placeholder: "例子: y_label",
  validator: () => { console.log("validator") }
})

const textareaDisabled1 = ref<boolean>(false)
const textareaDisabled2 = ref<boolean>(false)
const textareaDisabled3 = ref<boolean>(false)
const textareaDisabled4 = ref<boolean>(false)

const getTextareaResult1 = (val: string) => { results.key1 = val }
const getTextareaResult2 = (val: string) => { results.key2 = val }
const getTextareaResult3 = (val: string) => { results.key3 = val }
const getTextareaResult4 = (val: string) => { results.key4 = val }

// numberInput config
const numberConfig1 = reactive({
  min: 0,
  max: 1,
  step: 0.1
})

const numberConfig2 = reactive({
  min: 0,
  max: 1,
  step: 0.1
})

const numDisabled1 = ref<boolean>(false)
const numDisabled2 = ref<boolean>(false)

const getNumResult1 = (val: number) => { results.key5 = val }
const getNumResult2 = (val: number) => { results.key6 = val }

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
