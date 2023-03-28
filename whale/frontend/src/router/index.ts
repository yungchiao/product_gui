import { 
  createRouter,
  createWebHistory,
  RouteRecordRaw
} from 'vue-router'

import MainView from '../components/MainView.vue'
import AppView from '../App.vue'

export type ViewNames = "startView" | "eventView"
type CustomRouterRecord = { name: ViewNames, displayName: string } & RouteRecordRaw

export const viewStacks: Array<CustomRouterRecord> = [
  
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
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router