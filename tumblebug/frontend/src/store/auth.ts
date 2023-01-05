import { defineStore } from 'pinia'
import { config } from 'process';
import axios from '../api/axiosConfig'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isLogin: false,
    user: null
  }),
  actions: {
    async login(): Promise<boolean> {
      try {
        let res = null;
        console.debug(`ui enable auth=${import.meta.env.VITE_ENALBE_AUTH}`)
        if( true || String(import.meta.env.VITE_ENALBE_AUTH).toLowerCase() == "true" )
          res = await axios.post("v1/user/login")
        else{
          await axios.options("v1/user/anonymous_login");
          res = await axios.post("v1/user/anonymous_login");
        }

        if (res.data.result === 'ok') {
          this.isLogin = true
          this.user = res.data.user
          console.debug("login succeeded =>", this.user)
          return Promise.resolve(true)
        } else 
          throw new Error(res.data.reason)
      } catch(e) {
        console.log("error", e)
        return Promise.reject("error on login:\n " + (e as any).toString())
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