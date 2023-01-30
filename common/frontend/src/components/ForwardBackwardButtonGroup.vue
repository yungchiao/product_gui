<template>
    <span class="z-0 inline-flex shadow-sm rounded-md">
        <button @click="emits('backwardTriggered')" :disabled="!isBackwardEnabled" type="button"
            class="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-product-200 focus:z-10 focus:outline-none focus:ring-1 focus:ring-product-500 focus:border-product-500 disabled:bg-slate-50 disabled:text-slate-500 disabled:border-slate-200 disabled:shadow-none"
            data-cy="backwardButton">
            <ChevronLeftIcon class="h-4 w-4" />
        </button>
        <button @click="emits('fowardTriggered')" :disabled="!isForwardEnabled" type="button"
            class="-ml-px relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-product-200 focus:z-10 focus:outline-none focus:ring-1 focus:ring-product-500 focus:border-product-500 disabled:bg-slate-50 disabled:text-slate-500 disabled:border-slate-200 disabled:shadow-none"
            data-cy="forwardButton">
            <ChevronRightIcon class="h-4 w-4" />
        </button>
    </span>
</template>

<script setup lang="ts">
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/solid'

interface ViewProps {
    // 可不可以按 往左 按鈕
    isBackwardEnabled: boolean;
    // 可不可以按 往右 按鈕
    isForwardEnabled: boolean;
}

defineProps<ViewProps>();

const emits = defineEmits<{
    (e: 'backwardTriggered'): void,
    (e: 'fowardTriggered'): void
}>();


</script>