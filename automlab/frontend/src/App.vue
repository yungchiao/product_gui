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
import { useAuthStore } from './store/auth'
import { onBeforeMount, onMounted } from 'vue';

const authStore = useAuthStore()
const router = useRouter()
router.push("/main/projectSetting")

onBeforeMount( async () => {
  await authStore.login()
  if(authStore.hasUserDocFeature){
    authStore.loadUserDoc()
  }
})

</script>