<template>
<router-view v-slot="{ Component }">
  <transition>
    <component :is="Component" />
  </transition>
</router-view>

</template>

<script lang="ts" setup>

</script>

<style scoped>

</style>
