<template>
<router-view v-slot="{ Component }">
  <transition name="fade">
    <div>
      <component :is="Component" />
    </div>
  </transition>
</router-view>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'

const router = useRouter()
router.push("/main/projectSetting")

</script>