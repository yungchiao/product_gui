import { defineStore } from 'pinia'
import { config } from 'process';
import axios from '../api/axiosConfig'
import { isAuthEnabled } from '../main';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isLogin: false,
    user: null
  }),
  actions: {
    async login(): Promise<boolean> {
      try {
        let res = null;
        // console.debug(`ui enable auth=${import.meta.env.VITE_ENABLE_AUTH}`)
        if( isAuthEnabled() )
          res = await axios.post("v1/user/login")
        else{
          // FIXME: 因為 OPTIONS 的 (preflight) header 沒辦法正確加入 kubeflow-userid 
          // 導致一直無法成功
          // !!DEV ONLY!! 改用 get 先 bypass. 讓後面 git service/view 接上再改
          res = await axios.get("v1/user/anonymous_login");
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