<template>
    <span class="z-0 inline-flex shadow-sm rounded-md">
        <button @click="emits('backwardTriggered')" :disabled="!props.isBackwardEnabled" type="button"
            class="relative inline-flex items-center justify-center w-[3.25rem] h-[2.5rem] rounded-l-md border border-gray-300 text-sm font-medium text-gray-500 hover:bg-product-200 focus:z-10 focus:outline-none focus:ring-1 focus:ring-product-500 focus:border-product-500 disabled:bg-slate-50 disabled:text-slate-500 disabled:border-slate-200 disabled:shadow-none"
            :class="props.btnBgColor"
            data-cy="backwardButton">
            <ChevronLeftIcon
                class="h-4 w-4"
                :class="[isBackwardEnabled ? 'text-white' : 'text-gray-500']"
            />
        </button>
        <button @click="emits('fowardTriggered')" :disabled="!props.isForwardEnabled" type="button"
            class="-ml-px relative inline-flex items-center justify-center w-[3.25rem] h-[2.5rem] rounded-r-md border border-gray-300 text-sm font-medium text-gray-500 hover:bg-product-200 focus:z-10 focus:outline-none focus:ring-1 focus:ring-product-500 focus:border-product-500 disabled:bg-slate-50 disabled:text-slate-500 disabled:border-slate-200 disabled:shadow-none"
            :class="props.btnBgColor"
            data-cy="forwardButton">
            <ChevronRightIcon
                class="h-4 w-4"
                :class="[isForwardEnabled ? 'text-white' : 'text-gray-500']"
            />
        </button>
    </span>
</template>

<script setup lang="ts">
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/solid'

const props = defineProps({
    // 可不可以按 往左 按鈕
    isBackwardEnabled: {
        type: Boolean,
        required: true
    },
    // 可不可以按 往右 按鈕
    isForwardEnabled: {
        type: Boolean,
        required: true
    },
    // 依專案配色設定按鈕背景色(接受tailwindCSS中Customization Colors，例如bg-red-500)
    btnBgColor: {
        type: String,
        required: true
    }
})

const emits = defineEmits<{
    (e: 'backwardTriggered'): void,
    (e: 'fowardTriggered'): void
}>();


</script>

<style scoped>
/* 處理在button hover時底下icon的顏色 */
button:hover > svg {
    @apply text-gray-500
}
</style>