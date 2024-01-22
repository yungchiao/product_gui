import { AxiosResponse } from 'axios'
import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'
type UserDoc = {
  content: {
    config_map: {
      id: string,
      file_name: string
    },
    pod_default: {
      id: string,
      description: string | null,
      updated_date: string
    }
  }
}
type UserResponse = { result: string, user: any, features: Array<"user_doc" | "no_auth"> }
type UserDocResponse = { result: string, data: Array<unknown>, reason?: string }
export const useAuthStore = defineStore("auth", {
  state: () => ({
    isLogin: false,
    user: null,
    features: [] as UserResponse["features"],
    userDocs: [] as Array<unknown>,
    displayDocs: [] as Array<any>,
    selectedNamespace: "kubeflow-user",
  }),
  getters: {

    hasUserDocFeature: (state) => state.features?.includes("user_doc"),

  },
  actions: {
    async setNamespace(n: string): Promise<void> {
      console.debug("set namespace to " + n);
      this.selectedNamespace = n || 'kubeflow-user';
      await axios.post("v1/user/ns/" + n);
    },
    
    async login(): Promise<boolean> {
      try {
        let res: AxiosResponse<UserResponse>
        res = await axios.post<UserResponse>("/v1/user/login")

        if (res.data.result === "ok") {
          this.isLogin = true
          this.user = res.data.user
          this.features = res.data.features
          console.log(`login succeeded. user=${this.user}, auth=${!res.data.features?.includes("no_auth")}`)
        } else {
          return Promise.reject("unable to login")
        }

        return Promise.resolve(true)
      } catch (e: any) {
        console.log("login failed", e)
        return Promise.reject("error on login:\n " + (e as any).toString())
      }
    },
    /**
     * 讀取  user 建立的文件, 文件的物件有相同規格, 而各個產品會有不同的檔案內容, 
     * 
     */
    async loadUserDoc(): Promise<UserDocResponse> {
      const resp: AxiosResponse<UserDocResponse> = await axios.get("/v1/user/doc/list", { params: { ns: this.selectedNamespace } });
      if (resp.status !== 200) {
        this.userDocs = [];
        return Promise.reject("error on load user doc");
      }
      if (resp.data.result !== "ok") {
        this.userDocs = [];
        return Promise.reject(resp.data.reason);
      }
      this.userDocs = resp.data.data;
      this.displayDocs = this.userDocs.map((val: unknown, idx: number, array: unknown[]) => {
        const doc = val as UserDoc
        return {
          id: doc.content.pod_default.id,
          name: doc.content.config_map.file_name,
          description: doc.content.pod_default.description ? doc.content.pod_default.description : "無",
          date: doc.content.pod_default.updated_date,
        }
      }).sort((a, b) => {
        return Date.parse(b.date) - Date.parse(a.date)
      })

      return Promise.resolve(resp.data)
    },

    async saveUserDoc(docId: any, description: string): Promise<Boolean> {
      console.debug(`try to save doc ${docId} with description ${description}`)
      const resp: AxiosResponse<UserDocResponse> = await axios.post("v1/automlab/code_snippet/save", {
        snippet_id: docId,
        description: description
      });
      if (resp.status !== 200) {
        return Promise.reject("error on save user doc");
      }
      if (resp.data.result !== "ok") {
        return Promise.reject(resp.data.reason);
      }
      return Promise.resolve(true)
    },

    async deleteUserDoc( docId: any ): Promise<Boolean> {
      console.debug(`try to delete doc ${docId} `)
      const resp: AxiosResponse<UserDocResponse> = await axios.delete("v1/user/doc/" + docId);
      if (resp.status !== 200) {
        return Promise.reject("error on delete user doc");
      }
      if (resp.data.result !== "ok") {
        return Promise.reject(resp.data.reason);
      }
      return Promise.resolve(true)
    },

    async downloadUserDocContent( docId: any): Promise<unknown> {
      const resp: AxiosResponse<UserDocResponse> = await axios.get("v1/user/doc/" + docId);
      if (resp.status !== 200) {
        return Promise.reject("error on delete user doc");
      }
      if (resp.data.result !== "ok") {
        return Promise.reject(resp.data.reason);
      }
      return Promise.resolve(resp.data)

    }
  }
});


function bindParentDashboard(w: any) {
  if (!w) {
    return;
  }

  w.addEventListener('DOMContentLoaded', function (event: any) {
    try {

      if (w.centraldashboard.CentralDashboardEventHandler) {
        // Init method will invoke the callback with the event handler instance
        // and a boolean indicating whether the page is iframed or not
        w.centraldashboard.CentralDashboardEventHandler
          .init(function (cdeh: any, isIframed: boolean) {
            // var namespaceSelector = document.getElementById('ns-select');
            // namespaceSelector.disabled = isIframed;
            // Binds a callback that gets invoked anytime the Dashboard's
            // namespace is changed (parent is using namespace-selected via postMessage)
            cdeh.onNamespaceSelected = function (namespace: string) {
              // namespaceSelector.value = namespace;
              console.log("namespace: " + namespace);
              w.centraldashboard.currNamespace = namespace;
              requestAnimationFrame(() => {
                const s = useAuthStore()
                s.setNamespace(namespace)
              })
            };
          });
      }
    } catch (e) {
      // do nothing.
      console.log(`System can not find central dashboard. It should be standalone mode.`)
    }
  });
};
bindParentDashboard(window);