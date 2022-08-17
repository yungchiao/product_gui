<template>
<div class="mainPageWrapper">
  <div class="nav">
    <div class="navTitle">
      <img src="../assets/logo_32.png" alt="Tumblebug Logo">
      <div class="pageTitle">Tumblebug {{ `- ${name}` }}</div>
    </div>
    <div class="navBtns">
      <a href="#" class="helpLink">Help</a>
      <div class="fakeSlash"></div>
      <a href="#" class="logoutBtn" @click="logout">Logout</a>
    </div>
  </div>

  <div class="shadow-lg px-14 py-0 my-6 rounded-lg w-full overflow-hidden">
    <Tabs
      :tabList="tabList"
      :selectedIndex="selectedIndex"
      :errorTabIdxs="errorTableIndices"
      @curTabIdx="updateCurTabIdx"
    >
      <template #1> <Env /> </template>
      <template #2> <LabelTable /> </template>
      <template #3> <FeatureTable /> </template>
      <template #4> <KeyTable /> </template>
      <template #5> <Export /> </template>
      <template #6> <Excute /> </template>
      <template #7> <Code /> </template>
    </Tabs>
  </div>
</div>
</template>

<script lang="ts" setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Tabs } from '../../../../common/frontend/src/components'
import {
  Env,
  Excute,
  Export,
  FeatureTable,
  KeyTable,
  LabelTable,
  Code
} from '../components/tabSlot'
import { useAuthStore, useTumblebugStore } from '../store'

onMounted(() => {
  // window.onbeforeunload = () => ""
})

const auth = useAuthStore()
const tumblebug = useTumblebugStore()

const router = useRouter()
const route = useRoute()
const { name } = route.params

const tabList = computed(() => tumblebug.tabList)
const errorTableIndices = computed(() => tumblebug.getErrorTableIndices)

const isLogin = computed(() => auth.isLogin)
const selectedIndex = computed(() => tumblebug.curTabIdx)
const updateCurTabIdx = (val: number) => tumblebug.changeCurTabIdx(val)

const logout = async () => {
  await auth.logout()
  if (!isLogin.value) {
    tumblebug.changeCurTabIdx(0)
    router.replace({ path: '/login'})
  }
}

</script>

<style scoped>
.nav {
  @apply
    flex justify-between w-full
    items-center shadow-lg px-8 py-4 rounded;
}

.navTitle {
  @apply flex justify-center items-center;
}

.navTitle img {
  @apply w-10 h-10 mr-4;
}

.navBtns {
  @apply flex items-center
}

.navBtns a {
  @apply decoration-2 underline;
}

.fakeSlash {
  width: 2px;
  height: 16px;
  @apply mx-4 bg-black;
}

.mainPageWrapper {
  @apply
    min-h-full w-screen
    flex flex-col
    justify-center items-center
    px-2 py-2
    bg-white z-50;
}
/* 
.tabsWrapper {
  @apply shadow-lg px-14 py-0 my-6 rounded-lg;
} */

.pageTitle {
  @apply text-2xl font-semibold;
}

</style>
