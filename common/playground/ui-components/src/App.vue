<template>
<div class="flex flex-col items-center justify-center pt-10">
  <p class="font-bold text-2xl mb-10">Welcome UI-Components</p>
  <div>
    <div class="flex items-center justify-center mb-10">
      <p class="mr-3 font-bold">Select Component Name: </p>
      <Listbox
        v-model="selectedTarget"
        v-slot="{ open }"
      >
        <div class="relative">
          <ListboxButton
            class="
              border p-2 pr-5 rounded text-sm font-medium
              w-[14rem] relative shadow-sm text-left"
            :class="[
              [open ? 'bd-primary': 'bd-black']
            ]"
          >
            <span
              class="
                ui-dropdown-customDropdownArrow
                absolute top-1/2 w-0 h-0 -translate-y-1/2
                right-[5%] border-t-8 border-l-4 border-r-4
                border-l-transparent border-r-transparent border-black
              "
              :class="[
                [open ? 'open': '']
              ]"
            ></span>
            <span class="block truncate">{{ selectedTarget?.name }}</span>
          </ListboxButton>

          <transition
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <ListboxOptions
              class="
                overflow-auto rounded bg-white z-10 max-h-[50vh]
                text-base w-full border absolute ring-1 z-50
                ring-black ring-opacity-5 shadow-lg mt-0.5"
              :class="[open ? 'bd-primary': 'bd-black']"
            >
              <ListboxOption
                v-slot="{ active, selected }"
                v-for="option in nameList"
                class="
                  hover:bg-grey-200 text-sm font-normal
                  cursor-default p-2 pr-0
                "
                :value="option"
              >
                <li :class="[
                  active ? 'font-medium' : 'font-normal',
                  selected ? 'text-primary' : 'text-black']"
                >{{ option.name }}</li>

              </ListboxOption>
            </ListboxOptions>
          </transition>
        </div>
      </Listbox>
    </div>

    <div class="flex items-center justify-center mb-2">
      <div class="bg-enabled w-1/2 h-[2px]"></div>
      <p class="text-center text-lg font-bold mx-6">{{ selectedTarget.name }}</p>
      <div class="bg-enabled w-1/2 h-[2px]"></div>
    </div>

    <div class="py-4 px-4 flex justify-center items-center">
      <!-- Buttons -->
      <template v-if="selectedTarget.name === 'Buttons'">
        <div class="flex flex-col items-center">
          <div>
            <p class="text-center text-sm font-bold mb-2">Switch State</p>
            <div class="flex mb-4 border-b-2 pb-4">
              <button
                class="text-sm border rounded-md py-1 px-4
                  text-white hover:bg-black
                  duration-200 mx-2
                "
                :class="[buttonsIsEnabled ? 'bg-black' : 'bg-slate-400']"
                @click="buttonsIsEnabled = true">enabled</button>
              <button
                class="text-sm border rounded-md py-1 px-4
                  text-white hover:bg-black
                  duration-200 mx-2
                "
                :class="[!buttonsIsEnabled ? 'bg-black' : 'bg-slate-400']"
                @click="buttonsIsEnabled = false">disabled</button>
            </div>
          </div>
          <div>
            <Buttons
              class="mx-2"
              v-for="btn in buttonsAry"
              :buttonType="btn.type"
              :buttonText="btn.text"
              :isEnabled="buttonsIsEnabled"
            />
          </div>
        </div>
      </template>

      <!-- AlertPopup -->
      <template v-if="selectedTarget.name === 'AlertPopup'">
        <button
          class="
            text-sm border rounded-md py-1 px-4
            text-white bg-slate-400 hover:bg-black
            duration-200
          "
          @click="isOpenAlertPopup = true">Open AlertPopup</button>
        <AlertPopup
          :title="alertPopupTitle"
          :description="alertPopupDes"
          :isOpen="isOpenAlertPopup"
          @confirm="alertPopupConfirm"
          @cancel="isOpenAlertPopup = false"
        />
      </template>

      <!-- Checkbox -->
      <template v-if="selectedTarget.name === 'Checkbox'">
        <div class="flex flex-col items-center">
          <div>
            <p class="text-center text-sm font-bold mb-2">Switch Checked Color</p>
            <div class="flex mb-4 border-b-2 pb-4">
              <button
                class="text-sm border rounded-md py-1 px-4
                  text-white hover:bg-black
                  duration-200 mx-2
                "
                :class="[checkBoxCheckedBgColor === 'bg-orange-500' ? 'bg-black' : 'bg-slate-400']"
                @click="checkBoxCheckedBgColor = 'bg-orange-500'">Orange-500</button>
              <button
                class="text-sm border rounded-md py-1 px-4
                  text-white hover:bg-black
                  duration-200 mx-2
                "
                :class="[checkBoxCheckedBgColor === 'bg-green-500' ? 'bg-black' : 'bg-slate-400']"
                @click="checkBoxCheckedBgColor = 'bg-green-500'">Green-500</button>
              <button
                class="text-sm border rounded-md py-1 px-4
                  text-white hover:bg-black
                  duration-200 mx-2
                "
                :class="[checkBoxCheckedBgColor === 'bg-indigo-500' ? 'bg-black' : 'bg-slate-400']"
                @click="checkBoxCheckedBgColor = 'bg-indigo-500'">Indigo-500</button>
            </div>
          </div>
          <Checkbox
            :name="checkBoxName"
            :defVal="checkBoxDefVal"
            :checkedColor="checkBoxCheckedBgColor"
          />
        </div>
      </template>

      <!-- Dropdown -->
      <template v-if="selectedTarget.name === 'Dropdown'">
        <Dropdown :list="dropdownList" />
      </template>

      <!-- Icon -->
      <template v-if="selectedTarget.name === 'Icon'">
        <div class="flex justify-center items-start">
          <div class="mx-5 flex flex-col items-center" v-for="iconName in iconNameList">
            <p class="mb-2 font-bold">{{ iconName }}</p>
            <Icon :iconName="iconName" />
          </div>
        </div>
      </template>

      <!-- LoadingIndicator -->
      <template v-if="selectedTarget.name === 'LoadingIndicator'">
        <div>
          <button
            class="
              text-sm border rounded-md py-1 px-4
              text-white bg-slate-400 hover:bg-black
              duration-200
            "
            @click="openLoadingIndicator">Open LoadingIndicator</button>
          <LoadingIndicator :isVisible="isOpenLoadingIndicator" />
        </div>
      </template>

      <!-- Login -->
      <template v-if="selectedTarget.name === 'Login'">
        <!-- <Login></Login> -->
        <p class="font-bold text-lg">In Progress...</p>
      </template>

      <!-- Notifys -->
      <template v-if="selectedTarget.name === 'Notifys'">
        <div class="flex">
          <button
            class="
              text-sm border rounded-md py-1 px-4
              text-white hover:bg-black bg-slate-400
              duration-200 mx-2
            "
            @click="openNotifys('fail')">Open fail Notifys</button>
          <button
            class="
              text-sm border rounded-md py-1 px-4
              text-white hover:bg-black bg-slate-400
              duration-200 mx-2
            "
            @click="openNotifys('stop')">Open stop Notifys</button>
        </div>
        <Notifys class="duration-300" :class="[isOpenNotifys ? 'opacity-100 z-50' : 'opacity-0 pointer-events-none -z-10']" :state="notifyState"></Notifys>
      </template>

      <!-- NumberInput -->
      <template v-if="selectedTarget.name === 'NumberInput'">
        <div class="flex flex-col items-center justify-center">
          <div class="flex mb-4 border-b-2 pb-4">
            <button
              class="
                text-sm border rounded-md py-1 px-4
                text-white hover:bg-black
                duration-200 mx-2
              "
              :class="[numberInputIsError ? 'bg-slate-400' : 'bg-black']"
              @click="numberInputIsError = false">normal</button>
            <button
              class="
                text-sm border rounded-md py-1 px-4
                text-white hover:bg-black
                duration-200 mx-2
              "
              :class="[!numberInputIsError ? 'bg-slate-400' : 'bg-black']"
              @click="numberInputIsError = true">hasError</button>
            <button
              class="
                text-sm border rounded-md py-1 px-4
                text-white hover:bg-black
                duration-200 mx-2
              "
              :class="[numberInputIsEnabled ? 'bg-black' : 'bg-slate-400']"
              @click="numberInputIsEnabled = true">enabled</button>
            <button
              class="
                text-sm border rounded-md py-1 px-4
                text-white hover:bg-black
                duration-200 mx-2
              "
              :class="[!numberInputIsEnabled ? 'bg-black' : 'bg-slate-400']"
              @click="numberInputIsEnabled = false">disabled</button>
          </div>
          <NumberInput
            :min="numberInputMin"
            :max="numberInputMax"
            :step="numberInputStep"
            :defVal="numberInputDefVal"
            :isError="numberInputIsError"
            :errorMessage="numberInputErrorMsg"
            :isEnabled="numberInputIsEnabled"
          />
        </div>
      </template>

      <!-- ProgressBar -->
      <template v-if="selectedTarget.name === 'ProgressBar'">
        <div class="flex flex-col items-center justify-center">
          <div class="flex mb-4 border-b-2 pb-4">
            <button
              class="
                text-sm border rounded-md py-1 px-4
                text-white hover:bg-black bg-slate-400
                duration-200 mx-2
              "
              @click="isShowNumber = !isShowNumber"
            >
              <p>{{ isShowNumber ? 'Hidden' : 'Show' }} Number</p>
            </button>
            <NumberInput
              :defVal="progressNumber"
              :min="0"
              :max="100"
              :step="1"
              @changed="updateProgressBar"
            />
          </div>
          <ProgressBar
            :progressNumber="progressNumber"
            :isShowNumber="isShowNumber"
          />
        </div>
      </template>

      <!-- Slider -->
      <template v-if="selectedTarget.name === 'Slider'">
        <div class="flex flex-col items-center justify-center">
          <Slider
            :min="sliderMin"
            :max="sliderMax"
            :step="sliderStep"
            @changed="getSliderVal"
          />
          <p class="mt-2 text-center text-sm font-bold">{{ sliderVal }}</p>
        </div>
      </template>

      <!-- Step -->
      <template v-if="selectedTarget.name === 'Step'">
        <div class="flex flex-col items-center justify-center">
          <div>
            <div class="flex mb-4 border-b-2 pb-4">
              <div class="flex items-center justify-center flex-col mr-4">
                <p class="font-bold text-sm mb-2">add step</p>
                <NumberInput
                  :min="1"
                  :max="5"
                  :step="1"
                  :defVal="curStep"
                  @changed="updateStep"
                />
              </div>
              <div>
                <p class="text-center text-sm font-bold mb-2">Switch Direction</p>
                <div class="flex justify-center items-center">
                  <button
                  class="
                    text-sm border rounded-md py-1 px-4
                    text-white hover:bg-black bg-slate-400
                    duration-200 mx-2
                  "
                  @click="stepDirection = 'vertical'">vertical</button>
                  <button
                    class="
                      text-sm border rounded-md py-1 px-4
                      text-white hover:bg-black bg-slate-400
                      duration-200 mx-2
                    "
                    @click="stepDirection = 'horizontal'">horizontal</button>
                </div>
              </div>
            </div>
          </div>
          <Step
            :numSteps="numSteps"
            :curStep="curStep"
            :direction="stepDirection"
          />
        </div>
      </template>

      <!-- Switcher -->
      <template v-if="selectedTarget.name === 'Switcher'">
        <div class="flex flex-col items-center justify-center">
          <div class="flex mb-4 border-b-2 pb-4">
            <button
              class="
                text-sm border rounded-md py-1 px-4
                text-white hover:bg-black
                duration-200 mx-2
              "
              :class="[switcherIsEnabled ? 'bg-black' : 'bg-slate-400']"
              @click="switcherIsEnabled = true">enabled</button>
            <button
              class="
                text-sm border rounded-md py-1 px-4
                text-white hover:bg-black
                duration-200 mx-2
              "
              :class="[!switcherIsEnabled ? 'bg-black' : 'bg-slate-400']"
              @click="switcherIsEnabled = false">disabled</button>
          </div>
          <div class="flex flex-col items-center justify-center">
            <Switcher
              :defVal="switcherDefVal"
              :isEnabled="switcherIsEnabled"
              @changed="updateSwitcher"
            />
            <p class="font-bold text-sm">{{ switcherDefVal }}</p>
          </div>
        </div>
      </template>

      <!-- Tabs -->
      <template v-if="selectedTarget.name === 'Tabs'">
        <div class="flex flex-col items-center justify-center">
          <Tabs
            class="mb-4"
            :tabList="tabList"
            :selectedIndex="selectedTanIdx"
            @changed="upadteTabIdx"
          />
          <p class="font-bold text-sm">selectedIndex: {{ selectedTanIdx }}</p>
        </div>
      </template>

      <!-- Textarea -->
      <template v-if="selectedTarget.name === 'Textarea'">
        <div class="flex flex-col items-center justify-center">
          <div class="flex mb-4 border-b-2 pb-4">
            <button
              class="
                text-sm border rounded-md py-1 px-4
                text-white hover:bg-black
                duration-200 mx-2
              "
              :class="[textareaIsError ? 'bg-slate-400' : 'bg-black']"
              @click="textareaIsError = false">normal</button>
            <button
              class="
                text-sm border rounded-md py-1 px-4
                text-white hover:bg-black
                duration-200 mx-2
              "
              :class="[!textareaIsError ? 'bg-slate-400' : 'bg-black']"
              @click="textareaIsError = true">isError</button>
            <button
              class="
                text-sm border rounded-md py-1 px-4
                text-white hover:bg-black
                duration-200 mx-2
              "
              :class="[textareaIsEnabled ? 'bg-black' : 'bg-slate-400']"
              @click="textareaIsEnabled = true">enabled</button>
            <button
              class="
                text-sm border rounded-md py-1 px-4
                text-white hover:bg-black
                duration-200 mx-2
              "
              :class="[!textareaIsEnabled ? 'bg-black' : 'bg-slate-400']"
              @click="textareaIsEnabled = false">disabled</button>
          </div>
          <Textarea
            :placeholder="'Your Textarea Placeholder.'"
            :defVal="textareaDefVal"
            :isError="textareaIsError"
            :errorMessage="textareaErrorMsg"
            :isEnabled="textareaIsEnabled"
            @changed="updateTextarea"
          />
        </div>
      </template>

      <!-- TextInput -->
      <template v-if="selectedTarget.name === 'TextInput'">
        <div class="flex flex-col items-center justify-center">
          <div class="flex mb-4 border-b-2 pb-4">
            <button
              class="
                text-sm border rounded-md py-1 px-4
                text-white hover:bg-black
                duration-200 mx-2
              "
              :class="[textInputIsError ? 'bg-slate-400' : 'bg-black']"
              @click="textInputIsError = false">normal</button>
            <button
              class="
                text-sm border rounded-md py-1 px-4
                text-white hover:bg-black
                duration-200 mx-2
              "
              :class="[!textInputIsError ? 'bg-slate-400' : 'bg-black']"
              @click="textInputIsError = true">isError</button>
            <button
              class="
                text-sm border rounded-md py-1 px-4
                text-white hover:bg-black
                duration-200 mx-2
              "
              :class="[textInputIsEnabled ? 'bg-black' : 'bg-slate-400']"
              @click="textInputIsEnabled = true">enabled</button>
            <button
              class="
                text-sm border rounded-md py-1 px-4
                text-white hover:bg-black
                duration-200 mx-2
              "
              :class="[!textInputIsEnabled ? 'bg-black' : 'bg-slate-400']"
              @click="textInputIsEnabled = false">disabled</button>
          </div>
          <TextInput
            class="w-full !max-w-[100%]"
            :placeholder="'Your TextInput Placeholder.'"
            :defVal="textInputDefVal"
            :isError="textInputIsError"
            :errorMessage="textInputErrorMsg"
            :isEnabled="textInputIsEnabled"
            @changed="updateTextInput"
          />
        </div>
      </template>

      <!-- ToolTips -->
      <template v-if="selectedTarget.name === 'ToolTips'">
        <Tooltips>
          <template #tooltipsContent>
            <p>Lorem ipsum dolor, sit amet<br />consectetur adipisicing elit.<br />Provident, unde.</p>
          </template>
        </Tooltips>
      </template>

      <!-- Upload -->
      <template v-if="selectedTarget.name === 'Upload'">
        <Upload></Upload>
      </template>

      <!-- Verify -->
      <template v-if="selectedTarget.name === 'Verify'">
        <button
          class="
            text-sm border rounded-md py-1 px-4
            text-white bg-slate-400 hover:bg-black
            duration-200 mx-2
          "
          @click="verify">verify</button>
        <Verify :isVerifying="isVerifying" />
      </template>

      <!-- ProgressTab -->
      <template v-if="selectedTarget.name === 'ProgressTab'">
        <div class="flex flex-col items-center justify-center">
          <button
            class="
              text-sm border rounded-md py-1 px-4
              text-white hover:bg-black
              duration-200 mx-2 mb-4
            "
            :class="[progressSelectedTabIdx >= progressTabList.length ? 'bg-enabled pointer-events-none' : 'bg-slate-400']"
            @click="updateProgress">updateProgress</button>
          <ProgressTab
            class="ml-32"
            :progressTabList="progressTabList"
            :selectedIndex="progressSelectedTabIdx"
            :progressStep="progressSelectedStep"
            @changeTab="updateProgressTab"
            @changeStep="updateProgressStep"
          />
        </div>
      </template>

      <!-- ForwardBackwardButtonGroup -->
      <template v-if="selectedTarget.name === 'ForwardBackwardButtonGroup'">
        <div class="flex flex-col items-center justify-center">
          <ForwardBackwardButtonGroup
            class="mb-4"
            :isBackwardEnabled="isBackwardEnabled"
            :isForwardEnabled="isForwardEnabled"
            @backwardTriggered="backwardTriggered"
            @fowardTriggered="fowardTriggered"
          />
        <p class="font-bold text-sm">Page {{ curPageNum }}</p>
        </div>
      </template>

      <!-- SingleFileUpload -->
      <template v-if="selectedTarget.name === 'SingleFileUpload'">
        <SingleFileUpload
          class="border border-gray-900 bg-black px-4 py-2 rounded text-white text-sm"
          :onInputFile="onInputFile"
          :onInputFilter="onInputFilter"
          :onTriggerUpload="onTriggerUpload"
        />
      </template>

      <!-- SimpleNotification -->
      <template v-if="selectedTarget.name === 'SimpleNotification'">
        <div class="flex">
          <button
            class="
              text-sm border rounded-md py-1 px-4
              text-white hover:bg-black
              duration-200 mx-2
            "
            :class="[isShowNotification ? 'bg-enabled pointer-events-none' : 'bg-slate-400']"
            @click="displayNotification(true, 'normal', 'normal description', true, 3000)">normal</button>
          <button
            class="
              text-sm border rounded-md py-1 px-4
              text-white hover:bg-black
              duration-200 mx-2
            "
            :class="[isShowNotification ? 'bg-enabled pointer-events-none' : 'bg-slate-400']"
            @click="displayNotification(true, 'alert', 'alert description', true, 5000)">alert</button>
          </div>
        <SimpleNotification
          :isShow="isShowNotification"
          :message="notificationMsg"
          :notificationType="notificationType"
          :onClickClosed="closeNotification"
        />
      </template>

      <!-- ProjectSettingList -->
      <template v-if="selectedTarget.name === 'ProjectSettingList'">
        <div class="bg-black p-6">
          <UserDataList
            :list="lister.filterItems"
            :headerCols="lister.headerCols"
            :searchVal="lister.searchVal"
            :sortedType="lister.sortedType"
            :productColor="'text-sky-500'"
            @download="lister.downloadItem"
            @edit="lister.copyItem"
            @remove="lister.removeItem"
            @searchChanged="lister.search"
            @sort="lister.sort"
          />
        </div>
      </template>
    </div>
  </div>
