<template>
<div class="loginWrapper">
  <div class="inputGroup">
    <p>User Name/Email</p>
    <input type="text" v-model="account" @change="verifyAccount">
  </div>
  <div class="inputGroup">
    <p>Password</p>
    <input type="text" v-model="password" @change="verifyPassword">
  </div>
  <button class="loginButton">Login</button>
</div>

<button class="guestLogin">Login as Guest</button>

</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'

const emits = defineEmits({

})

const account = ref<string>("")
const password = ref<string>("")

const verifyAccount = () => {

}

const verifyPassword = () => {

}
</script>

<style scoped>
input {
  @apply border-2 outline-none text-center w-60
}

.loginWrapper {
  @apply border-2 p-12 flex flex-col
}

.inputGroup:nth-of-type(1) {
  @apply mb-7
}

.inputGroup:nth-of-type(2) {
  @apply mb-5
}

.loginButton {
  @apply
    w-24 border-2 text-center border-black
    self-end hover:bg-black hover:text-white
    duration-300
}

.guestLogin {
  color: royalblue;
  border-color:royalblue;
  @apply
    text-lg border-b-2 leading-4
    text-center block mx-auto mt-6;
}

</style>
