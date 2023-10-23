import { 
  createRouter,
  createMemoryHistory,
  RouteRecordRaw
} from 'vue-router'

import { ServiceSetting, EditorView } from '../components/tabSlot'
import MainView from '../components/MainView.vue'
import AppView from '../App.vue'
import StartView2 from '../components/tabSlot/StartView2.vue'

export type ViewNames = "startView" | "serviceSetting" | "editorView"
type CustomRouterRecord = { name: ViewNames, displayName: string } & RouteRecordRaw

export const viewStacks: Array<CustomRouterRecord> = [
  {
    displayName: "startView",
    name: "startView",
    path: "startView",
    component: StartView2
  },
  {
    displayName: "serviceSetting",
    name: "serviceSetting",
    path: "serviceSetting",
    component: ServiceSetting
  },
  {
    displayName: "editorView",
    name: "editorView",
    path: "editorView",
    component: EditorView
  }
]

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "home",
    component: AppView
  },
  {
    path: "/main",
    name: "main",
    component: MainView,
    children: viewStacks
  },
]

const router = createRouter({
  history: createMemoryHistory(),
  routes
})

export default router