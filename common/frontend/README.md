# 共用元件庫
開發所有專案共用元件。

## 快速開始
首先`npm i`下載相關依賴模組
* dev: `npm run dev`
* build: `npm run build`
* preview: `npm run preview`

## 元件庫介紹、使用方式與細節

### 介紹

專案基底為Vite + Vue3 + TypeScript + tailwindCSS + headlessui/vue。
* Vite + Vue3 + TypeScript
  * Vite: 為前端新型的快速建構工具，提供良好且更快速的開發體驗。
  * Vue3: Composition風格的API，能夠更清楚且簡潔的拆分模組並依據需求，彈性的組合在一起。
  * TypeScript: 使用強型別的編碼風格以及TypeScript提供的方法，編寫更容易擴充、維護、除錯的代碼。
* headlessui
  * 部分元件使用headlessui提供的UI進行二次封裝(AlertPopup、Dropdown、Switcher、Tabs)。
* tailwindCSS
  * @apply: 是tailwind提供組合class方法，非特殊情況請都用inline-style的方式在template上撰寫，或是使用computed or function的方式return inline style template。
  
* 文件連結: [Vite](https://vitejs.dev/) | [Vue3](https://vuejs.org/) | [TypeScript](https://www.typescriptlang.org/) | [tailwindCSS](https://tailwindcss.com/) | [headlessui/vue](https://headlessui.com/)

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
[Textarea](#Textarea)  |
[Verify](#Verify)  |
[Upload](#Upload)  |
[SingleFileUpload](#SingleFileUpload)  |
[ForwardBackwardButtonGroup](#ForwardBackwardButtonGroup)  |
[ProgressTab](#ProgressTab)


#### AlertPopup

---

`props`: config、isOpen
  * 初始化:
    * config(object):
      * title(string): 標題。
      * description(string): 內容。
  * 狀態:
    * isOpen: 用來控制該元件目前的狀態。

`emits`: confirm(string)、cancel(string)

`運作邏輯`: 該元件的開關由外部決定(isOpen)，並在confirm、cancel button上提供event且觸發時讓父元件知道，再由外部元件邏輯決定該元件的狀態。

`example:`
```vue
<template>
  <AlertPopup
    :config="config"
    :isOpen="isOpen"
    @confirm="confirm"
    @cancel="cancel"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { AlertPopup } from 'common/frontend/src/components'

const config = {
  title: "your title",
  description: "your description"
}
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

`props`: config、isDisabled
  * 初始化:
    * config(object):
      * buttonType(string): primary、secondary、alert、ghost(目前種類)。
      * buttonText(string): 按鈕文字。
      * isNormalSize(boolean): 預設為正常尺寸。
  * 狀態:
    * isDisabled: 決定button目前的狀態。
  * 新增按鈕種類: 可在tailwind.config中新增自訂色碼、或使用tailwind預設色碼，並在元件內部動態class中新增種類。
`NamedSlot`: #icon，可決定是否為有icon的按鈕。

`運作邏輯`: 給予指定參數初始化，並能用狀態值控制元件是否可用。

`example:`
```vue
<template>
  <Buttons
    :config="config"
    :isDisabled="isDisabled"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Buttons } from 'common/frontend/src/components'

const config = {
  buttonType: "your type",
  buttonText: "your button text",
  isNormalSize: true
}
const isDisabled = ref<boolean>(false)

</script>
```
<br/>

#### Checkbox

---

`props`: name、defVal、isDisabled
  * 初始化:
    * name(string): 為checkbox的name。
    * defVal(boolean): 初始默認狀態。
  * 狀態:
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
    @isChecked="getCheckBoxState"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Checkbox } from 'common/frontend/src/components'

const name = "your checkbox name"
const isDisabled = ref<boolean>(false)
const defState = ref<boolean>(true) 

const getCheckBoxState = (val: boolean) => {
  // do something
}

</script>
```

<br/>

#### Dropdown

---

`props`: list
  * 初始化:
    * list(array[{}]):
      * id(number): 選項id。
      * name(string): 選項名稱。
      * unavailable(boolean): 是否可用。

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
  * 初始化:
    * iconName(string): 決定icon的類型(總共提供5種分別為notStart、inProgress、done、download、upload)。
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
  * 狀態:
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

`props`: config、isDisabled、defVal、isError、errorMessage
  * 初始化:
    * config(object):
      * min(number): 最小限值。
      * max(number): 最大限值。
      * step(number): 累進值。
    * defVal(number): 默認值。
  * 狀態:
    * isDisabled(boolean): 決定目前元件狀態。
    * isError(boolean): 元件驗證結果。
    * errorMessage(string): 元件驗證錯誤顯示內容。

`emits`: changed(number)

`運作邏輯`: 給予指定參數初始化，並能用狀態值控制元件是否可用，且能在該元件狀態變化時在父元件拿到當前變化值。

`example:`
```vue
<template>
  <NumberInput
    :config="config"
    :defVal="defVal"
    :isDisabled="isDisabled"
    :isError="isError"
    :errorMessage="errorMessage"
    @changed="changed"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { NumberInput } from 'common/frontend/src/components'

const config = {
  min: 0,
  max: 100,
  step: 1
}

const isDisabled = ref<boolean>(false)
const defVal = ref<number>(100)
const isError = ref<boolean>(false)
const errorMessage = ref<string>("")

const changed = (val: number) => {
  // do something
}

</script>
```
<br/>

#### ProgressBar

---

`props`: progressNumber、isShowNumber
  * 初始化:
    * progressNumber(number): 當前進度數字。
  * 狀態:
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

`props`: config、isEnabled
  * 初始化:
    * config(object):
      * min(number): 最小限值。
      * max(number): 最大限值。
      * step(number): 累進值。
  * 狀態:
    * isEnabled(boolean): 決定目前元件狀態。

`emits`: changed(number)

`運作邏輯`: 給予指定參數初始化，並能用狀態值控制元件是否可用，且能在該元件狀態變化時在父元件拿到當前變化值。

`example:`
```vue
<template>
  <Slider
    :config="config"
    :isEnabled="isEnabled"
    @changed="changed"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Slider } from 'common/frontend/src/components'

const config = {
  min: 0,
  max: 100,
  step: 1
}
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
  * 初始化:
    * numSteps(number): 總共步驟。
    * curStep(number): 當前步驟。
    * direction(string): 元件內容的排列方向(有horizontal、vertical兩種類別)，預設為vertical。

`運作邏輯`: 給予指定參數初始化物件並顯示當前步驟狀態。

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

`props`: config、isDisabled、defVal
  * 初始化:
    * config(object):
      * errorText(string): 錯誤提示文字。
    * defVal(boolean): 默認值。
  * 狀態: isDisabled(boolean)
    * isDisabled: 決定目前元件狀態。
  

`emits`: changed(boolean)

`運作邏輯`: 給予指定參數初始化，可控制元件狀態，並能在該元件狀態變化時在父元件拿到當前變化值。

`example:`
```vue
<template>
  <Switcher
    :config="config"
    :isDisabled="isDisabled"
    :defVal="defVal"
    @changed="changed"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Switcher } from 'common/frontend/src/components'

const config = reactive({
  errorText: "error!!!"
})
const isDisabled = ref<boolean>(false)
const defVal = ref<boolean>(false)

const changed = (val: boolean) => {
  // do something
}

</script>
```
<br/>

#### Tabs

---

`props`: tabList
  * 初始化:
    * tabList(array): 包含所有tab的名稱。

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

`props`: config、isDisabled、defVal、isError、errorMessage
  * 初始化:
    * config(object):
      * placeholder(string): 提示內容。
    * defVal(string): 默認值。
  * 狀態:
    * isDisabled(boolean): 決定目前元件狀態。
    * isError(boolean): 元件驗證結果。
    * errorMessage(string): 元件驗證錯誤顯示內容。

`emits`: changed(string)

`運作邏輯`: 給予指定參數初始化，並能在該元件狀態變化時在父元件拿到當前變化值。

`example:`
```vue
<template>
  <TextInput
    :config="config"
    :defVal="defVal"
    :isDisabled="isDisabled"
    :isError="isError"
    :errorMessage="errorMessage"
    @changed="changed"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { TextInput } from 'common/frontend/src/components'

const config = {
  placeholder: "your placeholder",
}
const isDisabled = ref<boolean>(false)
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

`props`: config、isDisabled、defVal、isError、errorMessage
  * 初始化:
    * config(object): 
      * placeholder(string): 提示內容。
    * defVal(string): 默認值。
  * 狀態:
    * isDisabled(boolean): 決定目前元件狀態。
    * isError(boolean): 元件驗證結果。
    * errorMessage(string): 元件驗證錯誤顯示內容。

`emits`: changed(string)

`運作邏輯`: 給予指定參數初始化，並能在該元件狀態變化時在父元件拿到當前變化值。

`example:`
```vue
<template>
  <Textarea
    :config="config"
    :defVal="defVal"
    :isDisabled="isDisabled"
    :isError="isError"
    :errorMessage="errorMessage"
    @changed="changed"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Textarea } from 'common/frontend/src/components'

const config = {
  placeholder: "your placeholder",
}
const isDisabled = ref<boolean>(false)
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

`運作邏輯`: 在元件身上掛上class去操作或是把原件當成router path的方式去控制。

`example:`
```vue
<template>
  <Verify class="hidden" :class="{ 'verify': isVerify }"/>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Verify } from 'common/frontend/src/components'

const isVerify = ref<boolean>(false)

</script>

<style>
.hidden {
  opacity: 0;
  visibility: hidden;
}

.verify {
  opacity: 1;
  visibility: visible;
}

</style>
```
<br/>

#### Upload

---

`props`: postAction、putAction、multiple、maximum、accept、extensions
  * 初始化:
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
  * 初始化:
    * name(string)?: input name屬性。
    * formLabel(string)?: 上傳的url。
    * postAction(string)?: 上傳的url(put優先)。
    * acceptFileFormat(string)?: 接受的內容。
    * extensions(string)?: 上傳檔案的後綴。
    * classes(Array(string) | undefined)?: icon的class。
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
  * progressTabList(array): 進度清單。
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
