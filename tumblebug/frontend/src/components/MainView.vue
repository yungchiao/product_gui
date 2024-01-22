<template>
  <div class="min-h-full">
    <Popover as="header" class="pb-24 bg-product-700" v-slot="{ open }">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        <div class="relative py-5 flex items-center justify-center lg:justify-between">
          <!-- TB Logo -->
          <div class="absolute left-0 flex-shrink-0 lg:static flex flex-row place-items-center">
              <img class="h-8 w-8" src="../assets/logo_32.png" v-bind:alt="version"/>
            <p class="text-product-200 pl-4 text-2xl drop-shadow">Tumblebug GUI <span class="hidden text-xs">{{ "(" + version + ")"}}</span>
              <span class="hidden text-sm font-bold"> | user id: {{ userAuthStore.user }}</span></p>
          </div>

          <!-- Tailwind csss 範例的 header menu -->
          

          <!-- Tailwind csss 範例的 button -->
          <div class="absolute right-0 flex-shrink-0 lg:hidden">
            <!-- Tailwind csss 範例的 button -->
            <PopoverButton
              class="bg-transparent p-2 rounded-md inline-flex items-center justify-center text-product-200 hover:text-white hover:bg-white hover:bg-opacity-10 focus:outline-none focus:ring-2 focus:ring-white">
              <MenuIcon v-if="!open" class="block h-6 w-6" />
              <XIcon v-else class="block h-6 w-6" />
            </PopoverButton>
          </div>
        </div>
        <div class="hidden lg:block border-t border-white border-opacity-20 py-5">
          <div class="grid grid-cols-1 gap-8 items-center">
            <div class="col-span-1">

              <ProgressTab :progressTabList="mainStore.tabList" :selectedIndex="mainStore.curTabIdx"
                :progressStep="mainStore.curUserStep"/>
            </div>
            <div>
              <!-- spacing  -->
            </div>
          </div>
        </div>
      </div>

      <!-- for samller screen -->
      <TransitionRoot as="template" :show="open">
        <div class="lg:hidden">
          <TransitionChild as="template" enter="duration-150 ease-out" enter-from="opacity-0" enter-to="opacity-100"
            leave="duration-150 ease-in" leave-from="opacity-100" leave-to="opacity-0">
            <PopoverOverlay class="z-20 fixed inset-0 bg-black bg-opacity-25" />
          </TransitionChild>

          <TransitionChild as="template" enter="duration-150 ease-out" enter-from="opacity-0 scale-95"
            enter-to="opacity-100 scale-100" leave="duration-150 ease-in" leave-from="opacity-100 scale-100"
            leave-to="opacity-0 scale-95">
            <PopoverPanel focus
              class="z-30 absolute top-0 inset-x-0 max-w-3xl mx-auto w-full p-2 transition transform origin-top">
              <div class="rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 bg-white divide-y divide-gray-200">
                <div class="pt-3 pb-2">
                  <div class="flex items-center justify-between px-4">
                    <div>
                      <img class="h-8 w-auto" src="../assets/logo_16.png" alt="logo" />
                    </div>
                    <div class="-mr-2">
                      <PopoverButton
                        class="bg-white rounded-md p-2 inline-flex items-center justify-center text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
                        <XIcon class="h-6 w-6" />
                      </PopoverButton>
                    </div>
                  </div>
                  <div class="mt-3 px-2 space-y-1">
                    <div
                      class="block rounded-md px-3 py-2 text-base text-gray-900 font-medium hover:bg-product-300 hover:text-gray-800"
                      v-for="(item, index) in tabList" :key="item.displayName"
                      @click="onClickMenuItem(item.displayName)">
                      {{ item.displayName }}
                    </div>

                  </div>
                </div>
                
              </div>
            </PopoverPanel>
          </TransitionChild>
        </div>
      </TransitionRoot>
    </Popover>


    <main class="-mt-24 pb-8">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        <div class="grid grid-cols-1 gap-4 items-start lg:grid-cols-3 lg:gap-8">
          <!-- 左邊的欄位: 各個步驟的專屬設定 view -->
          <div class="grid grid-cols-1 gap-4 lg:col-span-2">
            <section>
              <div class="rounded-lg bg-white overflow-hidden shadow">
                <div class="p-6 relative">
                  <ForwardBackwardButtonGroup :btn-bg-color="'bg-product-600'" :is-backward-enabled="mainStore.canBackward"
                    :is-forward-enabled="mainStore.canForward" @backward-triggered="onTriggerViewBackward"
                    @foward-triggered="onTriggerViewForward" class="absolute top-2 right-2" />
                  <router-view name="mainView"></router-view>
                </div>
              </div>
            </section>
          </div>

          <!-- 右邊的欄位: 顯示說明的  -->
          <div class="grid grid-cols-1 gap-4">
            <section>
              <div class="rounded-lg bg-white overflow-hidden shadow">
                <div class="p-6">
                  <router-view name="remarksView"></router-view>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
    <footer>
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 lg:max-w-7xl">
        <div class="border-t border-gray-200 py-8 text-sm text-gray-500 text-center sm:text-left"></div>
      </div>
    </footer>

    <SimpleNotification 
      :isShow="isNotificationVisible" 
      :message="notificationMessage" 
      :notification-type="notificationType"
      :onClickClosed="onClickClosed"></SimpleNotification>
  </div>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { computed, onMounted, reactive, Ref, ref } from 'vue'
