import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isLogin: false
  }),
  actions: {
    async login() {
      try {
        const res = await axios.post("v1/user/anonymous_login")

        if (res.data.result === 'ok') {
          this.isLogin = true
        } else throw new Error(res.data.reason)
      } catch(e) {
        console.log("error", e)
      }
    },
    async logout() {
      try {
        const res = await axios.post("v1/user/logout")

        if (res.data.result === 'ok') {
          this.isLogin = false
        } else throw new Error(res.data.reason)
      } catch(e) {
        console.log("error", e)
      }
    }
  }
})