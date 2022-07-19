<template>
<div class="loginWrapper">
  <p class="pageTitle">Please Login</p>
  <div class="loginInner">
    <div class="loginInfo">
      <div class="inputGroup">
        <p class="mb-4px">User Name/Email</p>
        <input
          type="text"
          v-model="account"
          @change="verifyAccount"
        >
      </div>
      <div class="inputGroup">
        <p class="mb-4px">Password</p>
        <div class="passwordGroup">
          <input
            :type="passwordInputType"
            v-model="password"
            @change="verifyPassword"
          >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="eyeSvg"
            viewBox="0 0 20 20"
            fill="currentColor"
            @click="changePasswordInputType"
            v-if="passwordInputType === 'text'"
          >
            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
            <path
              fill-rule="evenodd"
              d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
              clip-rule="evenodd"
            />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="eyeSvg"
            viewBox="0 0 20 20"
            fill="currentColor"
            @click="changePasswordInputType"
            v-if="passwordInputType === 'password'"
          >
            <path
              fill-rule="evenodd"
              d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z"
              clip-rule="evenodd" />
            <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
          </svg>
        </div>
      </div>
      <button class="loginButton">Login</button>
    </div>
    <button class="guestLogin" @click="gusetLogin">Login as Guest</button>
  </div>
</div>

</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'

const props = defineProps({
  params: {
    type: Object,
    required: true
  }
})

const { login, router, isLogin } = props.params

const loginState = computed(() => isLogin)

const gusetLogin = async () => {
  await login()
  if (loginState) {
    router.push({ path: '/startPage' })
  } else return
}

const account = ref<string>("")
const password = ref<string>("")
const passwordInputType = ref<string>("password")

const changePasswordInputType = () => {
  passwordInputType.value === 'password' ?
    passwordInputType.value = 'text' :
    passwordInputType.value = 'password'
}

const verifyAccount = () => {

}

const verifyPassword = () => {

}
</script>

<style scoped>
input {
  @apply
    border-2 outline-none
    text-center w-full;
}

.pageTitle {
  top: 5%;
  left: 5%;
  @apply text-4xl font-bold absolute;
}

.mb-4px {
  @apply mb-1;
}

.loginWrapper {
  @apply
    fixed w-screen h-screen
    top-0 left-0 flex flex-col
    justify-center items-center
    bg-white z-50;
}

.loginInfo {
  @apply
    w-96 border-2 border-black
    p-14 flex flex-col bg-white;
}

.inputGroup:nth-of-type(1) {
  @apply mb-7;
}

.inputGroup:nth-of-type(2) {
  @apply mb-5;
}

.loginButton {
  @apply
    w-24 border-2 text-center border-black
    self-end hover:bg-black hover:text-white
    duration-300;
}

.guestLogin {
  color: royalblue;
  border-color:royalblue;
  @apply
    text-lg border-b-2 leading-4
    text-center block mx-auto mt-6
    bg-transparent;
}

.passwordGroup {
  @apply relative;
}

.eyeSvg {
  @apply
    h-5 w-5 absolute
    right-1 top-1/2 -translate-y-1/2;
}

</style>