import { useAuthStore, useTumblebugStore } from '../store'

import {
Popover,
PopoverButton,
PopoverOverlay,
PopoverPanel,
TransitionChild,
TransitionRoot
} from '@headlessui/vue'
import { MenuIcon, XIcon } from '@heroicons/vue/outline'
import { ForwardBackwardButtonGroup, ProgressTab, SimpleNotification } from '../../../../common/frontend/src/components'
import { getVersionString } from '../main'

const mainStore = useTumblebugStore()
mainStore.initListerSorters()

onMounted(() => {
  // window.onbeforeunload = () => ""
  mainStore.validateAllViewData();
})

const onClickClosed = (e:any):void =>{
  mainStore.displayNotification(false)
  
}

/**
 * 使用者圖像的選單
 */
const userNavigation = [
  { name: '登出', onClick: () => logout() }

]

const userAuthStore = useAuthStore()
const errorKeys: Array<string> = reactive([])
const getErrorKeys = computed(() => mainStore.errors)
const version = ref(getVersionString())

const { notificationMessage, notificationType, isNotificationVisible } = storeToRefs(mainStore)


const onClickMenuItem = (item: any) => {
  mainStore.changeMainViewBy(item);
}

const tabList = computed(() => mainStore.tabList)

const logout = async () => {

}

const onTriggerViewForward = () => {

  // 直接檢查所有 所有存在 store 的 view error 紀錄. 
  // 如果當前的 view 有 error, 就不要往前, 畫面上應該要對應的錯誤提示給 user 知道原因
  // 不能讓 user 沒有線索
  let errors = mainStore.getViewErrorsByName(mainStore.currentViewName);
  let pass = errors.every( (ed, index, array) => !ed.isError );
  console.debug(`view=${mainStore.currentViewName} is validating.`);
  if(!pass){
    console.debug(`view=${mainStore.currentViewName} has errors. skipped.`);
    errors.forEach( (d, i , list) => {
      if(d.isError){
        console.debug(`found error at index of ${i}`);
      }
    })
    mainStore.displayNotification(true, "alert", "有些欄位資料輸入錯誤, 請檢查", true, 3000);
    mainStore.changeIsNextStep(false);
    return;
  }
  mainStore.changeIsNextStep(true)
  mainStore.changeCurUserStep(mainStore.curUserStep + 1)
  mainStore.changeViewForward();
}

const onTriggerViewBackward = () => {
  mainStore.changeViewBackword();
  mainStore.changeCurUserStep(mainStore.curUserStep - 1)

}


const handleErrorKey = () => {
  errorKeys.length = 0

  for (const [key, value] of Object.entries(getErrorKeys.value)) {
    if (value.isError) errorKeys.push(key)
  }

  console.log(`validate errors = ${errorKeys}`);
}

const handleIsNextStep = (isNext: boolean, step: number) => {
  if (isNext) {
    mainStore.changeIsNextStep(true)
    mainStore.changeCurUserStep(step + 1)
  } else mainStore.changeIsNextStep(false)
}




</script>

<style scoped>
</style>
