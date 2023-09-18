import { 
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  RouteRecordRaw
} from 'vue-router'

import MainView from '../components/MainView.vue'
import StartView from '../components/tabSlot/StartView.vue'
import DataStreamView from '../components/tabSlot/DataStreamView.vue'
import MainShell from '../components/MainShell.vue'

export type ViewNames = "startView" | "dataStreamView"
type CustomRouterRecord = { name: ViewNames, displayName: string } & RouteRecordRaw

export const viewStacks: Array<CustomRouterRecord> = [
  {
    displayName: "startView",
    name: "startView",
    path: "startView",
    component: StartView
  },
  {
    displayName: "dataStreamView",
    name: "dataStreamView",
    path: "dataStreamView",
    component: DataStreamView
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