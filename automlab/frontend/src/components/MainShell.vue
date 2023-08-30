<template>
    <div class="bg-white h-screen px-4 py-16 sm:px-6 sm:py-24 md:grid md:place-items-center lg:px-8">
        <div class="max-w-max mx-auto h-full grid place-content-center">
            <main class="sm:flex">
                <p v-if="errorMessage==''" class="text-4xl tracking-tight font-bold text-product-600 sm:text-4xl">
                    AutoMLab</p>
                <div class="sm:ml-6" v-if="errorMessage==''">
                    <div class="sm:border-l sm:border-gray-200 sm:pl-6">
                        <p class="text-m font-bold text-gray-700 tracking-tight sm:text-m">Please wait...</p>
                        <p class="mt-1 text-base text-gray-500">The system is signing you in.
                        </p>
                    </div>
                </div>
                <div v-if="errorMessage!=''" class="min-w-[96] w-1/2 px-4 text-red-900">
                    <ExclamationIcon class="h-12 w-12"></ExclamationIcon> 
                    <p class="text-4xl tracking-tight font-bold text-red-900 sm:text-4xl">Oops...</p>
                    <p class="text-gray-900 font-mono text-s">{{ errorMessage }}</p>
                </div>
            </main>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ExclamationIcon } from '@heroicons/vue/solid';
import { onUnmounted, ref } from 'vue';

const errorMessage = ref<string>("")
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'
import { onBeforeMount, onMounted } from 'vue';
import { useAutoMLabStore } from '../store';

const router = useRouter()
let timeoutId = NaN
onMounted( async () => {
  const authStore = useAuthStore()
  const autoMLabStore = useAutoMLabStore()
  console.log(`main shell.vue onMounted`)
  try{

    await authStore.login();
    autoMLabStore.refreshUserDocs()

  }catch(err){
    errorMessage.value = String(err)
    return
  }
  timeoutId = setTimeout(() => {
    router.push("/main/projectSetting")
    
  }, 1000)
})

onUnmounted( () => {
    clearTimeout(timeoutId)
})
</script>