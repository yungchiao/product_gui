<template>
    <div class="mx-auto" v-if="isEnabled">
        <!-- We've used 3xl here, but feel free to try other max-widths based on your needs -->
        <div class="mx-auto max-w-3xl">

            <h1>The git service debugging view</h1>
            <button type="button" @click="triggerRefresh()" class="mt-2 mb-2 inline-flex items-center rounded-md border 
                border-transparent bg-indigo-100 px-2 py-2 text-base 
                font-medium text-indigo-700 hover:bg-indigo-200 focus:outline-none 
                focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">Refresh All</button>

            <div class="overflow-hidden bg-white shadow sm:rounded-lg text-xs">
                <div class="relative">
                    <div class="absolute inset-0 flex items-center" aria-hidden="true">
                        <div class="w-full border-t border-gray-300" />
                    </div>
                    <div class="relative flex justify-center">
                        <span class="bg-white px-2 text-sm text-gray-500">Configs</span>
                    </div>
                </div>
                <div>
                    {{ gitConfigs }}
                </div>


                <!-- <div class="font-bold">Files</div> -->
                <div class="relative">
                    <div class="absolute inset-0 flex items-center" aria-hidden="true">
                        <div class="w-full border-t border-gray-300" />
                    </div>
                    <div class="relative flex justify-center">
                        <span class="bg-white px-2 text-sm text-gray-500">Files</span>
                    </div>
                </div>
                <div>
                    {{ localList }}
                </div>

            </div>

        </div>
    </div>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { useAuthStore } from '../store';

const userAuth = useAuthStore()
const { gitConfigs, localList, features } = storeToRefs(userAuth)
const isEnabled = computed( () => features.value.includes("git") );

const triggerRefresh = () => {
    userAuth.getGitConfig();
    userAuth.getListLocalDir();
}


</script>