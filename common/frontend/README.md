# 共用元件庫 / 驗證
開發並集中管理所有專案共用的內容。

[元件庫介紹、使用方式與細節](#元件庫介紹)  、
[共用驗證介紹、使用方式與細節](#驗證介紹)

## 共用元件庫快速開始
首先`npm i`下載相關依賴模組
* dev: `npm run dev`
* build: `npm run build`
* preview: `npm run preview`

## 元件庫介紹、使用方式與細節

### 元件庫介紹

專案以Vite為基底並且使用Vue3、Pinia、TypeScript、TailwindCSS、Headlessui/Vue為主軸去開發。
* Vite + Vue3 + Pinia + TypeScript
  * Vite: 前端新型的快速建構工具，提供良好且更快速的開發體驗。
  * Vue3: Composition風格的API，能夠更清楚且簡潔的拆分模組並依據需求，彈性的組合在一起。
  * Pinia: 更直覺的Vue.js狀態管理工具，提供更好的類型管理、擴充、模組化。
  * TypeScript: 強型別的編碼風格以及使用TypeScript提供的方法，編寫更容易擴充、維護、除錯的代碼。
* TailwindCSS: CSS Framework，提供更方便、快速、好擴充的開發體驗，以及之後維護上、管理的方便性。
* Headlessui/Vue: TailwindCSS相關生態的UI工具庫，部分的元件有進行二次封裝(AlertPopup、Dropdown、Switcher、Tabs)。
  
* 文件連結: [Vite](https://vitejs.dev/) | [Vue3](https://vuejs.org/) | [Pinia](https://pinia.vuejs.org/) | [TypeScript](https://www.typescriptlang.org/) | [TailwindCSS](https://tailwindcss.com/) | [Headlessui/Vue](https://headlessui.com/)

### 使用方式與細節

[AlertPopup](#alertpopup) |
[Buttons](#buttons) |
[Checkbox](#checkbox) |
[Dropdown](#dropdown) |
[Icon](#icon) |
[LoadingIndicator](#loadingindicator) |
[NumberInput](#numberinput) |
[ProgressBar](#progressbar) |
[Slider](#slider) |
[Step](#step) |
[Switcher](#switcher) |
[Tabs](#tabs) |
[TextInput](#textinput) |
[ToolTips](#tooltips)  |
[Textarea](#textarea)  |
[Verify](#verify)  |
[Upload](#upload)  |
[SingleFileUpload](#singlefileupload)  |
[ForwardBackwardButtonGroup](#forwardbackwardbuttongroup)  |
[ProgressTab](#progresstab)  |
[SimpleNotification](#simplenotification)  |
[Notifys](#notifys)  |
[Verify](#verify)


#### AlertPopup

---

`props`: title、description、isOpen
  * 初始化
    * title(string): 標題。
    * description(string): 內容。

  * 狀態
    * isOpen: 用來控制該元件目前的狀態。

`emits`: confirm(string)、cancel(string)

`運作邏輯`: 該元件的開關由外部決定(isOpen)，並在confirm、cancel button上提供event且觸發時讓父元件知道，再由外部元件邏輯決定該元件的狀態。

`example:`
```vue
<template>
  <AlertPopup
    :title="title"
    :description="description"
    :isOpen="isOpen"
    @confirm="confirm"
    @cancel="cancel"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { AlertPopup } from 'common/frontend/src/components'

const title = ref<string>("your title")
const description = ref<string>("your description")
const isOpen = ref<boolean>(false)

const confirm = (val: string) => {
  // do something...
}
const cancel = (val: string) => {
  // do something...
}

</script>
```

<br/>

#### Buttons

---

`props`: buttonType、buttonText、isNormalSize、isEnabled
  * 初始化
    * buttonType(string): 必填，primary、secondary、alert、ghost(目前種類)。
    * buttonText(string): 必填，按鈕文字。
    * isNormalSize(boolean): 預設為正常尺寸。

  * 狀態
    * isEnabled: 決定button目前的狀態。

  * 新增按鈕種類: 可在tailwind.config中新增自訂色碼、或使用tailwind預設色碼，並在元件內部動態class中新增種類。

`NamedSlot`: #icon，可決定是否為有icon的按鈕。

`運作邏輯`: 給予指定參數初始化，並能用狀態值控制元件是否可用。

`example:`
```vue
<template>
  <Buttons
    :buttonType="btnType"
    :buttonText="btnText"
    :isEnabled="isEnabled"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Buttons } from 'common/frontend/src/components'

const btnType = ref<string>("your type")
const btnText = ref<string>("your button text")
const isEnabled = ref<boolean>(true)

</script>
```
<br/>

#### Checkbox

---

`props`: name、defVal、isDisabled、checkedColor
  * 初始化
    * name(string): 為checkbox的name。
    * defVal(boolean): 必填，設定初始默認狀態。
    * checkedColor(string): 必填(tailwindCSS的色票class: 例如bg-green-300)，設定checked狀態的顏色。

  * 狀態
    * isDisabled: 決定checkbox目前狀態。

`emits`: isChecked(boolean)。

`運作邏輯`: 給予指定參數初始化，並能用狀態值控制元件是否可用，且能在該元件狀態變化時在父元件拿到當前變化值。

`example:`
```vue
<template>
  <Checkbox
    :name="name"
    :isDisabled="isDisabled"
    :defVal="defState"
    :checkedColor="checkedColor"
    @isChecked="getCheckBoxState"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Checkbox } from 'common/frontend/src/components'

const name = "your checkbox name"
const isDisabled = ref<boolean>(false)
const defState = ref<boolean>(true)
const checkedColor = ref<string>("bg-green-300")

const getCheckBoxState = (val: boolean) => {
  // do something
}

</script>
```

<br/>

#### Dropdown

---

`props`: list
  * 初始化
    * list(Array<{}>): 必填
      * id(number): 選項id。
      * name(string): 選項名稱。
      * unavailable(boolean): 該選項是否可用。
      * 更多客製化選項...

`emits`: changed(string)

`運作邏輯`: 給予指定參數初始化，並能在該元件狀態變化時在父元件拿到當前變化值。

`example:`
```vue
<template>
  <Dropdown
    :list="list"
    @changed="changed"
  />

</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { Dropdown } from 'common/frontend/src/components'

const list = reactive([
  {
    id: 1,
    name: "your option name",
    unavailable: true
  }
])

const changed = (val: string) => {
  // do something
}

</script>

```
<br/>

#### Icon

---

`props`: iconName
  * 初始化
    * iconName(string): 決定icon的類型，目前總共提供5種分別為以下
      * notStart
      * inProgress
      * done
      * download
      * upload

  * 新增icon種類: 在assets/img下新增該icon，並在index.ts中import該icon並export出去，接著在Icon元件中import該icon。

`運作邏輯`: 給予指定參數初始化。

`example:`
```vue
<template>
  <Icon :iconName="iconName" />
</template>

<script lang="ts" setup>
import { Icon } from 'common/frontend/src/components'

const iconName = "your icon type"

</script>
```
<br/>

#### LoadingIndicator

---

`props`: isVisible
  * 狀態
    * isVisible(boolean): 決定目前元件狀態。

`運作邏輯`: 給予狀態值決定該元件狀態。

`example:`
```vue
<template>
  <LoadingIndicator :isVisible="isVisible" />
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { LoadingIndicator } from 'common/frontend/src/components'

const isVisible = ref<boolean>(false)

</script>
```
<br/>

#### NumberInput

---

`props`: min、max、step、isEnabled、defVal、isError、errorMessage
  * 初始化
    * min(number): 必填，最小限值。
    * max(number): 必填，最大限值。
    * step(number): 必填，累進值。
    * defVal(number | string): 默認值。

  * 狀態
    * isEnabled(boolean): 決定目前元件狀態。
    * isError(boolean): 元件驗證結果是否有誤。
    * errorMessage(string): 元件驗證有錯誤的訊息。

`emits`: changed(number)

`運作邏輯`: 給予指定參數初始化，並能使用狀態值改變元件狀態，且能在該元件狀態變化時在父元件拿到當前變化值。

`example:`
```vue
<template>
  <NumberInput
    :min="min"
    :max="max"
    :step="step"
    :defVal="defVal"
    :isEnabled="isEnabled"
    :isError="isError"
    :errorMessage="errorMessage"
    @changed="changed"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { NumberInput } from 'common/frontend/src/components'

const isEnabled = ref<boolean>(true)
const min = ref<number>(1)
const max = ref<number>(100)
const step = ref<number>(1)
const defVal = ref<number>(100)
const isError = ref<boolean>(false)
const errorMessage = ref<string>("error message")

const changed = (val: number | string) => {
  // do something
}

</script>
```
<br/>

#### ProgressBar

---

`props`: progressNumber、isShowNumber
  * 初始化
    * progressNumber(number): 當前進度數字。

  * 狀態
    * isShowNumber(boolean): 是否顯示進度數字。

`運作邏輯`: 給予指定參數初始化，並能用狀態值決定是否顯示當前進度數字。

`example:`
```vue
<template>
  <ProgressBar
    :progressNumber="number"
    :isShowNumber="isShowNumber"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { ProgressBar } from 'common/frontend/src/components'

const number = ref<number>(0)
const isShowNumber = ref<boolean>(false)

</script>
```
<br/>

#### Slider

---

`props`: min、max、step、isEnabled
  * 初始化
    * min(number): 必填，最小限值。
    * max(number): 必填，最大限值。
    * step(number): 必填，累進值。

  * 狀態
    * isEnabled(boolean): 決定目前元件狀態。

`emits`: changed(number)

`運作邏輯`: 給予指定參數初始化，並能使用狀態值改變元件狀態，且能在該元件狀態變化時在父元件拿到當前變化值。

`example:`
```vue
<template>
  <Slider
    :min="min"
    :max="max"
    :step="step"
    :isEnabled="isEnabled"
    @changed="changed"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Slider } from 'common/frontend/src/components'

const min = ref<number>(1)
const max = ref<number>(100)
const step = ref<number>(1)
const isEnabled = ref<boolean>(false)

const changed = (val: number) => {
  // do something
}

</script>
```
<br/>

#### Step

---

`props`: numSteps、curStep、direction
  * 初始化
    * numSteps(number): 總共步驟。
    * curStep(number): 當前步驟。
    * direction(string): 元件內容的排列方向(有horizontal、vertical兩種類別)，預設為vertical。

`運作邏輯`: 給予指定參數初始化元件。

`example:`
```vue
<template>
  <Step
    :numSteps="numSteps"
    :curStep="curStep"
    :direction="direction"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Step } from 'common/frontend/src/components'

const numSteps = 5
const curStep = ref<number>(3)
const direction = ref<string>("your direction type")

</script>
```
<br/>

#### Switcher

---

`props`: isEnabled、defVal
  * 初始化
    * defVal(boolean): 默認值。

  * 狀態
    * isEnabled: 決定目前元件狀態。

`emits`: changed(boolean)

`運作邏輯`: 給予指定參數初始化，並能使用狀態值改變元件狀態，並能在該元件狀態變化時在父元件拿到當前變化值。

`example:`
```vue
<template>
  <Switcher
    :isEnabled="isEnabled"
    :defVal="defVal"
    @changed="changed"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Switcher } from 'common/frontend/src/components'

const isEnabled = ref<boolean>(true)
const defVal = ref<boolean>(false)

const changed = (val: boolean) => {
  // do something
}

</script>
```
<br/>

#### Tabs

---

`props`: tabList、errorTabIdxs、selectedIndex
  * 初始化
    * tabList(array): 所有tab的名稱。
    * errorTabIdxs(array): 錯誤的tab名稱。
    * selectedIndex(number): 目前選擇的tab的index。

`NamedSlot`: #{n}，依據tabList長度決定有幾個插槽，根據數字對應。

`運作邏輯`: 給予指定參數初始化元件，並且必須提供相對應tab數量的數字命名插槽內容給該元件。

`example:`
```vue
<template>
  <Tabs :tabList="tabList">
    <template #1>your nameSlot1 content</template>
    <template #2>your nameSlot2 content</template>
    <template #3>your nameSlot3 content</template>
    <template #4>your nameSlot4 content</template>
    <template #5>your nameSlot5 content</template>
    <template #6>your nameSlot6 content</template>
  </Tabs>

</template>

<script lang="ts" setup>
import { Tabs } from 'common/frontend/src/components'

const tabList = [
  "component1",
  "component2",
  "component3",
  "component4",
  "component5",
  "component6"
]

</script>
```
<br/>

#### TextInput

---

`props`: placeholder、isEnabled、defVal、isError、errorMessage、isSpellcheckEnabled
  * 初始化
    * placeholder(string): 提示內容。
    * defVal(string): 默認值。
    * isSpellcheckEnabled(boolean): 是否限制文法([詳細內容請參閱issue194](https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/194))。

  * 狀態
    * isEnabled(boolean): 決定目前元件狀態。
    * isError(boolean): 元件驗證是否有誤。
    * errorMessage(string): 元件驗證錯誤顯示內容。

`emits`: changed(string)

`運作邏輯`: 給予指定參數初始化，並能使用狀態值改變元件狀態，並能在該元件狀態變化時在父元件拿到當前變化值。

`example:`
```vue
<template>
  <TextInput
    :defVal="defVal"
    :isEnabled="isEnabled"
    :isError="isError"
    :errorMessage="errorMessage"
    @changed="changed"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { TextInput } from 'common/frontend/src/components'

const placeholder = "your placeholder"
const isEnabled = ref<boolean>(true)
const defVal = ref<string>("Hello TextInput")
const isError = ref<boolean>(false)
const errorMessage = ref<string>("")

const changed = (val: string) => {
  // do something
}

</script>
```
<br/>

#### ToolTips

---

`NamedSlot`: #tooltip，決定該元件顯示的內容。

`運作邏輯`: 提供給插槽的內容為元件顯示的內容。

`example:`
```vue
<template>
  <ToolTips>
    <template #tooltip>
      <!-- your nameSlot content -->
      <img src="" alt="">
      <p>Hello World</p>
    </template>
  </ToolTips>

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { ToolTips } from 'common/frontend/src/components'

</script>
```
<br/>

#### Textarea

---

`props`: placeholder、isEnabled、defVal、isError、errorMessage、isSpellcheckEnabled
  * 初始化
    * placeholder(string): 提示內容。
    * defVal(string): 默認值。
    * isSpellcheckEnabled(boolean): 是否限制文法([詳細內容請參閱issue194](https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/194))。

  * 狀態
    * isEnabled(boolean): 決定目前元件狀態。
    * isError(boolean): 元件驗證結果。
    * errorMessage(string): 元件驗證錯誤顯示內容。

`emits`: changed(string)

`運作邏輯`: 給予指定參數初始化，並能使用狀態值改變元件狀態，並能在該元件狀態變化時在父元件拿到當前變化值。

`example:`
```vue
<template>
  <Textarea
    :placeholder="placeholder"
    :defVal="defVal"
    :isEnabled="isEnabled"
    :isError="isError"
    :errorMessage="errorMessage"
    @changed="changed"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Textarea } from 'common/frontend/src/components'

const placeholder = ref<string>("your placeholder")
const isEnabled = ref<boolean>(true)
const defVal = ref<string>("Hello Textarea")
const isError = ref<boolean>(false)
const errorMessage = ref<string>("")

const changed = (val: string) => {
  // do something
}

</script>
```
<br/>

#### Verify

---

`props`: isVerifying
  * 狀態
    * isVerifying(boolean): 決定目前元件狀態。

`運作邏輯`: 使用狀態值去操作元件狀態。

`example:`
```vue
<template>
  <Verify :isVerifying="isVerifying" />
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Verify } from 'common/frontend/src/components'

const isVerifying = ref<boolean>(false)

</script>
```
<br/>

#### Upload

---

`props`: postAction、putAction、multiple、maximum、accept、extensions
  * 初始化
    * postAction(string): 上傳的url。
    * putAction(string): 上傳的url(put優先)。
    * multiple(boolean): 是否允許多個文件上傳。
    * maximum(number): 最大文件數。
    * accept(string): 接受的內容。
    * extensions(string || regExp || array): 上傳檔案的後綴。
  * 更多細節配置請參閱文件: [vue-upload-component](https://lian-yue.github.io/vue-upload-component/#/zh-cn/documents)

`emits`: changed(string)

`運作邏輯`: 依據需求設定該元件接受的上傳配置。

`example:`
```vue
<template>
  <Upload
    :postAction="postAction"
    :putAction="putAction"
    :multiple="multiple"
    :maximum="maximum"
    :accept="accept"
    :extensions="stringTypeExtensions"
  />

</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { Upload } from 'common/frontend/src/components'

const postAction = ref<string>("upload/post.php")
const putAction = ref<string>("upload/put.php")
const accept = ref<string>("image/png,image/gif,image/jpeg,image/webp")
const multiple = ref<boolean>(false)
const maximum = ref<number>(10)

const stringTypeExtensions = ref<string>("jpg,gif,png,webp")
const regExpTypeExtensions = ref<regExp>("/\.(gif|jpe?g|png|webp)$/i")
const arrayTypeExtensions = reactive<array>(["jpg", "gif", "png", "webp"])

</script>
```
<br/>

#### SingleFileUpload

---

`props`: name、formLabel、postAction、acceptFileFormat、extensions、classes、outputFile、onInputFilter、onTriggerUpload
  * 初始化
    * name(string): input name屬性。
    * formLabel(string): 上傳的url。
    * postAction(string): 上傳的url(put優先)。
    * acceptFileFormat(string): 接受的內容。
    * extensions(string): 上傳檔案的後綴。
    * classes(Array(string) | undefined): icon的class。
    * onInputFile((...args: any[]) => any): 詳閱下方文件連結(input-file)。
    * onInputFilter((...args: any[]) => any): 詳閱下方文件連結(input-filter)。
    * onTriggerUpload((files: any, instance: any) => any)?: 自訂的上傳方式(最高優先度)。

  * 更多細節配置請參閱文件: [vue-upload-component](https://lian-yue.github.io/vue-upload-component/#/zh-cn/documents)

`運作邏輯`: 依據需求設定該元件接受的上傳配置。

`example:`
```vue
<template>
  <SingleFileUpload
    :formLabel="formLabel"
    :extensions="extensions"
    :onInputFile="onInputFile"
    :onInputFilter="onInputFilter"
    :onTriggerUpload="onTriggerUpload"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { SingleFileUpload } from 'common/frontend/src/components'

const formLabel = ref<string>("選擇之前的檔案")
const extensions = ref<string>("py")
const onInputFile = () => {
  // do something
}
const onInputFilter = () => {
  // do something
}
const onTriggerUpload = () => {
  // do something
}


</script>
```
<br/>


#### ForwardBackwardButtonGroup

---

`props`: isBackwardEnabled、isForwardEnabled
  * 狀態
    * isBackwardEnabled(boolean): 是否能退後。
    * isForwardEnabled(boolean): 是否能前進。

`emits`: backwardTriggered、fowardTriggered
  * backwardTriggered(string): 觸發事件類型(backward)。
  * fowardTriggered(string): 觸發事件類型(forward)。

`運作邏輯`: 將觸發的事件emits出去交由外面邏輯控制該元件是否能切換頁面。

`example:`
```vue
<template>
  <ForwardBackwardButtonGroup
    :isBackwardEnabled="isBackwardEnabled"
    :isForwardEnabled="isForwardEnabled"
    @backwardTriggered="backwardTriggered"
    @fowardTriggered="fowardTriggered"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { ForwardBackwardButtonGroup } from 'common/frontend/src/components'

const isBackwardEnabled = ref<boolean>(false)
const isForwardEnabled = ref<boolean>(true)
const backwardTriggered = () => {
  // do something
}
const fowardTriggered = () => {
  // do something
}


</script>
```
<br/>


#### ProgressTab

---

`props`: progressTabList、selectedIndex、progressStep
  * 初始化
    * progressTabList(array): 進度清單。

  * 狀態
    * selectedIndex(number): 目前選擇的位置。
    * progressStep(number): 目前進度的位置。

`emits`: changStep、changeTab
  * changStep(number): 改變進度觸發。
  * changeTab(number): 切換位置觸發。

`運作邏輯`: 將觸發的事件emits出去交由外面邏輯控制該元件是否能切換頁面。

`example:`
```vue
<template>
  <ProgressTab
    :progressTabList="progressTabList"
    :selectedIndex="selectedIndex"
    :progressStep="progressStep"
    @changStep="changStep"
    @changeTab="changeTab"
  />

</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { ProgressTab } from 'common/frontend/src/components'

const progressTabList = reactive(["step1", "step2", "step3", "step4"])
const selectedIndex = ref<number>(0)
const progressStep = ref<number>(1)
const changStep = () => {
  // do something
}
const changeTab = () => {
  // do something
}


</script>
```
<br/>


#### SimpleNotification

---

`props`: isShow、message、message2、notificationType
  * 狀態
    * isShow(boolean): 是否開啟。
    * message(string): 訊息一。
    * message2?(string): 訊息二，可選。
    * notificationType("normal" | "alert"): 元件狀態的類型。
    * onClickClosed(function => void): 點擊關閉該Notification。

`運作邏輯`: 將目前操作結果的內容給該元件並渲染出來。

`example:`
```vue
<template>
  <SimpleNotification
    :isShow="isNotificationVisible"
    :message="notificationMessage"
    :notificationType="notificationType"
    :onClickClosed="onClickClosed"
  />

</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { SimpleNotification } from 'common/frontend/src/components'

const isNotificationVisible = ref<boolean>(false)
const notificationMessage = ref<string>("")
const notificationType = ref<string>("normal")
const onClickClosed = () => isNotificationVisible = false


</script>
```
<br/>


#### Notifys

---

`props`: state
  * state("stop" | "fail"): 狀態的類型。

`運作邏輯`: 根據狀態顯示相應的內容提示。

`example:`
```vue
<template>
  <Notifys
    :state="state"
  />

</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { Notifys } from 'common/frontend/src/components'

const state = ref<string>("stop")

</script>
```
<br/>


## 共用驗證介紹、使用方式與細節

### 驗證介紹

將共用的驗證模式邏輯集中管理、維護，以便將來其他專案能夠使用。

### 使用方式與細節

檔案位置: common/frontend/validator。

使用方式: 請import該folder至要使用的地方並取出要使用的內容，並依照規則使用，如下方範例。
```ts
import getValidator from 'common/frontend/src/validator'
import { type NumberRange } from 'common/frontend/src/validator'
import { type ErrorDetail } from 'common/frontend/src/validator'

// example: 請依照文件中提供的名稱取得該驗證方法並依照規則使用之，以下是在store中使用。
example(val: string) {
  // 使用key name去拿取validator
  const errors = getValidator("your validator name").validate(val)
  // 將驗證結果存放於store errors中，更詳細請參閱集中驗證的檔案。
  this.errors.yourKey.isError = errors.length > 0;
  this.errors.yourKey.errorRes = errors.map((e) => e.errorRes).join(",")
}
```
以下快速查找的名稱分別對應validator裡的Class name。

[RequiredField](#requiredfieldvaliator) |
[SparkRamDriver](#sparkramdriver) |
[SparkRamExecutor](#sparkramexecutor) |
[LabelTableName](#labeltablename) |
[LabelColName](#labelcolname) |
[LabelTimeColName](#labeltimecolname) |
[LabelFieldName](#labelfieldname) |
[DatabaseName](#databasename) |
[FeatureIncluded、FeatureExcluded、ReferenceTables](#tablelist) |
[KeyTableName](#keytablename) |
[KeyIdCol](#keyidcol) |
[CompareDataIsSame](#comparedataissame) |
[ProjectName](#projectnamevalidator) |
[CommonNumber](#commonnumbervalidator) |
[CpuCoreNumber、NumExecutors、NumberRange](#commonnumberrangevalidator)
[DataStreamName](#datastreamnamevalidator)
[DataStreamNameHasDuplicatedValues](#datastreamnameduplicatedvaluesvalidator)




#### RequiredFieldValiator

----

驗證格式: 驗證該欄位是否為必填欄位。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "必填欄位" }]`。

<br />

#### SparkRamDriver

----

驗證格式: 頭尾符合、只接受單一值。接受一個任意數字開頭(接受到小數點後兩位)，且接著GB或MB(不分大小寫)的值。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "記憶體數量不正確, 請輸入 2GB, 0.5GB, 128MB" }]`。

<br />

#### SparkRamExecutor

----

驗證格式: 頭尾符合，只接受單一值。接受一個任意數字開頭(接受到小數點後兩位)，且接著GB或MB(不分大小寫)的值。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "記憶體數量不正確, 請輸入 2GB, 0.5GB, 128MB" }]`。

<br />

#### LabelTableName

----

驗證格式: 頭尾符合、接受多個值。接受一個或多個以英文(不分大小寫)、數字、底線符號(_)、點符號(.)混合的值且以逗點、空白鍵做為多個的區隔條件，結尾則必須符合上述條件且不能有空白鍵和逗點。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "請輸入英文、數字、底線符號(_)、點符號(.)" }]`。

<br />

#### LabelColName

----

驗證格式: 頭尾符合、接受多個值。接受一個或多個以英文(不分大小寫)、數字、底線符號(_)混合的值且以逗點、空白鍵做為多個的區隔條件，結尾則必須符合上述條件且不能有空白鍵和逗點。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "欄位名稱不合理, 請輸入英文、數字、底線符號(_)" }]`。

<br />

#### LabelTimeColName

----

驗證格式: 頭尾符合，只接受單一值。接受一個英文(不分大小寫)、數字、底線(_)混合的值。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "欄位名稱不合理, 請輸入英文、數字、底線符號(_)" }]`。

<br />

#### LabelFieldName

----

驗證格式: 頭尾符合，只接受單一值。接受一個英文(不分大小寫)、數字、底線(_)混合的值。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "欄位名稱不合理" }]`。

<br />

#### DatabaseName

----

驗證格式: 頭尾符合、接受多個值。接受一個或多個以英文(不分大小寫)、數字、底線符號(_)、#、$混合的值且以逗點、空白鍵做為多個的區隔條件，結尾則必須符合上述條件且不能有空白鍵和逗點。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "資料庫名稱不合理" }]`。

<br />

#### TableList

----

驗證格式: 頭尾符合、接受多個值。接受一個或多個以英文(不分大小寫)、數字、底線符號(_)、點符號(.)混合的值且以逗點、空白鍵做為多個的區隔條件，結尾則必須符合上述條件且不能有空白鍵和逗點。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "欄位不合理" }]`。

<br />

#### KeyTableName

----

驗證格式: 頭尾符合、接受多個值。接受一個或多個以英文(不分大小寫)、數字、底線符號(_)、點符號(.)混合的值且以逗點、空白鍵做為多個的區隔條件，結尾則必須符合上述條件且不能有空白鍵和逗點。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "資料表名稱不合理" }]`。

<br />

#### KeyIdCol

----

驗證格式: 頭尾符合、接受多個值。接受一個或多個以英文(不分大小寫)、數字、底線符號(_)、點符號(.)混合的值且以逗點、空白鍵做為多個的區隔條件，結尾則必須符合上述條件且不能有空白鍵和逗點。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "ID 欄位不合理" }]`。

<br />

#### KeyTimeCol

----

驗證格式: 頭尾符合、接受多個值。接受一個或多個以英文(不分大小寫)、數字、底線符號(_)、點符號(.)混合的值且以逗點、空白鍵做為多個的區隔條件，結尾則必須符合上述條件且不能有空白鍵和逗點。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "時間欄位不合理" }]`。

<br />

#### CompareDataIsSame

----

驗證格式: 比對兩個欄位的值是否有重複。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "不應該有重複的值" }]`。

<br />

#### ProjectNameValidator

----

驗證格式: 頭尾符合、只接受一個值。接受一個中文、英文(不分大小寫)、數字混合且長度介於3~100的值。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗1(空值): 回傳`[{ isError: true, errorRes: "專案名稱不能沒有" }]`。

驗證失敗2(不符合格式): 回傳`[{ isError: true, errorRes: "名稱不可用" }]`。

驗證失敗3(內容過短): 回傳`[{ isError: true, errorRes: "名字太短" }]`。

<br />

#### CommonNumberValidator

----

驗證格式: 值是否大於等於最大安全整數、小於等於最小安全整數、等於負無窮大、等於正無窮大。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "不合法的數字" }]`。

<br />

#### CommonNumberRangeValidator

----

驗證格式: 值是否符合特定區間。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗(小於指定區間): 回傳`[{ isError: true, errorRes: "數字不合法, 最小是${min}" }]`。

驗證失敗(大於指定區間): 回傳`[{ isError: true, errorRes: "數字不合法, 最大是${max}" }]`。

<br />

#### DataStreamName

----

驗證格式: 頭尾符合，接受一個包含英文(不分大小寫)、數字、底線符號(_)的值。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "名稱格式錯誤" }]`。

<br />

#### DataStreamNameHasDuplicatedValues

----

驗證格式: 比對該值與目標陣列中的值是否有重複。

驗證成功: 回傳type為ErrorDetail的空陣列。

驗證失敗: 回傳`[{ isError: true, errorRes: "不應該有重複的名稱" }]`。