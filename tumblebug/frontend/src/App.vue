<template>
<router-view v-slot="{ Component }">
  <transition>
    <component :is="Component" />
  </transition>
</router-view>

</template>

<script lang="ts" setup>
// import MainPage from './components/MainPage.vue'
import { useRouter } from "vue-router"

const router = useRouter()

router.push("/login")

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
