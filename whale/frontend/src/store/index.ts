import { markRaw } from 'vue'
import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'
import JSZip from 'jszip'
import { useRouter, Router } from 'vue-router'
import { viewStacks } from '../router'
import getValidator, { type ErrorDetail } from '../../../../common/frontend/src/validator'

type Whale = {

}

export const useWhaleStore = defineStore('whale', {
  state: (): Whale => ({
    router: useRouter()
  }),
  actions: {

  },
  getters: {
    
  }
})