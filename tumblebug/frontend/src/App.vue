<template>
<transition>
  <router-view></router-view>
</transition>

<MainPage />
</template>

<script lang="ts" setup>
import MainPage from './components/MainPage.vue'
</script>

<style scoped>
.v-enter-active,
.v-leave-active {
  transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>
