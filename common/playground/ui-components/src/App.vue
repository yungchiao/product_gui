<template>
<div class="flex flex-wrap">
  <div class="componentContainer">
    <div class="componentName">Button Component</div>
    <div class="flex align-middle justify-center">
      <Buttons
        :config="buttonConfig1"
        :isDisabled="isDisabled"
        class="mx-1"
      >
        <template #icon>
          <Icon iconName="inProgress" class="w-5" />
        </template>
      </Buttons>
      <Buttons
        :config="buttonConfig2"
        :isDisabled="isDisabled"
        class="mx-1"
      />
      <Buttons
        :config="buttonConfig3"
        :isDisabled="isDisabled"
        class="mx-1"
      />
      <Buttons
        :config="buttonConfig4"
        :isDisabled="isDisabled"
        class="mx-1"
      />
    </div>
  </div>

  <div class="componentContainer">
    <div class="componentName">Switch Component</div>
    <div class="componentInnerBox">
      <Switcher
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
      @close="closeDailog"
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
      @click="direction = 'horizontal'"
    >
      horizontal
    </button>
    <button
      class="testButton"
      @click="direction = 'vertical'"
    >
      vertical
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
      />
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
    </div>
    <button
      class="testButton"
      @click="isNumberInputDisabled = !isNumberInputDisabled"
    >
      switchDisabled
    </button>
    <button
      class="testButton"
      @click="isNumberInputError = !isNumberInputError"
    >
      switceError
    </button>
  </div>

  <div class="componentContainer">
    <div class="componentName">Icon Component</div>
    <div class="componentInnerBox">
      <Icon :iconName="iconName" />
    </div>
    <button
      class="testButton"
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
        @click="isOpenLoadingIndicator = true"
      >
        open
      </button>
      <button
        class="testButton z-50 relative"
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
</div>
</template>

<script lang="ts">
import { ref, reactive, defineComponent } from 'vue'

import {
  Switcher,
  Buttons,
  AlertPopup,
  Dropdown,
  Checkbox,
  Tabs,
  Step,
  Slider,
  TextInput,
  NumberInput,
  Icon,
  ProgressBar,
  LoadingIndicator,
  ToolTips
} from '../../../frontend/src/components'

export default defineComponent({
  name: "CommonPlaygroundApp",
  components: {
    Switcher,
    Buttons,
    AlertPopup,
    Dropdown,
    Checkbox,
    Tabs,
    Step,
    Slider,
    TextInput,
    NumberInput,
    Icon,
    ProgressBar,
    LoadingIndicator,
    ToolTips
  },
  setup() {
    // buttons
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

    // switcher
    const switchResult = ref<boolean>(false)
    const isSwitchDisabled = ref<boolean>(false)
    const getSwitchResult = (val: boolean) => switchResult.value = val

    // alertPopup
    const isOpen = ref<boolean>(false)
    const dailogConfig = reactive({
      title: "警示標題",
      description: "訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容訊息內容",
      confirmEvent: () => { console.log("confirm") },
      cancelEvent: () => { console.log("cancel") }
    })
    const closeDailog = (val: boolean) => isOpen.value = val

    // dropdown
    const dropdownList = reactive([
      { id: 1, name: 'Durward Reynolds', unavailable: false },
      { id: 2, name: 'Kenton Towne', unavailable: false },
      { id: 3, name: 'Therese Wunsch', unavailable: false },
      { id: 4, name: 'Benedict Kessler', unavailable: false },
      { id: 5, name: 'Katelyn Rohan', unavailable: false },
    ])
    const dropdownResult = ref<string>("")
    const getDropdownResult = (val: string) => dropdownResult.value = val

    // checkbox
    const checkboxState = ref<boolean>(false)
    const isChDisabled = ref<boolean>(false)
    const getCheckboxState = (val: boolean) => checkboxState.value = val

    // tabs
    const tabList = ['Env', 'Excute', 'Feature table', 'Key table', 'Label table', 'Export']

    // step
    const numSteps = ref<number>(5)
    const curStep = ref<number>(3)
    const direction = ref<string>("vertical")

    // slider
    const sliderConfig = reactive({
      min: 0,
      max: 100,
      step: 1
    })
    const isSliderEnabled = ref<boolean>(false)
    const sliderResult = ref<number>(0)
    const updateSliderResult = (val: number) => sliderResult.value = val

    // textInput
    const textInputConfig = reactive({
      inputGroupTitle: "Text Input",
      errorText: "請輸入正確格式",
      placeholder: "請輸入指定格式",
      validator: () => { console.log("validator") }
    })
    const textInputIsDisabled = ref<boolean>(false)
    const textInputResult = ref<string>("")
    const getTextInputResult = (val: string) => textInputResult.value = val

    // numberInput
    const numberInputConfig = reactive({
      min: 0,
      max: 100,
      step: 1,
      errorContent: "請輸入數字" 
    })
    const numberInputResult = ref<number>(0)
    const isNumberInputDisabled = ref<boolean>(false)
    const isNumberInputError = ref<boolean>(false)
    const getNumberInputResult = (val: number) => numberInputResult.value = val

    // icon
    const iconList = ["notStart", "inProgress", "done", "upload", "download"]
    const iconName = ref<string>("notStart")

    // progressBar
    const progressNumber = ref<number>(0)
    const isShowNumber = ref<boolean>(false)

    // loadingIndicator
    const isOpenLoadingIndicator = ref<boolean>(false)

    // tooltips
    const tooltipTemp = ref<string>(`<div><p>i m test html script</p></div>`)

    return {
      tooltipTemp,
      isOpenLoadingIndicator,
      progressNumber,
      isShowNumber,
      iconList,
      iconName,
      numberInputConfig,
      numberInputResult,
      isNumberInputDisabled,
      isNumberInputError,
      getNumberInputResult,
      textInputConfig,
      textInputIsDisabled,
      textInputResult,
      getTextInputResult,
      updateSliderResult,
      sliderResult,
      sliderConfig,
      isSliderEnabled,
      numSteps,
      curStep,
      direction,
      tabList,
      checkboxState,
      isChDisabled,
      getCheckboxState,
      dropdownList,
      dropdownResult,
      getDropdownResult,
      isOpen,
      dailogConfig,
      closeDailog,
      buttonConfig1,
      buttonConfig2,
      buttonConfig3,
      buttonConfig4,
      isDisabled: false,
      switchResult,
      isSwitchDisabled,
      getSwitchResult
    }
  }
})

</script>

<style scoped>
.componentContainer {
  @apply border p-3 m-3 inline-block rounded
}

.componentInnerBox {
  @apply flex justify-center flex-col items-center
}

.componentName {
  @apply text-center mb-3 text-xl font-bold border-b-2 pb-2
}

.testButton {
  @apply
    border bg-disabled py-1 px-2 inline-block
    my-2 rounded mx-2 cursor-pointer !important
}

.stateText {
  @apply font-medium text-center my-0
}

</style>
