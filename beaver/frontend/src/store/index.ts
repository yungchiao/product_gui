import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'

let _notificationCloseTimeoutId: number = NaN

type TabItem = {
  id: "start" | "overview" | "editor",
  name: "Start" | "Overview" | "Editor"
}

type Beaver = {
  isNotificationVisible: boolean,
  notificationMessage: string,
  notificationType: "normal" | "alert",
  tabList: Readonly<Array<TabItem>>
}

export const useBeaverStore = defineStore('beaver', {
  state: (): Beaver => ({
    isNotificationVisible: false,
    notificationMessage: "",
    notificationType: "normal",
    tabList: [
      {
        id: "start",
        name: "Start"
      },
      {
        id: "overview",
        name: "Overview"
      },
      {
        id: "editor",
        name: "Editor"
      }
    ]
  }),
  actions: {
    setUploadOverview(kv: any) {},
    async uploadUserFile(files: any): Promise<boolean> {
      try {
        console.log(`try to upload ${files}`)
        const res = await axios.post("", files, {
          timeout: 120 * 1000,
          headers: { "Content-Type": "multipart/form-data" }
        })

        if (res.data.result === "ok") {
          console.log("OK, upload completed")
          const params = JSON.parse(res.data.params).beaver
          this.setUploadOverview(params)
          return true
        } else {
          console.log("upload failed...", res.data.reason)
          return false
        }
      } catch(e) {
        console.log("error", e)
        // rethrows, let the UI handle.
        throw e
      }
    },
    displayNotification(
      show: boolean,
      type: "normal" | "alert" = "normal",
      message: string = "",
      isAutoClose: boolean = false,
      timeoutInMilliseconds: number = 10000, 
    ) {
      if (this.isNotificationVisible === show)
        return
      
      if (!show && !isNaN(_notificationCloseTimeoutId)) {
        window.clearTimeout(_notificationCloseTimeoutId)
      }

      if (!isAutoClose && isNaN(_notificationCloseTimeoutId)) {
        window.clearTimeout(_notificationCloseTimeoutId)
      }

      this.isNotificationVisible = show
      this.notificationMessage = message
      this.notificationType = type

      if (isAutoClose && show) {
        _notificationCloseTimeoutId = window.setTimeout(() => {
          this.isNotificationVisible = false
        }, timeoutInMilliseconds)
      }
    }
  },
  getters: {}
})