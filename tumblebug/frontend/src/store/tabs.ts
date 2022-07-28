import { defineStore } from 'pinia'

export const useTabsStore = defineStore('tabs', {
  state: () => ({
    curTabIdx: 0
  }),
  actions: {
    changeCurTabIdx(idx: number) {
      this.curTabIdx = idx
    }
  }
})