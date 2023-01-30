<template>
  <div class="w-full px-0 pt-0">
    <h3 class="text-l text-product-900">Tumblebug: 自動化大規模特徵搜尋</h3>
    <p class="text-grey-400 text-sm pt-2 pl-2">
      在一個分析案中，定義好分析問題之後，經常需要花費分析師們大量的時間來進行資料收集 & 整理。尤其在國泰這樣資料量豐富且龐大的環境中，快速的資料收集就顯得更為重要。
      Tumblebug 能根據使用者定義好的 Label Table，快速的從指定的資料庫中找出最適合本次建模分析的特徵，
      讓分析師們能有更多的時間與業務單位溝通、了解需求。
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

    <GitViewVue></GitViewVue>
  </div>
</template>

<script setup>

import GitViewVue from '../GitView.vue';

import { LightningBoltIcon, ScaleIcon } from '@heroicons/vue/outline'

const features = [
  {
    description: '使用 Spark 框架，面對大量的資料也能很好且快速的處理',
    icon: LightningBoltIcon,
  },
  {
    description:
      '面對大量的資料，能在 3 - 8 小時內完成特徵搜尋任務，提供給使用者整理好的特徵資料表',
    icon: LightningBoltIcon,
  },
  {
    description:
      '面對的新的分析問題，在不確定有用特徵可能存在哪張資料表時，Tumblebug 能協助使用者找到有用特徵進行後續分析建模',
    icon: ScaleIcon,
  },
  {
    description:
      '於內部多個專案使用，包含 20+ 的特徵搜尋任務，包含已上線的專案，並取得不錯的成果',
    icon: ScaleIcon,
  },
]
</script>