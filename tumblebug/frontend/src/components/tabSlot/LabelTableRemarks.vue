<template>
  <div class="w-full px-0 pt-0">
    <h3 class="text-l text-product-900">標籤(Label) 與 聚合 (Join)</h3>
    <p class="text-grey-400 text-sm pt-2 pl-2">
      Tumblebug 只要拿到定義好的 Label Table 跟使用者設定的搜尋條件，就能從資料庫中找出適合的特徵，給分析建模使用。
      這裡您要填上<span>標籤 (<code>label 或 y_buying</code></span>
      <span>)，以及具有客戶識別能力的欄位 (如: <code>customer_id</code>)</span> 的資料表。

    <p>由於資料通常有時間的區隔 (Partition)，您必須填上時間欄位的名字 (如：yyyymm)</p>

    <p>
      Tumblebug 會自動根據標籤和客戶欄位去聚合各式各樣的表格，在這之中您依據專案需求調整正負樣本的比率。
    </p>
    </p>

    <dl class="mt-10 space-y-10">
      <div v-for="item in features" :key="item.id" class="relative">
        <dt>
          <div class="absolute flex items-center justify-center h-8 w-8 rounded-md bg-product-500 text-white">
            <component :is="item.icon" class="h-6 w-6" />
          </div>
        </dt>
        <dd class="mt-2 ml-12 text-sm text-gray-500">
          {{ item.description }}
        </dd>
      </div>
    </dl>


  </div>
</template>

<script setup>


import { InformationCircleIcon } from '@heroicons/vue/outline'

const features = [
  {
    description: 'YYYYMM 是資料常用命名時間的欄位, 代表西元年與月, 例如 202208 ',
    icon: InformationCircleIcon,
  },

]
</script>