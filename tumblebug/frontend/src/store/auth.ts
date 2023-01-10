import { defineStore } from 'pinia'
import { config } from 'process';
import axios from '../api/axiosConfig'
import { isAuthEnabled } from '../main';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isLogin: false,
    user: null,
    gitConfigs: null,
    localList: []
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

        const repoResult = await axios.post("v1/tumblebug/init_repo")
        console.log(`user git repo init result=${repoResult}`)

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
    },
    async getGitConfig(){
      try{
        const res = await axios.get("v1/tumblebug/configs")
        this.gitConfigs = res.data;
        return res.data
      }catch(err){
        return null;
      }
    },
    async getListLocalDir(){
      try{
        const res = await axios.get("v1/tumblebug/local_dir_list")
        this.localList = res.data.result
        return res.data.result

      }catch(err:any){
        return "none"
      }
    }
  }
})