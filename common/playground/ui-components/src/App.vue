<template>
<div class="flex flex-wrap">
  <div class="componentContainer">
    <div class="componentName">Button Component</div>
    <div class="flex align-middle justify-center">
      <Buttons
        :config="buttonConfig1"
        :isDisabled="isBtnDisabled"
        class="mx-1"
      >
        <template #icon>
          <Icon iconName="inProgress" class="w-5" />
        </template>
      </Buttons>
      <Buttons
        :config="buttonConfig2"
        :isDisabled="isBtnDisabled"
        class="mx-1"
      />
      <Buttons
        :config="buttonConfig3"
        :isDisabled="isBtnDisabled"
        class="mx-1"
      />
      <Buttons
        :config="buttonConfig4"
        :isDisabled="isBtnDisabled"
        class="mx-1"
      />
      <button
        class="testButton"
        @click="isBtnDisabled = !isBtnDisabled"
      >
        switch disabled
      </button>
    </div>
  </div>

  <div class="componentContainer">
    <div class="componentName">Switch Component</div>
    <div class="componentInnerBox">
      <Switcher
        :config="switchConfig"
        :isDisabled="isSwitchDisabled"
        @changed="getSwitchResult"
      />
      <button
        class="testButton"
        @click="isSwitchDisabled = !isSwitchDisabled"
      >
        switch disabled
      </button>
      <p class="stateText">state: {{ switchResult }}</p>
      <p class="stateText">isDisabled: {{ isSwitchDisabled }}</p>
    </div>
  </div>

  <div class="componentContainer">
    <div class="componentName">AlertPopup Component</div>
    <AlertPopup
      :config="dailogConfig"
      :isOpen="isOpen"
      @confirm="closeDailog"
      @cancel="closeDailog"
    />
    <div class="componentInnerBox">
      <button
        class="testButton"
        @click="isOpen = true"
      >
        open alert
      </button>
    </div>
  </div>

  <div class="componentContainer">
    <div class="componentName">Dropdown Component</div>
    <Dropdown
      :list="dropdownList"
      @changed="getDropdownResult"
    />
    <p class="stateText">result: {{ dropdownResult }}</p>
  </div>

  <div class="componentContainer">
    <div class="componentName">Checkbox Component</div>
    <div class="componentInnerBox">
      <Checkbox
        :name="'test checkbox'"
        :isDisabled="isChDisabled"
        @isChecked="getCheckboxState"
      />
      <button
        class="testButton"
        @click="isChDisabled = !isChDisabled"
      >
        switch disable
      </button>
      <p class="stateText">state: {{ checkboxState }}</p>
      <p class="stateText">isChDisable: {{ isChDisabled }}</p>
    </div>
  </div>

  <div class="componentContainer">
    <div class="componentName">Tabs Component</div>
    <Tabs :tabList="tabList" >
      <template #1>Env</template>
      <template #2>Excute</template>
      <template #3>Feature table</template>
      <template #4>Key table</template>
      <template #5>Label table</template>
      <template #6>Export</template>
    </Tabs>
  </div>

  <div class="componentContainer">
    <div class="componentName">Step Component</div>
    <div class="componentInnerBox">
      <Step
        :numSteps="numSteps"
        :curStep="curStep"
        :direction="direction"
      />
      <div class="flex my-2">
        <p class="mx-2">curStep:</p>
        <input
          class="border w-10 text-center"
          type="number"
          v-model="curStep"
          min="1"
          max="5"
        >
      </div>
    </div>
    <button
      class="testButton"
      :class="{ 'active': direction === item }"
      v-for="item in stepType"
      @click="direction = item"
    >
      {{ item }}
    </button>
  </div>

  <div class="componentContainer">
    <div class="componentName">Slider Component</div>
    <div class="componentInnerBox">
      <Slider
        :config="sliderConfig"
        :isEnabled="isSliderEnabled"
        @changed="updateSliderResult"
      />
      <p class="stateText">value: {{ sliderResult }}</p>
      <button
        class="testButton"
        @click="isSliderEnabled = !isSliderEnabled"
      >
        switchEnabled
      </button>
    </div>
  </div>

  <div class="componentContainer">
    <div class="componentName">TextInput Component</div>
    <div class="componentInnerBox">
      <TextInput
        :config="textInputConfig"
        :isDisabled="textInputIsDisabled"
        @changed="getTextInputResult"
      >
        <template #hint>
          <ToolTips>
            <template #tooltip>
              empty
            </template>
          </ToolTips>
        </template>
      </TextInput>
      <p class="stateText">result: {{ textInputResult }}</p>
      <button
        class="testButton"
        @click="textInputIsDisabled = !textInputIsDisabled"
      >
        switch disabled
      </button>
    </div>
  </div>

  <div class="componentContainer">
    <div class="componentName">NumberInput Component</div>
    <div class="componentInnerBox">
      <NumberInput
        :config="numberInputConfig"
        :isDisabled="isNumberInputDisabled"
        :isError="isNumberInputError"
        @changed="getNumberInputResult"
      />
    <p class="stateText">result: {{ numberInputResult }}</p>

    <button
      class="testButton"
      @click="isNumberInputDisabled = !isNumberInputDisabled"
    >
      switchDisabled
    </button>
    </div>
  </div>

  <div class="componentContainer">
    <div class="componentName">Icon Component</div>
    <div class="componentInnerBox">
      <Icon :iconName="iconName" />
    </div>
    <button
      class="testButton"
      :class="{ 'active': iconName === iconType }"
      v-for="iconType in iconList"
      @click="iconName = iconType"
    >
      {{ iconType }}
    </button>
  </div>

  <div class="componentContainer">
    <div class="componentName">ProgressBar Component</div>
    <div class="componentInnerBox">
      <ProgressBar
        :progressNumber="progressNumber"
        :isShowNumber="isShowNumber"
      />
      <div
        class="testButton"
        @click="isShowNumber = !isShowNumber"
      >
        showNumber
      </div>
      <input
        class="border w-10 text-center"
        type="number"
        v-model="progressNumber"
      >
    </div>
  </div>

  <div class="componentContainer">
    <div class="componentName">LoadingIndicator Component</div>
    <LoadingIndicator :isVisible="isOpenLoadingIndicator" />
    <div class="text-center">
      <button
        class="testButton z-50 relative"
        :class="{ 'active': isOpenLoadingIndicator }"
        @click="isOpenLoadingIndicator = true"
      >
        open
      </button>
      <button
        class="testButton z-50 relative"
        :class="{ 'active': !isOpenLoadingIndicator }"
        @click="isOpenLoadingIndicator = false"
      >
        close
      </button>
    </div>
  </div>

  <div class="componentContainer">
    <div class="componentName">ToolTips Component</div>
    <ToolTips>
      <template #tooltip>
        <Icon iconName="done" />
        <p v-html="tooltipTemp"></p>
      </template>
    </ToolTips>
  </div>

  <div class="componentContainer textarea">
    <div class="componentName">Textarea Component</div>
    <Textarea
      :config="textareaConfig"
      :isDisabled="isTextareaDisabled"
      @changed="getTextareaResult"
    >
      <template #hint>
        <ToolTips>
          <template #tooltip>
            empty
          </template>
        </ToolTips>
      </template>
    </Textarea>
    <p class="textareaWord">texarea result: {{ textareaResult }}</p>
    <button
      class="testButton z-50 relative"
      @click="isTextareaDisabled = !isTextareaDisabled"
    >disabled</button>
  </div>

  <div class="componentContainer login">
    <div class="componentName">Login Component</div>
      <Login
        :params="loginParams"
        class="full-hidden"
        :class="{ 'full-open': loginOpen }"
      />
      <div class="componentInnerBox">
        <button
          class="testButton z-50 relative"
          @click="loginOpen = !loginOpen"
        >
          open login
        </button>
      </div>
  </div>

  <!-- <div class="componentContainer notifys">
    <div class="componentName">Notifys Component</div>
    <Notifys
      class="full-hidden"
      :class="{ 'full-open': notifyOpen }"
      :params=""
    />
    <div class="componentInnerBox row">
      <button
        class="testButton z-50 relative"
        :class="{ 'active': curNotifyType === item }"
        v-for="item in notifyType"
        @click="curNotifyType = item"
      >
        {{ item }}
      </button>
    </div>
    <div class="componentInnerBox">
      <button
        class="testButton z-50 relative"
        :class="{ 'active': notifyOpen }"
        @click="notifyOpen = !notifyOpen"
      >
        open
      </button>
    </div>
  </div> -->

  <div class="componentContainer upload">
    <div class="componentName">Upload Component</div>
    <div class="componentInnerBox">
      <Upload />
    </div>
  </div>
