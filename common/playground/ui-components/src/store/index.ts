import { defineStore } from 'pinia'
import { ListManager } from '../../../../frontend/src/components/userDataList/index'
import { type HeaderCol } from '../../../../frontend/src/components/userDataList/type'

type HeaderColKeys = "order" | "name" | "comment" | "abstract" | "date"
type Item = { [key in HeaderColKeys]: any }

type Lister = {
  headerCols: Array<HeaderCol<HeaderColKeys>>,
  sortedType: string,
  isAsc: boolean | undefined,
  searchVal: string,
  listManager: ListManager<Item>
}

export const useListStore = defineStore('lister', {
  state: (): Lister => ({
    headerCols: [
      {
        key: "order",
        name: "建立順序",
        canSort: true,
        isAsc: false
      },
      {
        key: "name",
        name: "檔案名稱",
        canSort: true,
        isAsc: false
      },
      {
        key: "comment",
        name: "註解",
        canSort: true,
        isAsc: false
      },
      {
        key: "abstract",
        name: "摘要",
        canSort: true,
        isAsc: false
      },
      {
        key: "date",
        name: "修改日期",
        canSort: false
      }
    ],
    sortedType: "",
    isAsc: undefined,
    searchVal: "",
    listManager: new ListManager<Item>([
      { order: 1, name: "c-project1", abstract: "d-bstract1", date: "2023/7/24", comment: "10-comment1" },
      { order: 100, name: "h-project2", abstract: "e-bstract2", date: "2023/7/24", comment: "100-comment2" },
      { order: 25, name: "a-project3", abstract: "s-bstract3", date: "2023/7/24", comment: "3-comment3" },
      { order: 89, name: "d-project4", abstract: "w-bstract4", date: "2023/7/24", comment: "20-comment4" },
      { order: 36, name: "e-project5", abstract: "z-bstract5", date: "2023/7/24", comment: "22-comment5" },
      { order: 77, name: "f-project6", abstract: "a-bstract6", date: "2023/7/24", comment: "6-omment6" },
      { order: 6, name: "g-project7", abstract: "j-bstract7", date: "2023/7/24", comment: "8-omment7" },
      { order: 18, name: "b-project8", abstract: "a-bstract8", date: "2023/7/24", comment: "67-comment8" },
      { order: 23, name: "j-project9", abstract: "k-bstract9", date: "2023/7/24", comment: "33-omment9" },
      { order: 49, name: "i-project10", abstract: "k-bstract10", date: "2023/7/24", comment: "49comment10" }
      
    ])
  }),
  actions: {
    sort(col: HeaderCol<HeaderColKeys>) {
      this.sortedType = col.key
      this.headerCols.forEach(item => {
        if (item.key === this.sortedType) {
          item.isAsc = !item.isAsc
        }
      })

      this.isAsc = col.isAsc
      if (this.items.length > 1 && col.canSort) {
        this.listManager.sortBy(col.key, col.isAsc)
      } else return
    },
    initSorters() {
      this.listManager.addSorter("name", this.sortByName<Item>("name"))
      this.listManager.addSorter("comment", this.sortByName<Item>("comment"))
      this.listManager.addSorter("abstract", this.sortByName<Item>("abstract"))
      this.listManager.addSorter("order", this.sortByName<Item>("order"))
    },
    getSortResult<T>(prev: T[keyof T], next: T[keyof T]): number {
      return prev < next ? -1 : prev > next ? 1 : 0
    },
    sortByName<T>(keyName: keyof T) {
      // do something
      return (prev: T, next: T) => {
        const prevName = `${prev[keyName]}`.toUpperCase()
        const nextName = `${next[keyName]}`.toUpperCase()
  
        return this.getSortResult<Item>(prevName, nextName)
      }
    },
    sortByComment<T>(keyName: keyof T) {
      // do something
      return (prev: T, next: T) => {
        const prevComment = `${prev[keyName]}`.toUpperCase()
        const nextComment = `${next[keyName]}`.toUpperCase()

        return this.getSortResult<Item>(prevComment, nextComment)
      }
    },
    sortByAbstract<T>(keyName: keyof T) {
      // do something
      return (prev: T, next: T) => {
        const prevAbstract = `${prev[keyName]}`.toUpperCase()
        const nextAbstract = `${next[keyName]}`.toUpperCase()

        return this.getSortResult<Item>(prevAbstract, nextAbstract)
      }
    },
    sortByOrder<T>(keyName: keyof T) {
      // do something
      return (prev: T, next: T) => {
        const prevOrder = Number(prev[keyName])
        const nextOrder = Number(next[keyName])

        return this.getSortResult<Item>(prevOrder, nextOrder)
      }
    },
    downloadItem(index: number) {
      this.listManager.downloadItem(index)
    },
    copyItem(index: number) {
      this.listManager.copyItem(index)
    },
    removeItem(_item: Item) {
      const targetIdx = this.items.findIndex(item => item.name === _item.name)
      // 刪除指定位置
      this.listManager.removeItemAt(targetIdx)
      // 承上，items改變，更新filterItems
      this.updateFilterItems(this.searchVal)
      // sort更新的filterItems
      if (this.sortedType !== "" && this.isAsc !== undefined) {
        this.listManager.sortBy(this.sortedType, this.isAsc)
      }
    },
    search(val: string) {
      this.searchVal = val
      this.updateFilterItems(val)
    },
    updateFilterItems(val: string) {
      this.listManager.filterItems = this.items.filter((item: Item) => {
        const regexp = new RegExp(String(val), "gi")
        return (
          regexp.test(item.name) ||
          regexp.test(item.abstract) ||
          regexp.test(item.comment) ||
          regexp.test(String(item.order))
        )
      })
    }
  },
  getters: {
    items(): Array<Item> {
      return this.listManager.items as Array<Item>
    },
    filterItems(): Array<Item> {
      return this.listManager.filterItems as Array<Item>
    }
  }
})
