<template>
<div class="startPageWrapper">
  <div class="nav">
    <div class="navTitle">
      <img src="../assets/logo_32.png" alt="">
      <div class="pageTitle">Tumblebug</div>
    </div>
    <div class="navBtns">
      <a href="#" class="helpLink">Help</a>
      <div class="fakeSlash"></div>
      <a href="#" class="logoutBtn" @click="logout">Logout</a>
    </div>
  </div>

  <div class="flex-box">
    <div class="startPageInner">
      <div class="projectStartGroup">
        <div class="group mb-10">
          <p class="mb-2">Project Name</p>
          <div class="flex justify-between items-center">
            <div class="inputGroup">
              <input
                type="text"
                v-model="projectName"
                @change="verifyName"
                :class="{ 'isError': isError }"
                placeholder="project id or project name"
              />
              <div class="errorTip" :class="{ 'show': isError }">
                <div class="material"></div>
                <p>請輸入英文、中文...</p>
              </div>
            </div>
            <button class="startBtn" @click="createProject">Start</button>
          </div>
        </div>
        <div class="group">
          <p class="mb-2">Or, you can import on existed project settings</p>
          <button class="importBtn">Import</button>
        </div>
      </div>
      <div class="projectDesGroup">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore laudantium facere modi? Sapiente, eos neque? Omnis deleniti doloribus ab repellat molestiae sed aut esse fuga rerum sequi id a libero consequuntur eligendi, unde quam qui atque ullam vero totam ad repellendus, architecto recusandae. Dolorem expedita nisi rem aut molestiae dolor sapiente similique, ipsa porro modi laborum? Nulla quisquam quaerat harum dicta. Maiores consequuntur ratione quis cumque suscipit. Sed, hic itaque nihil possimus distinctio mollitia, voluptates nulla officia qui officiis, eum nisi optio dolorum excepturi dolore voluptatem? Possimus repellat commodi nobis voluptatum, voluptatem, beatae nihil quam animi eius deserunt numquam aliquam?</p>
      </div>
    </div>
  </div>
</div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store'

const auth = useAuthStore()
const router = useRouter()

const projectName = ref<string>("")
const isError = ref<boolean>(false)

const verifyName = () => {
  const regexp = /\d+/
  const containNum = regexp.test(projectName.value)

  if (containNum || projectName.value === "") {
    isError.value = true
  } else isError.value = false
}

const createProject = () => {
  verifyName()
  if (isError.value) return

  router.push(
    {
      name: 'mainPage',
      params: { name: projectName.value }
    }
  )
}

const isLogin = computed(() => auth.isLogin)

const logout = async () => {
  await auth.logout()
  if (!isLogin.value) router.push('/login')
}

</script>

<style scoped>
input {
  @apply
    outline-none border-2
    border-black text-center
    w-full;
}

input.isError {
  @apply border-alert;
}

.startPageWrapper {
  @apply
    fixed left-0 top-0 w-screen h-screen
    flex items-center flex-col;
}

.flex-box {
  height: calc(100vh - 72px);
  @apply flex justify-center items-center my-6;
}

.startPageInner {
  min-width: 1540px;
  width: 100%;
  @apply
    w-3/5 flex justify-between h-full
    items-center shadow-lg px-28 rounded-lg;
}

.nav {
  @apply
    flex justify-between mb-10 w-full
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

.pageTitle {
  @apply text-2xl font-semibold;
}

.projectStartGroup {
  @apply w-2/5;
}

.projectDesGroup {
  @apply w-2/4;
}

.inputGroup {
  @apply w-full relative w-8/12;
}

.importBtn, .startBtn {
  @apply
    border-2 border-black px-8 py-1
    hover:bg-black hover:text-white
    duration-300;
}

.errorTip {
  top: calc(100% + 20px);
  right: -15%;
  @apply
    inline-block
    px-4 py-3 border-4
    border-black bg-alert rounded-lg
    text-white text-sm absolute
    opacity-0 invisible duration-300;
}

.errorTip.show {
  @apply opacity-100 visible;
}

.material {
  top: -15px;
  @apply
    w-6 h-6 bg-alert border-t-4
    border-l-4 border-black absolute
    left-1/2 -translate-x-1/2
    rotate-45;
}

</style>
