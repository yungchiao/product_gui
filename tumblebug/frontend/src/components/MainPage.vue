<template>
<div class="mainPageWrapper">
  <div class="tabsWrapper">
    <div class="titleGroup">
      <div class="pageTitle">Tumblebug - {{ name }}</div>
      <button class="logoutBtn" @click="logout">Logout</button>
    </div>
    <Tabs :tabList="tabList" :selectedIndex="selectedIndex">
      <template #1> <Env /> </template>
      <template #2> <LableTable /> </template>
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
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Tabs } from '../../../../common/frontend/src/components'
import {
  Env,
  Excute,
  Export,
  FeatureTable,
  KeyTable,
  LableTable,
  Code
} from '../components/tabSlot'
import { useTabsStore, useAuthStore } from '../store'

const tabs = useTabsStore()
const auth = useAuthStore()
const router = useRouter()
const route = useRoute()
const { name } = route.params

const isLogin = computed(() => auth.isLogin)
const selectedIndex = computed(() => tabs.curTabIdx)

const logout = async () => {
  await auth.logout()
  if (!isLogin.value) router.push('/login') 
}

const tabList = [
  "Env",
  "Lable Table",
  "Feature Table",
  "Key Table",
  "Export", "Excute",
  "Code"
]

</script>

<style scoped>
.titleGroup {
  @apply flex justify-between mb-10;
}

.logoutBtn {
  @apply
    text-xl border-2 border-black
    px-4 hover:bg-black hover:text-white
    duration-150;
}

.mainPageWrapper {
  @apply
    w-screen min-h-full
    flex flex-col
    justify-center items-center
    bg-white z-50 pt-20;
}

.pageTitle {
  @apply text-4xl font-bold;
}
</style>