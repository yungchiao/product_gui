<template>
    <section class="text-gray-700">
        <h3 class="text-xl">AutoMLab - 自動化機器學習工具</h3>
        <p class="text-sm p-4">為了協助分析師迅速評估分析題目，當處理大量資料時，僅靠個人電腦是不夠的。此時，一個工具可以快速建立基本模型，評估所選變數的重要性，讓分析師有更多時間進行思考和溝通。</p>
        <h3>適合處理:</h3>
        <ul class="list-disc p-4 text-sm">
            <li>資料模型的開發初期，需要探索的時期</li>
            <li>二分類的問題，比如：有加薪還是沒有加薪</li>
            <li>巨量資料, 5000 萬以上, 越多越好, 到 10 億也可以</li>
            <li>電腦效能不好, 每次訓練要等 5 個小時, 看著電腦完全卡住...枯等的你</li>
        </ul>

    </section>

    <section>
        <h3 class="text-lg">更多細節</h3>
        <a class="text-product-800 dark:text-product-300 hover:underline after:content-['_↗']"
            href="https://automlab.cfhlab.studio" target="_blank"><span class="whitespace-nowrap">官方網站</span></a>
    </section>
</template>

<script lang="ts" setup>

import { ArrowsExpandIcon, ExternalLinkIcon } from '@heroicons/vue/outline';
</script>