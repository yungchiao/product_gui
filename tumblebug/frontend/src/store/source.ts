import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'

export const useSourceStore = defineStore('source', {
  state: () => ({
    sourceCode: ""
  }),
  actions: {
    async getCode() {
      const res = await axios.post("v1/tumblebug/code_snippet", { params: {} })
      this.sourceCode = res.data.code
    }
  }
})