</div>
</template>

<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import {
  Listbox,
  ListboxButton,
  ListboxOptions,
  ListboxOption,
} from '@headlessui/vue'
import {
  Buttons,
  AlertPopup,
  Checkbox,
  Dropdown,
  Icon,
  LoadingIndicator,
  Login,
  Notifys,
  NumberInput,
  ProgressBar,
  Slider,
  Step,
  Switcher,
  Tabs,
  Textarea,
  TextInput,
  Tooltips,
  Upload,
  Verify,
  ProgressTab,
  ForwardBackwardButtonGroup,
  SingleFileUpload,
  SimpleNotification
} from '../../../frontend/src/components'

import { useListStore } from './store'
import { UserDataList } from '../../../frontend/src/components/userDataList'

const nameList = reactive([
  { name: "Buttons" },
  { name: "AlertPopup" },
  { name: "Checkbox" },
  { name: "Dropdown" },
  { name: "Icon" },
  { name: "LoadingIndicator" },
  { name: "Login" },
  { name: "Notifys" },
  { name: "NumberInput" },
  { name: "ProgressBar" },
  { name: "Slider" },
  { name: "Step" },
  { name: "Switcher" },
  { name: "Tabs" },
  { name: "Textarea" },
  { name: "TextInput" },
  { name: "ToolTips" },
  { name: "Upload" },
  { name: "Verify" },
  { name: "ProgressTab" },
  { name: "ForwardBackwardButtonGroup" },
  { name: "SingleFileUpload" },
  { name: "SimpleNotification" },
  { name: "ProjectSettingList" }
])

