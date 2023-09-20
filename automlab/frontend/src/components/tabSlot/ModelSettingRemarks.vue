<template>
    <section class="text-gray-700">
        <h3 class="text-xl">自動運算各種前處理和演算法</h3>
        <p class="text-sm p-4">
            AutoMLab 內部會記錄各種演算法與前處理的組合, 並且快取重複的計算, 所以速度很快
        </p>
        <h3 class="text-xl">效度標準</h3>
        <p class="text-sm p-4">如果您有指定任何效度的標準, AutoMLab 會在時間內盡力產出模型, 如果有任一個模型超過指定校度, 則訓練算是成功, 否則失敗。
            如果您沒有指定校度, AutoMLab 則回傳所有可能模型中最好的一個
        </p>

        <h3 class="text-xl">世代</h3>
        <p class="text-sm p-4">一個前處理參數和演算法的組合是一個世代, 一個世代會有一個模型產出
        </p>

    </section>
</template>

<script lang="ts" setup>

</script>