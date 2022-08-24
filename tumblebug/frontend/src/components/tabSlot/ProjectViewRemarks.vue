<template>
    <div class="w-full px-0 pt-0">
        <h3 class="text-xl text-product-900">Tumblebug - 自動化大規模特徵搜尋工具</h3>
        <p class="text-grey-400 text-m pt-2 pl-2">
            可以協助我們處理分析師在進行分析前，經常需要花費大量時間從資料庫中搜尋適合的資料表。而全行環境中數量龐大的資料表也讓分析師們在做特徵搜尋時只能著重在特定的資料表上，忽略了潛在有用的資料表。
            分析專案中，資料盤點常有重工的情形，例如：多人盤點各自的資料集合，產出不同的特徵集合，需要再整合一次。
            分析師必須人工發現變數與標籤關係
        <p>例如: correlation。</p>
        </p>
        <div class="mx-auto w-full max-w-md rounded-2xl bg-white p-2">
            <Disclosure v-slot="{ open }">
                <DisclosureButton
                    class="flex w-full justify-between rounded-lg bg-blue-100 px-4 py-2 text-left text-sm font-medium text-blue-900 hover:bg-blue-200 focus:outline-none focus-visible:ring focus-visible:ring-blue-500 focus-visible:ring-opacity-75">
                    <span>說明項目1 - 可退貨嗎?</span>
                    <ChevronUpIcon :class="open ? 'rotate-180 transform' : ''" class="h-5 w-5 text-blue-500" />
                </DisclosureButton>
                <DisclosurePanel class="px-4 pt-4 pb-2 text-sm text-gray-500">
                    什麼！！！ 不行啦！！！ 都做免錢的了耶
                    什麼！！！ 不行啦！！！ 都做免錢的了耶
                    什麼！！！ 不行啦！！！ 都做免錢的了耶
                </DisclosurePanel>
            </Disclosure>
            <Disclosure as="div" class="mt-2" v-slot="{ open }">
                <DisclosureButton
                    class="flex w-full justify-between rounded-lg bg-blue-100 px-4 py-2 text-left text-sm font-medium text-blue-900 hover:bg-blue-200 focus:outline-none focus-visible:ring focus-visible:ring-purple-500 focus-visible:ring-opacity-75">
                    <span>說明項目2 - 要付費嗎?</span>
                    <ChevronUpIcon :class="open ? 'rotate-180 transform' : ''" class="h-5 w-5 text-purple-500" />
                </DisclosureButton>
                <DisclosurePanel class="px-4 pt-4 pb-2 text-sm text-gray-500">
                    目前不用
                </DisclosurePanel>
            </Disclosure>
        </div>
    </div>
</template>

<script setup>
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/vue'
import { ChevronUpIcon } from '@heroicons/vue/solid'
</script>