const curIdx = ref<number>(0)
// const selectedTarget.name = ref<string>("")

const getCurIndex = computed(() =>
  curIdx.value + 1 > nameList.length ? 0 : curIdx.value
)

const selectedTarget = ref(nameList[getCurIndex.value])

// Buttons
const buttonsAry = reactive([
  { type: "primary", text: "Primary Btn" },
  { type: "secondary", text: "Secondary Btn" },
  { type: "alert", text: "Alert Btn" },
  { type: "ghost", text: "Ghost Btn" }
])
const buttonsIsEnabled = ref<boolean>(true)

// AlertPopup
const alertPopupTitle = ref<string>("Example Popup")
const alertPopupDes = ref<string>("Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam, nam.")
const isOpenAlertPopup = ref<boolean>(false)
const alertPopupConfirm = () => {
  // do something
  isOpenAlertPopup.value = false
}

// CheckBox
const checkBoxName = ref<string>("Example")
const checkBoxDefVal = ref<boolean>(false)
const checkBoxCheckedBgColor = ref<string>("bg-alert")

// Dropdown
const dropdownList = reactive([
  { name: "option1" },
  { name: "option2" },
  { name: "option3" },
  { name: "option4" },
  { name: "option5" },
])

// Icon
const iconNameList = reactive([
  'notStart',
  'inProgress',
  'done',
  'download',
  'upload']
)

