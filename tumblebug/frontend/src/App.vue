<template>
<router-view v-slot="{ Component }">
  <transition>
    <component :is="Component" />
  </transition>
</router-view>

</template>

<script lang="ts" setup>
import { useRouter } from "vue-router"

const router = useRouter()

router.push("/login")

</script>

<style scoped>

</style>
