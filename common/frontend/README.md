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
  * @apply: 是tailwind提供組合class方法。特別注意的是在monorepo的狀況下，會遇到Vue元件(SFC)無法順利編譯tailwindCSS的問題，所以必須將tailwindCSS提供的class用@apply的方式進行二次封裝封進該元件裡面，不行直接下在template上面。
  * tailwindCommonConfig.js: 可自定義且共用的tailwindConfig內容。
  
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
[ToolTips](#tooltips)

#### AlertPopup

---

`props`: config、isOpen
  * 初始化: config(object)，包含2個key
    * title(string): 標題
    * description(string): 內容
  * 狀態: isOpen(boolean)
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
  * 初始化: config(object)，包含3個key
    * buttonType(string): primary、secondary、alert、ghost
    * buttonText(string): 按鈕文字
    * isNormalSize(boolean): 預設為正常尺寸
  * 狀態: isDisabled(boolean)
    * isDisabled: 決定button目前的狀態。
  * 新增按鈕種類: 可在tailwindCSSCommonConfig中新增自訂色碼，並且在該元件中用@apply封裝該種類的樣式。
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

`props`: name、isDisabled
  * 初始化: name(string)、defVal(boolean)
    * name: 為checkbox的name。
    * defVal: 初始默認狀態。
  * 狀態: isDisabled(boolean)
    * isDisabled: 決定checkbox目前狀態。

`emits`: isChecked(boolean)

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
  * 初始化: list(array)，為dropdown的選項內容，每個選項為一個包含3個key的物件，分別為id、name、unavailable
    * id(number): 選項id
    * name(string): 選項名稱
    * unavailable(boolean): 是否可用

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
  * 初始化: iconName(string)
    * iconName: 決定icon的類型(總共提供5種分別為notStart、inProgress、done、download、upload)。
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
  * 狀態: isVisible(boolean)
    * isVisible: 決定目前元件狀態。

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

`props`: config、isDisabled、defVal
  * 初始化: config(object，包含4個key)、defVal
    * config:
      * min(number): 最小限值
      * max(number): 最大限值
      * step(number): 累進值
      * isRequired(boolean): 是否必填
    * defVal(number): 默認值
  * 狀態: isDisabled(Boolean)
    * isDisabled: 決定目前元件狀態。

`emits`: changed(number)

`運作邏輯`: 給予指定參數初始化，並能用狀態值控制元件是否可用，且能在該元件狀態變化時在父元件拿到當前變化值。

`example:`
```vue
<template>
  <NumberInput
    :config="config"
    :defVal="defVal"
    :isDisabled="isDisabled"
    @changed=""
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { NumberInput } from 'common/frontend/src/components'

const config = {
  min: 0,
  max: 100,
  step: 1,
  isRequired: false
}
const isDisabled = ref<boolean>(false)
const defVal = ref<number>(100)

const changed = (val: number) => {
  // do something
}

</script>
```
<br/>

#### ProgressBar

---

`props`: progressNumber、isShowNumber
  * 初始化: progressNumber(number)
    * progressNumber: 當前進度數字。
  * 狀態: isShowNumber(boolean)
    * isShowNumber: 是否顯示進度數字。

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
  * 初始化: config(object)，包含3個key
    * min(number): 最小限值
    * max(number): 最大限值
    * step(number): 累進值
  * 狀態: isEnabled(boolean)
    * isEnabled: 決定目前元件狀態。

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
  * 初始化: numSteps、curStep、direction
    * numSteps(number): 總共步驟
    * curStep(number): 當前步驟
    * direction(string): 元件內容的排列方向(有horizontal、vertical兩種類別)，預設為vertical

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

`props`: config、isDisabled
  * 初始化: config(object，包含2個key)
    * switchGroupTitle(string): 群組名稱
    * errorText(string): 錯誤提示文字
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
    @changed="changed"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Switcher } from 'common/frontend/src/components'

const config = reactive({
  switchGroupTitle: "Switcher",
  errorText: "error!!!"
})
const isDisabled = ref<boolean>(false)

const changed = (val: boolean) => {
  // do something
}

</script>
```
<br/>

#### Tabs

---

`props`: tabList
  * 初始化: tabList(array)
    * tabList: 包含所有tab的名稱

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

`props`: config、isDisabled、defVal
  * 初始化: config(object，包含5個key)、defVal
    * config:
      * inputGroupTitle(string): 該群組名稱
      * errorText(string): 錯誤顯示內容
      * placeholder(string): 提示內容
      * isRequired(boolean): 是否必填
      * validator(function): 定義該元件驗證的方式
    * defVal(string): 默認值
  * 狀態: isDisabled(boolean)
    * isDisabled: 決定目前元件狀態。

`emits`: changed(string)

`運作邏輯`: 給予指定參數初始化，並能在該元件狀態變化時在父元件拿到當前變化值。

`example:`
```vue
<template>
  <TextInput
    :config="config"
    :defVal="defVal"
    :isDisabled="isDisabled"
    @changed="changed"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { TextInput } from 'common/frontend/src/components'

const config = {
  inputGroupTitle: "your title name",
  errorText: "your error text",
  placeholder: "your placeholder",
  isRequired: false,
  validator: () => {
    // do something
  }
}
const isDisabled = ref<boolean>(false)
const defVal = ref<string>("Hello TextInput")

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

#### Textarea

---

`props`: config、isDisabled、defVal
  * 初始化: config(object，包含5個key)、defVal
    * config: 
      * textareaGroupTitle(string): 該群組名稱
      * errorText(string): 錯誤顯示內容
      * placeholder(string): 提示內容
      * isRequired(boolean): 是否必填
      * validator(function): 定義該元件驗證的方式
    * defVal(string): 默認值
  * 狀態: isDisabled(boolean)
    * isDisabled: 決定目前元件狀態。

`emits`: changed(string)

`運作邏輯`: 給予指定參數初始化，並能在該元件狀態變化時在父元件拿到當前變化值。

`example:`
```vue
<template>
  <Textarea
    :config="config"
    :defVal="defVal"
    :isDisabled="isDisabled"
    @changed="changed"
  />

</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Textarea } from 'common/frontend/src/components'

const config = {
  textareaGroupTitle: "your title name",
  errorText: "your error text",
  placeholder: "your placeholder",
  isRequired: false,
  validator: () => {
    // do something
  }
}
const isDisabled = ref<boolean>(false)
const defVal = ref<string>("Hello Textarea")

const changed = (val: string) => {
  // do something
}

</script>
```
<br/>

#### Verify

---

`運作邏輯`: 在元件身上掛上class去操作或是使用router path的方式去控制。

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