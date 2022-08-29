<template>
  <div class="min-h-full">
    <Popover as="header" class="pb-24 bg-product-700" v-slot="{ open }">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        <div class="relative py-5 flex items-center justify-center lg:justify-between">
          <!-- TB Logo -->
          <div class="absolute left-0 flex-shrink-0 lg:static flex flex-row place-items-center">
            <a href="#">
              <img class="h-8 w-8" src="../assets/logo_32.png" alt="Logo" />
            </a>
            <p class="text-product-200 pl-4 text-2xl drop-shadow">Tumblebug GUI</p>
          </div>

          <!-- Tailwind csss 範例的 header menu -->
          <div class="hidden lg:ml-4 lg:flex lg:items-center lg:pr-0.5">

            <Menu as="div" class="ml-4 relative flex-shrink-0">
              <div>
                <MenuButton
                  class="bg-white rounded-full flex text-sm ring-2 ring-white ring-opacity-20 focus:outline-none focus:ring-opacity-100">

                  <UserCircleIcon class="w-8 h-8"></UserCircleIcon>
                </MenuButton>
              </div>
              <transition leave-active-class="transition ease-in duration-75"
                leave-from-class="transform opacity-100 scale-100" leave-to-class="transform opacity-0 scale-95">
                <MenuItems
                  class="origin-top-right z-40 absolute -right-2 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <MenuItem v-for="item in userNavigation" :key="item.name" v-slot="{ active }">
                  <button @click="item.onClick" class="w-full hover:bg-product-500"
                    :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']">{{ item.name
                    }}</button>
                  </MenuItem>
                </MenuItems>
              </transition>
            </Menu>
          </div>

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

              <ProgressTab :progressTabList="tumblebug.tabList" :selectedIndex="tumblebug.curTabIdx"
                :progressStep="tumblebug.curUserStep" @changStep="verifyCurStepTab" @changeTab="verifyIsChangeCurTab" />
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
                <div class="pt-4 pb-2">
                  <div class="flex items-center px-5">
                    <div class="flex-shrink-0">
                      <!-- <img class="h-10 w-10 rounded-full" :src="user.imageUrl" alt="" /> -->
                      <UserCircleIcon class="h-8 w-8"></UserCircleIcon>
                    </div>
                    <div class="ml-3 min-w-0 flex-1">
                      <div class="text-base font-medium text-gray-800 truncate">{{ user.name }}</div>
                      <div class="text-sm font-medium text-gray-500 truncate">{{ user.email }}</div>
                    </div>

                  </div>
                  <div class="mt-3 px-2 space-y-1">
                    <a v-for="item in userNavigation" :key="item.name"
                      class="block rounded-md px-3 py-2 text-base text-gray-900 font-medium hover:bg-gray-100 hover:text-gray-800">{{
                          item.name
                      }}</a>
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
                  <ForwardBackwardButtonGroup :is-backward-enabled="tumblebug.canBackward"
                    :is-forward-enabled="tumblebug.canForward" @backward-triggered="onTriggerViewBackward"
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
  </div>
  <!-- <Notification :isShow="false" :message="foo" :onClickClosed="onClickClosed"></Notification> -->
</template>

<script lang="ts" setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { useAuthStore, useTumblebugStore } from '../store'

import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Popover,
  PopoverButton,
  PopoverOverlay,
  PopoverPanel,
  TransitionChild,
  TransitionRoot,
} from '@headlessui/vue'
import { MenuIcon, XIcon } from '@heroicons/vue/outline'
import { UserCircleIcon } from '@heroicons/vue/solid'
import { ForwardBackwardButtonGroup, ProgressTab } from '../../../../common/frontend/src/components'
import Notification from './Notification.vue'

onMounted(() => {
  // window.onbeforeunload = () => ""
  tumblebug.validateAllViewData();
})

/**
 * 使用者資訊... TODO: 來自 store 才對
 */
const user = {
  name: 'Anonymous',
  email: '',
  imageUrl: ''
}

const foo = ref<string>("message");

const onClickClosed = (e:any):void =>{
  
}

/**
 * 使用者圖像的選單
 */
const userNavigation = [
  { name: '登出', onClick: () => logout() }

]