// LoadingIndicator
const isOpenLoadingIndicator = ref<boolean>(false)
const openLoadingIndicator = () => {
  isOpenLoadingIndicator.value = true
  setTimeout(() => {
    isOpenLoadingIndicator.value = false
  }, 1500)
}

// Notifys
const notifyState = ref<"fail" | "stop">("fail")
const isOpenNotifys = ref<boolean>(false)
const openNotifys = (type: "fail" | "stop") => {
  notifyState.value = type
  isOpenNotifys.value = true
  setTimeout(() => { isOpenNotifys.value = false }, 1500)
}

// NumberInput
const numberInputMin = ref<number>(1)
const numberInputMax = ref<number>(100)
const numberInputStep = ref<number>(1)
const numberInputDefVal = ref<number>(0)
const numberInputIsError = ref<boolean>(false)
const numberInputIsEnabled = ref<boolean>(true)
const numberInputErrorMsg = ref<string>("your error message.")

// ProgressBar
const progressNumber = ref<number>(50)
const isShowNumber = ref<boolean>(false)
const updateProgressBar = (val: number) => progressNumber.value = val

// Slider
const sliderMin = ref<number>(0)
const sliderMax = ref<number>(100)
const sliderStep = ref<number>(1)
const sliderVal = ref<number>(0)
const getSliderVal = (val: number) => sliderVal.value = val

