import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isLogin: false
  }),
  actions: {
    async login() {
      const res = await axios.post("v1/user/anonymous_login")
      if (res.data.result === 'ok') this.isLogin = true
    },
    async logout() {
      const res = await axios.post("v1/user/logout")
      if (res.data.result === 'ok') this.isLogin = false
    }
  }
})