const auth = useAuthStore()
const tumblebug = useTumblebugStore()
const errorKeys: Array<string> = reactive([])
const getErrorKeys = computed(() => tumblebug.errors)
const getCurTabIdx = computed(() => tumblebug.curTabIdx)
const getCurUserStep = computed(() => tumblebug.curUserStep)
const getIsNextStep = computed(() => tumblebug.isNextStep)


const onClickMenuItem = (item: any) => {
  tumblebug.changeMainViewBy(item);
}

const tabList = computed(() => tumblebug.tabList)
const errorTableIndices = computed(() => tumblebug.getErrorTableIndices)

const isLogin = computed(() => auth.isLogin)
// const selectedIndex = computed(() => tumblebug.curTabIdx)
const updateCurTabIdx = (val: number) => tumblebug.changeCurTabIdx(val)

const logout = async () => {
  // TODO: 流程需要修改 

  // await auth.logout()
  // if (!isLogin.value) {
  //   tumblebug.changeCurTabIdx(0)
  //   router.replace({ path: '/login' })
  // }
}

const onTriggerViewForward = () => {

  // 直接檢查所有 所有存在 store 的 view error 紀錄. 
  // 如果當前的 view 有 error, 就不要往前, 畫面上應該要對應的錯誤提示給 user 知道原因
  // 不能讓 user 沒有線索
  let errors = tumblebug.getViewErrorsByName(tumblebug.currentViewName);
  let pass = errors.every( (ed, index, array) => !ed.isError );
  console.debug(`view=${tumblebug.currentViewName} is validating.`);
  if(!pass){
    console.debug(`view=${tumblebug.currentViewName} has errors. skipped.`);
    errors.forEach( (d, i , list) => {
      if(d.isError){
        console.debug(`found error at index of ${i}`);
      }
    })
    tumblebug.changeIsNextStep(false)
    return;
  }
  tumblebug.changeIsNextStep(true)
  tumblebug.changeCurUserStep(tumblebug.curUserStep + 1)
  tumblebug.changeViewForward();
}

const onTriggerViewBackward = () => {
  tumblebug.changeViewBackword();
  tumblebug.changeCurUserStep(tumblebug.curUserStep - 1)

}


const handleErrorKey = () => {
  errorKeys.length = 0

  for (const [key, value] of Object.entries(getErrorKeys.value)) {
    if (value.isError) errorKeys.push(key)
  }

  console.log(`validate errors = ${errorKeys}`);
}

const verifyIsChangeCurTab = (val: number) => {
  // if (!getIsNextStep.value) return
  // tumblebug.changeCurTabIdx(val)
}

const handleIsNextStep = (isNext: boolean, step: number) => {
  if (isNext) {
    tumblebug.changeIsNextStep(true)
    tumblebug.changeCurUserStep(step + 1)
  } else tumblebug.changeIsNextStep(false)
}

const verifyCurStepTab = (step: number) => {
  // TODO: 驗證的方式 透過 store 判斷得知
  // 不要在 view 判斷...


  // handleErrorKey()

  // if (errorKeys.length === 0) {
  //   tumblebug.changeIsNextStep(true)
  //   tumblebug.changeCurUserStep(step + 1)
  // } else {
  //   if (step === 1) {
  //     const projectErrorPattern = /project[a-z]+/gi
  //     const isNextStep = errorKeys.every(item => !projectErrorPattern.test(item))
  //     handleIsNextStep(isNextStep, step)
  //   }
  //   if (step === 2) {
  //     const sparkHanErrorPattern = /spark[a-z]+/gi
  //     const isNextStep = errorKeys.every(item => !sparkHanErrorPattern.test(item))
  //     handleIsNextStep(isNextStep, step)
  //   }

  //   if (step === 3) {
  //     const labelHasErrorPattern = /label[a-z]+/gi
  //     const keyHasErrorPattern = /key[a-z]+/gi
  //     const isNextStep = errorKeys.every(
  //       item => !labelHasErrorPattern.test(item) && !keyHasErrorPattern.test(item)
  //     )
  //     handleIsNextStep(isNextStep, step)
  //   }

  //   if (step === 4) {
  //     const featureHasErrorPattern = /feature[a-z]+/gi
  //     const isNextStep = errorKeys.every(item => !featureHasErrorPattern.test(item))
  //     handleIsNextStep(isNextStep, step)
  //   }
  // }
}


</script>

<style scoped>
</style>
