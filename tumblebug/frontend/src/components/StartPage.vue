<template>
<div class="fixed left-0 top-0 w-screen h-screen flex items-center flex-col">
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
          <h3 class="mb-2 text-2xl">建立新專案</h3>
          <div class="flex justify-between items-center">
            <div class="inputGroup">
              <input
                type="text"
                v-model="projectName"
                @change="verifyName"
                class="h-10"
                :class="{ 'isError': isError }"
                placeholder="專案名稱"
              />
              <div class="errorTip" :class="{ 'show': isError }">
                <div class="material"></div>
                <p>請輸入英文、中文、數字、底線符號(_)、連結符號(-)，長度限制3~100</p>
              </div>
            </div>
            <button
              type="button"
              :class="{ 'enabled': !isError, 'disabled': isError }"
              @click="createProject"
            >開始</button>
          </div>
        </div>
        <div class="group">
          <h4 class="mb-2 text-xl text-grey-500">或者，您可輸入之前的專案檔</h4>
          <button class="importBtn">引入</button>
        </div>
      </div>
      <div class="projectDesGroup">
        <h3 class="text-2xl">Tumblebug - 自動化大規模特徵搜尋工具</h3>
        <p class="text-grey-400 text-sm pt-2 pl-2">
          可以協助我們處理分析師在進行分析前，經常需要花費大量時間從資料庫中搜尋適合的資料表。而全行環境中數量龐大的資料表也讓分析師們在做特徵搜尋時只能著重在特定的資料表上，忽略了潛在有用的資料表。
          分析專案中，資料盤點常有重工的情形，例如：多人盤點各自的資料集合，產出不同的特徵集合，需要再整合一次。
          分析師必須人工發現變數與標籤關係，例如：correlation。
        </p>
      </div>
    </div>
  </div>
</div>
</template>

<script lang="ts" setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore, useTumblebugStore } from '../store'

const router = useRouter()

const auth = useAuthStore()
const tumblebug = useTumblebugStore()

const projectName = ref<string>("")
const isError = ref<boolean>(true)

watch(projectName, (val: string) => {
  if (val) verifyName()
})

const verifyName = () => {
  const verifyPattern = /^[\u4e00-\u9fa5_\-a-z0-9]{3,100}$/gui
  const isMatchPattern = verifyPattern.test(projectName.value)

  if (!isMatchPattern || projectName.value === "") {
    isError.value = true
  } else isError.value = false
}

const createProject = () => {
  verifyName()

  if (isError.value) return

  tumblebug.createProjectName(projectName.value)

  router.replace(
    {
      name: 'mainPage',
      params: { name: projectName.value }
    }
  )
}

const isLogin = computed(() => auth.isLogin)

const logout = async () => {
  await auth.logout()
  if (!isLogin.value) {
    tumblebug.changeCurTabIdx(0)
    router.replace({ path: '/login'})
  }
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
  /* height: calc(100vh - 72px); */
  @apply flex justify-center items-center my-6 h-full
}

.startPageInner {
  /* min-width: 640px; */
  /* width: 100%; */
  @apply
    min-w-min
    px-4 py-5 sm:p-6 flex justify-between h-full
    items-center shadow-lg px-28 rounded-lg;
}

.nav {
  @apply
    flex justify-between w-full
    items-center shadow rounded-lg overflow-hidden px-8 py-4 rounded;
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
  @apply w-full relative pr-4
}

.importBtn, .startBtn {
  @apply
    px-8 py-1 border-2 duration-300 h-10;
}

.importBtn {
  @apply
    border-black
    hover:bg-black hover:text-white;
}


button.disabled{
  @apply w-32 px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-disabled bg-slate-500 hover:bg-slate-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:bg-white;
}

button.enabled {
  @apply w-32 px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-500 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-900;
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
