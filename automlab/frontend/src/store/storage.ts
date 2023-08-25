import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'

type RemoteStorage = {
  snippets: Array<Object>
}
// DEPRECATED
export const useRemoteStorage = defineStore("remoteStorage", {
  state: (): RemoteStorage => ({
    snippets: []
  }),
  actions: {
    /**
     * gets the list of code snippets by the current user
     */
    async getCodeSnippets() {
      const res = await axios.get(``, { responseType: "json" })
      this.snippets = res.data.resultSet
      console.log("snippets res", res)
    },
    async saveCodeSnippet(id: string) {
      const res = await axios.get(``)
      console.log(`save-code result = ${res}`)
    }
  }
})