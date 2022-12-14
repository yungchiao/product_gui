import {
createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory,
  RouteRecordRaw,
  useRouter
} from 'vue-router'
import { Env, Export, FeatureTable, LabelTable } from '../components/tabSlot'
import ProjectViewRemark from '../components/tabSlot/ProjectViewRemarks.vue'
import MainView from '../components/MainView.vue';
import ProjectView from '../components/ProjectView.vue';
import AppView from '../App.vue';
import { useAuthStore } from '../store'
import LoginView from '../components/Login.vue';
import EnvViewRemarksVue from '../components/tabSlot/EnvViewRemarks.vue';
import LabelTableRemarksVue from '../components/tabSlot/LabelTableRemarks.vue';
import FeatureTableRemarksVue from '../components/tabSlot/FeatureTableRemarks.vue';
import ExportRemarksVue from '../components/tabSlot/ExportRemarks.vue';

/**
 * 定義這個 application 的表單的名字(系統內部用)
 */
export type ViewNames = "project" | "sparkConfig" | "dataFeatures" | "dataLabel" | "export";

/**
 * custom router view definitions
 */
type CustomRouterRecord = { name: ViewNames, displayName: string /* UI 顯示用 */} & RouteRecordRaw


/**
 * The children views definitions of main view. 
 * This object should be read only.
 */
export const viewStacks: Array<CustomRouterRecord> = [
  {
    displayName: "專案設定",
    name: "project",
    path: "project",
    components: {
      mainView: ProjectView,
      remarksView: ProjectViewRemark
    }
  },
  {
    displayName: "運行環境",
    name: "sparkConfig",
    path: "sparkConfig",
    components: {
      mainView: Env,
      remarksView: EnvViewRemarksVue
    }
  },
  {
    displayName: "資料標籤",
    name: "dataLabel",
    path: "dataLabel",
    components: {
      mainView: LabelTable,
      remarksView: LabelTableRemarksVue
    }
  },
  {
    displayName: "特徵搜尋範圍",
    name: "dataFeatures",
    path: "dataFeatures",
    components: {
      mainView: FeatureTable,
      remarksView: FeatureTableRemarksVue
    }
  },
  {
    displayName: "輸出程式碼",
    name: "export",
    path: "export",
    components: {
      mainView: Export,
      remarksView: ExportRemarksVue
    }
  },

];

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "home",
    component: AppView,
    // children: [
    //   {
    //     path: "/login",
    //     name: "login",
    //     component: LoginView,
        
    //   },
    //   {
    //     path: "/main",
    //     name: "main",
    //     component: MainView,
    //     meta: { requiresAuth: true },
    //     children: viewStacks
    //   }
    // ]
  },
  // DS-intg usage, 移除多餘的 path 層次
  {
    path: "/login",
    name: "login",
    component: LoginView,
    
  },
  {
    path: "/main",
    name: "main",
    component: MainView,
    meta: { requiresAuth: true },
    children: viewStacks
  }
]


const router = createRouter({
  history: createMemoryHistory(), // DS-intg usage. 移除 name route 
  routes
})

router.beforeEach((to, from) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth) {
    // if (!auth.isLogin) {
    //   router.push("/login")

    //   return false
    // }
  }
})

export default router
