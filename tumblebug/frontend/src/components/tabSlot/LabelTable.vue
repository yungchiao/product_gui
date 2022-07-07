<template>
<div class="labelTableWrapper">
  <div class="configBlock">
    <div class="inputGroup">
      <TextInput
        :config="textConfig1"
        :isDisabled="textDisabled1"
        @changed="getTextResult1"
      >
        <template #hint>
          <ToolTips>
            <template #tooltip>
              empty
            </template>
          </ToolTips>
        </template>
      </TextInput>
    </div>
    <div class="inputGroup">
      <TextInput
        :config="textConfig2"
        :isDisabled="textDisabled2"
        @changed="getTextResult2"
      >
        <template #hint>
          <ToolTips>
            <template #tooltip>
              empty
            </template>
          </ToolTips>
        </template>
      </TextInput>
    </div>
    <div class="inputGroup">
      <TextInput
        :config="textConfig3"
        :isDisabled="textDisabled3"
        @changed="getTextResult3"
      >
        <template #hint>
          <ToolTips>
            <template #tooltip>
              empty
            </template>
          </ToolTips>
        </template>
      </TextInput>
    </div>
  </div>
  <div class="configBlock mx-12">
    <div class="numberInputGroup">
      <div class="groupTitle">
        <p>sampling records</p>
        <ToolTips>
          <template #tooltip>
            empty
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
        <p>positive sampling records</p>
        <ToolTips>
          <template #tooltip>
            empty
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
import { TextInput, NumberInput, ToolTips } from '../../../../../common/frontend/src/components'

// finel results
const results = reactive({
  key1: "",
  key2: "",
  key3: "",
  key4: 0,
  key5: 0,
})

// textInput config
const textConfig1 = {
  inputGroupTitle: "full table name",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
}

const textConfig2 = {
  inputGroupTitle: "target id column name",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
}

const textConfig3 = {
  inputGroupTitle: "time_column_name",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  validator: () => { console.log("validator") }
}

const textDisabled1 = ref<boolean>(false)
const textDisabled2 = ref<boolean>(false)
const textDisabled3 = ref<boolean>(false)

const getTextResult1 = (val: string) => { results.key1 = val }
const getTextResult2 = (val: string) => { results.key2 = val }
const getTextResult3 = (val: string) => { results.key3 = val }

// numberInput config
const numberConfig1 = {
  min: 0,
  max: 1,
  step: 0.1
}

const numberConfig2 = {
  min: 0,
  max: 1,
  step: 0.1
}

const numDisabled1 = ref<boolean>(false)
const numDisabled2 = ref<boolean>(false)

const getNumResult1 = (val: number) => { results.key4 = val }
const getNumResult2 = (val: number) => { results.key5 = val }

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