</div>

<div class="componentContainer verify">
  <div class="componentName">Verify Component</div>
  <div class="componentInnerBox">
    <Verify class="full-hidden" :class="{ 'full-open': isVerify }" />
    <button
      class="testButton z-50 relative"
      @click="isVerify = !isVerify"
    >
      verify
    </button>
  </div>
</div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'

import {
  Buttons,
  AlertPopup,
  Checkbox,
  Dropdown,
  Icon,
  LoadingIndicator,
  Login,
  Notifys,
  Verify,
  NumberInput,
  ProgressBar,
  Slider,
  Step,
  Switcher,
  Tabs,
  Textarea,
  TextInput,
  ToolTips,
  Upload
} from '../../../frontend/src/components'

// Buttons
const isBtnDisabled = ref<boolean>(false)
const buttonConfig1 = reactive({
  buttonType: "primary",
  buttonText: "primary-button",
  isNormalSize: true
})
const buttonConfig2 = reactive({
  buttonType: "secondary",
  buttonText: "secondary-button",
  isNormalSize: true
})
const buttonConfig3 = reactive({
  buttonType: "alert",
  buttonText: "alert-button",
  isNormalSize: true
})
const buttonConfig4 = reactive({
  buttonType: "ghost",
  buttonText: "ghost-button",
  isNormalSize: true
})

