import {
  createMemoryHistory,
  createRouter,
  RouteRecordRaw
} from 'vue-router'
import AppView from '../App.vue'
import MainView from '../components/MainView.vue'
import {
  ProjectSettingView,
  ProjectSettingRemarks,
  DataSettingView,
  DataSettingRemarks,
  ModelSettingView,
  ModelSettingRemarks,
  OtherSettingView,
  OtherSettingRemarks,
  ExportView,
  ExportRemarks
} from '../components/tabSlot'
import MainShell from '../components/MainShell.vue'

export type ViewNames = "projectSetting" | "dataSetting" | "modelSetting" | "otherSetting" | "export"

type CustomRouterRecord = { name: ViewNames, displayName: string } & RouteRecordRaw

export const viewStacks: Array<CustomRouterRecord> = [
  {
    displayName: "專案設定",
    name: "projectSetting",
    path: "projectSetting",
    components: {
      mainView: ProjectSettingView,
      remarksView: ProjectSettingRemarks
    }
  },
  {
    displayName: "資料設定",
    name: "dataSetting",
    path: "dataSetting",
    components: {
      mainView: DataSettingView,
      remarksView: DataSettingRemarks
    }
  },
  {
    displayName: "模型設定",
    name: "modelSetting",
    path: "modelSetting",
    components: {
      mainView: ModelSettingView,
      remarksView: ModelSettingRemarks
    }
  },
  {
    displayName: "其他設定",
    name: "otherSetting",
    path: "otherSetting",
    components: {
      mainView: OtherSettingView,
      remarksView: OtherSettingRemarks
    }
  },
  {
    displayName: "輸出程式碼",
    name: "export",
    path: "export",
    components: {
      mainView: ExportView,
      remarksView: ExportRemarks
    }
  }
]

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "home",
    component: MainShell
  },
  {
    path: "/main",
    name: "main",
    component: MainView,
    children: viewStacks
  }
]

const router = createRouter({
  history: createMemoryHistory(),
  routes
})

export default router