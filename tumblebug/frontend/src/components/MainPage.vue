<template>
<div class="mainPageWrapper">
  <div class="tabsWrapper">
    <div class="pageTitle">Tumblebug - {{ 'Project Name' }}</div>
    <Tabs :tabList="tabList">
      <template #1> <Env /> </template>
      <template #2> <LableTable /> </template>
      <template #3> <FeatureTable /> </template>
      <template #4> <KeyTable /> </template>
      <template #5> <Export /> </template>
      <template #6> <Excute /> </template>
    </Tabs>
  </div>
</div>
</template>

<script lang="ts" setup>
import { Tabs } from '../../../../common/frontend/src/components'
import {
  Env,
  Excute,
  Export,
  FeatureTable,
  KeyTable,
  LableTable
} from '../components/tabSlot'

const tabList = [
  "Env",
  "Lable Table",
  "Feature Table",
  "Key Table",
  "Export", "Excute"
]

</script>

<style scoped>
.mainPageWrapper {
  @apply
    w-screen min-h-full
    flex flex-col
    justify-center items-center
    bg-white z-50 pt-20;
}

.pageTitle {
  @apply text-4xl font-bold mb-10;
}
</style>