// Switcher
const switchResult = ref<boolean>(false)
const isSwitchDisabled = ref<boolean>(false)
const switchConfig = reactive({
  switchGroupTitle: "Switcher",
  errorText: "error!!!"
})
const getSwitchResult = (val: boolean) => switchResult.value = val

// AlertPopup
const isOpen = ref<boolean>(false)
const dailogConfig = reactive({
  title: "警示標題",
  description: "訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容"
})
const closeDailog = (val: string) => {
  if (val) isOpen.value = false
}

// Dropdown
const dropdownList = reactive([
  { id: 1, name: 'Durward Reynolds', unavailable: false },
  { id: 2, name: 'Kenton Towne', unavailable: false },
  { id: 3, name: 'Therese Wunsch', unavailable: false },
  { id: 4, name: 'Benedict Kessler', unavailable: false },
  { id: 5, name: 'Katelyn Rohan', unavailable: false },
])
const dropdownResult = ref<string>("")
const getDropdownResult = (val: string) => dropdownResult.value = val

// Checkbox
const checkboxState = ref<boolean>(false)
const isChDisabled = ref<boolean>(false)
const getCheckboxState = (val: boolean) => checkboxState.value = val

// Tabs
const tabList = ['Env', 'Excute', 'Feature table', 'Key table', 'Label table', 'Export']

// Step
const stepType = ["vertical", "horizontal"]
const numSteps = ref<number>(5)
const curStep = ref<number>(3)
const direction = ref<string>("vertical")

// Slider
const sliderConfig = reactive({
  min: 0,
  max: 100,
  step: 1
})
const isSliderEnabled = ref<boolean>(false)
const sliderResult = ref<number>(0)
const updateSliderResult = (val: number) => sliderResult.value = val

// TextInput
const textInputConfig = reactive({
  inputGroupTitle: "Text Input",
  errorText: "請輸入正確格式",
  placeholder: "請輸入指定格式",
  isRequired: false,
  validator: () => { console.log("validator") }
})
const textInputIsDisabled = ref<boolean>(false)
const textInputResult = ref<string>("")
const getTextInputResult = (val: string) => textInputResult.value = val

// NumberInput
const numberInputConfig = reactive({
  min: 0,
  max: 1,
  step: 0.01,
  isRequired: false
})
const numberInputResult = ref<number>(0)
const isNumberInputDisabled = ref<boolean>(false)
const isNumberInputError = ref<boolean>(false)
const getNumberInputResult = (val: number) => numberInputResult.value = val

// Icon
const iconList = ["notStart", "inProgress", "done", "upload", "download"]
const iconName = ref<string>("notStart")

// ProgressBar
const progressNumber = ref<number>(0)
const isShowNumber = ref<boolean>(false)

// LoadingIndicator
const isOpenLoadingIndicator = ref<boolean>(false)

// Tooltips
const tooltipTemp = ref<string>(`<div><p>i m test html script</p></div>`)

// Textarea
const textareaConfig = reactive({
  textareaGroupTitle: "Textarea",
  errorText: "error",
  placeholder: "請輸入內容",
  isRequired: false,
  validator: () => {}
})
const isTextareaDisabled = ref<boolean>(false)
const textareaResult = ref<string>("")
const getTextareaResult = (val: string) => textareaResult.value = val

// Login
const loginOpen = ref<boolean>(false)
const loginParams = reactive({})

// Notifys
const notifyType = ["fail", "stop"]
const curNotifyType = ref<string>("")
const notifyOpen = ref<boolean>(false)

// Verify
const isVerify = ref<boolean>(false)

</script>

<style scoped>
.componentContainer {
  @apply border p-3 m-3 inline-block rounded
}

.componentInnerBox {
  @apply flex justify-center flex-col items-center
}

.componentInnerBox.row {
  @apply flex-row;
}

.componentName {
  @apply text-center mb-3 text-xl font-bold border-b-2 pb-2
}

.testButton {
  @apply
    border bg-secondary text-black
    py-1 px-2 inline-block
    my-2 rounded mx-2
    cursor-pointer duration-150;
}

.testButton.active {
  @apply bg-primary text-white;
}

.stateText {
  @apply font-medium text-center my-0
}

.textareaWord {
  @apply break-all w-80;
}

.full-hidden {
  @apply opacity-0 invisible duration-150;
}

.full-open {
  @apply opacity-100 visible;
}

.isVerify {
  @apply opacity-100 visible;
}

</style>