// Step
const numSteps = ref<number>(5)
const curStep = ref<number>(1)
const stepDirection = ref<"vertical" | "horizontal">("vertical")
const updateStep = (val: number) => curStep.value = val

// Switcher
const switcherDefVal = ref<boolean>(false)
const switcherIsEnabled = ref<boolean>(true)
const updateSwitcher = (val: boolean) => switcherDefVal.value = val

// Tabs
const tabList = reactive(["tab1", "tab2", "tab3"])
const selectedTanIdx = ref<number>(0)
const upadteTabIdx = (val: number) => selectedTanIdx.value = val

// Textarea
const textareaDefVal = ref<string>("")
const textareaIsError = ref<boolean>(false)
const textareaErrorMsg = ref<string>("your error message.")
const textareaIsEnabled = ref<boolean>(true)
const updateTextarea = (val: string) => textareaDefVal.value = val

// TextInput
const textInputDefVal = ref<string>("")
const textInputIsError = ref<boolean>(false)
const textInputErrorMsg = ref<string>("your error message.")
const textInputIsEnabled = ref<boolean>(true)
const updateTextInput = (val: string) => textInputDefVal.value = val

// Verify
const isVerifying = ref<boolean>(false)
const verify = () => {
  isVerifying.value = true
  setTimeout(() => { isVerifying.value = false }, 1500)
}

