import { defineStore } from 'pinia'
import { useRouter, Router } from 'vue-router'
import axios from '../api/axiosConfig'

type AutoMLab = {}

export const useAutoMLabStore = defineStore('automlab', {
  state: (): AutoMLab => ({
    router: useRouter()
  })
})