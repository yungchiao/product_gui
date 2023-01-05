<template>
    <div class="bg-white h-screen px-4 py-16 sm:px-6 sm:py-24 md:grid md:place-items-center lg:px-8">
        <div class="max-w-max mx-auto h-full grid place-content-center">
            <main class="sm:flex ">
                <p class="text-4xl tracking-tight font-bold text-product-600 sm:text-4xl">
                    Tumblebug</p>
                <div class="sm:ml-6">
                    <div class="sm:border-l sm:border-gray-200 sm:pl-6">
                        <p class="text-m font-bold text-gray-700 tracking-tight sm:text-m">Please wait...</p>
                        <p class="mt-1 text-base text-gray-500">The system is signing you in.
                        </p>
                    </div>
                </div>
                <div class="w-1/2 sm:border-red-500">
                    <p class="text-black text-m"> {{ errorMessage }}</p>
                </div>
            </main>
        </div>
    </div>
</template>

<script lang="ts" setup>

import { errorMonitor } from 'events';
import { onMounted, Ref, ref } from 'vue';
import { viewStacks } from '../router';
import { useAuthStore, useTumblebugStore } from '../store';

const auth = useAuthStore()
const tumblebug = useTumblebugStore();
const errorMessage:Ref<string> = ref("")

onMounted(async () => {

    try {
        const loginResult = await auth.login();
        setTimeout(() => {
                tumblebug.changeMainViewBy(viewStacks[0].displayName);
            }, 4000)

    } catch (e:any) {
        console.debug(e)
        errorMessage.value = e.toString()
    }


})



</script>