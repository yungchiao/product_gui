<template>
<div>
  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-semibold">Driver Memory</p>
      <p class="text-left text-sm text-gray-500 font-medium">
        初始化SparkContext 時， 程序使<br />
        用的記憶體量，使用相同的格式作<br />
        為JVM記憶體字符串，帶有大小單<br />
        位後綴（“k”，“m”，“g”或“t”）（例<br />
        如512m，2g）
      </p>
    </div>
    <TextInput class="w-1/2" />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-semibold">Executor Cores</p>
      <p class="text-left text-sm text-gray-500 font-medium">分配給每個執行程序的CPU核心數量</p>
    </div>
    <TextInput class="w-1/2" />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-semibold">Executor Memory</p>
      <p class="text-left text-sm text-gray-500 font-medium">
        每個 Executor 程序要使用的記憶<br />
        體量，使用相同的格式作為JVM記<br />
        憶體字符串，帶有大小單位後綴<br />
        （“k”，“m”，“g”或“t”）（例如<br />
        512m，2g）
      </p>
    </div>
    <TextInput class="w-1/2" />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-semibold">Spark Master</p>
      <p class="text-left text-sm text-gray-500 font-medium">
        需要執行任務時，它會協商<br />
        資源或容器，並與Worker節點進行<br />
        協調以分配資源或容器。
      </p>
    </div>
    <Dropdown
      class="text-left"
      :list="beaver.sparkMasterList"
      :selectedIndex="beaver.sparkMasterListActiveIndex"
      :isDisabled="true"
      @changed="beaver.updateSparkMasterType"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-semibold">Event Log</p>
      <p class="text-left text-sm text-gray-500 font-medium">
        事件日誌（Event Log）用於記錄<br />
        與Spark應用程序相關的所有事件<br />
        和度量。
      </p>
    </div>
    <Switcher
      :defVal="true"
      :isEnabled="true"
      @changed=""
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>
  <p class="text-left text-sm text-gray-500 font-normal">找不到您的要的設定嗎？可以用「進階設定」編輯更細節的設定</p>
</div>
</template>

<script lang="ts" setup>
import { TextInput, Switcher, Dropdown } from '../../../../../common/frontend/src/components'
import { useBeaverStore } from '../../store'

const beaver = useBeaverStore()

</script>
