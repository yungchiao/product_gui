<template>
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <!-- We've used 3xl here, but feel free to try other max-widths based on your needs -->
        <div class="mx-auto max-w-3xl">


            <h1>The git service control</h1>
            <button type="button" @click="triggerRefresh()"
                class="m-2 inline-flex items-center rounded-md border 
                border-transparent bg-indigo-100 px-6 py-3 text-base 
                font-medium text-indigo-700 hover:bg-indigo-200 focus:outline-none 
                focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">Refresh All</button>

            <div class="overflow-hidden bg-white shadow sm:rounded-lg text-xs">
                <div>
                    {{ gitConfigs }}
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
import { useAuthStore } from '../store';

const userAuth = useAuthStore()
const {gitConfigs, localList} = storeToRefs(userAuth)
const triggerRefresh = () => {
    userAuth.getGitConfig();
    userAuth.getListLocalDir();
}


</script>