// ProgressTab
const progressTabList = reactive([
  { displayName: "progress tab 1" },
  { displayName: "progress tab 2" },
  { displayName: "progress tab 3" }
])
const progressSelectedTabIdx = ref<number>(0)
const progressSelectedStep = ref<number>(1)

const updateProgressTab = (val: number) => progressSelectedTabIdx.value = val
const updateProgressStep = (val: number) => progressSelectedStep.value = val
const updateProgress = () => {
  if (
    progressSelectedTabIdx.value >= progressTabList.length - 1 ||
    progressSelectedStep.value >= progressTabList.length
  ) {
    setTimeout(() => {
      progressSelectedTabIdx.value = 0
      progressSelectedStep.value = 1
    }, 1500)
  }

  progressSelectedTabIdx.value++
  progressSelectedStep.value++
}

// ForwardBackwardButtonGroup
const pageNum: number = 5
const curPageNum = ref<number>(1)
const isBackwardEnabled = ref<boolean>(true)
const isForwardEnabled = ref<boolean>(true)

const backwardTriggered = () => {
  if (curPageNum.value === 2) {
    curPageNum.value--
    isBackwardEnabled.value = false
    isForwardEnabled.value = true
    return
  }

  isBackwardEnabled.value = true
  curPageNum.value--
}
const fowardTriggered = () => {
  if (curPageNum.value === pageNum - 1) {
    curPageNum.value++
    isForwardEnabled.value = false
    isBackwardEnabled.value = true
    return
  }

  isForwardEnabled.value = true
  curPageNum.value++
}

