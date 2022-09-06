import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'

type Mole = {
  tabList: Array<string>
}

export const useMoleStore = defineStore('mole', {
  state: (): Mole => ({
    tabList: [
      "Start",
      "Source",
      "Source Checker<br /><選填>",
      "Transform",
      "Transform Checker<br /><選填>",
      "Sink",
      "Postwork<br /><選填>",
      "Export"
    ]
  }),
  actions: {

  }
})