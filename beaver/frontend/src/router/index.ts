import { 
  createRouter,
  createWebHistory,
  RouteRecordRaw
} from 'vue-router'

import { StartView, Overview, EditorView } from '../components/tabSlot'
import MainView from '../components/MainView.vue'
import AppView from '../App.vue'

export type ViewNames = "startView" | "overview" | "editorView"
type CustomRouterRecord = { name: ViewNames, displayName: string } & RouteRecordRaw

export const viewStacks: Array<CustomRouterRecord> = [
  {
    displayName: "startView",
    name: "startView",
    path: "startView",
    component: StartView
  },
  {
    displayName: "overview",
    name: "overview",
    path: "overview",
    component: Overview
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
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from) => {
  // console.log("to", to)
  // console.log("from", from)
})

export default router