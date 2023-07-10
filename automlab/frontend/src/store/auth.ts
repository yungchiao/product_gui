import { AxiosResponse } from 'axios'
import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'

type UserResponse = { result: string, user: any, features: Array<"git" | "no_auth"> }

export const useAuthStore = defineStore("auth", {
  state: () => ({
    isLogin: false,
    user: null,
    gitConfigs: null,
    localList: [],
    features: [] as UserResponse["features"]
  }),
  actions: {
    async login(): Promise<boolean> {
      try {
        let res: AxiosResponse<UserResponse>
        res = await axios.post<UserResponse>("")
        
        if (res.data.result === "ok") {
          this.isLogin = true
          this.user = res.data.user
          this.features = res.data.features
          console.log(`login successed. user=${this.user}, auth=${!res.data.features?.includes("no_auth")}`)
        } else {
          return Promise.reject("unable to login")
        }

        if (res.data.features && res.data.features.includes("git")) {
          const repoResult = await axios.post("")
          console.log(`user git repo init result=${repoResult}`)
        }

        return Promise.resolve(true)
      } catch (e: any) {
        console.log("login failed", e)
        return Promise.reject("error on login:\n " + (e as any).toString())
      }
    },
    async logout() {
      try {
        const res = await axios.post("")

        if (res.data.result === "ok") {
          this.isLogin = false
        } else throw new Error(res.data.reason)
      } catch (e: any) {
        console.log("error", e)
      }
    },
    async getGitConfig() {
      try {
        const res = await axios.get("")
        this.gitConfigs = res.data
        
        return res.data
      } catch (err: any) {
        return null
      }
    },
    async getListLocalDir() {
      try {
        const res = await axios.get("")
        this.localList = res.data.result

        return res.data.result
      } catch (err: any) {
        return "none"
      }
    }
  }
})