// SingleFileUpload
const onInputFile = () => {}
const onInputFilter = () => {}
const onTriggerUpload = () => {}

// SimpleNotification
const notificationMsg = ref<string>("")
const notificationType = ref<"normal" | "alert">("normal")
const isShowNotification = ref<boolean>(false)
const closeNotification = () => isShowNotification.value = false

let notificationCloseTimeoutId: number = NaN
const displayNotification = (
  show: boolean,
  type: "normal" | "alert" = "normal",
  msg: string,
  isAutoClose: boolean = false,
  timeoutInMilliseconds: number = 10000
) => {
  if (isShowNotification.value === show)
    return
  
  if (!show && !isNaN(notificationCloseTimeoutId)) {
    window.clearTimeout(notificationCloseTimeoutId)
  }

  if (!isAutoClose && isNaN(notificationCloseTimeoutId)) {
    window.clearTimeout(notificationCloseTimeoutId)
  }
  
  isShowNotification.value = show
  notificationType.value = type
  notificationMsg.value = msg

  if (isAutoClose && show) {
    notificationCloseTimeoutId = window.setTimeout(() => {
      isShowNotification.value = false
    }, timeoutInMilliseconds)
  }
}

// ProjectSettingList
const lister = useListStore()
lister.initSorters()
console.log("get sorters", lister.listManager.sorters)

</script>

<style scoped>
.ui-dropdown-customDropdownArrow {
  transform: translateY(-50%) rotateZ(0deg) translateY(0);
  transition: 0.3s cubic-bezier(0.59, 1.39, 0.37, 1.01);
}

.ui-dropdown-customDropdownArrow.open {
  transform: rotateZ(180deg) translateY(50%);
}

</style>