import {
  createMemoryHistory,
  createRouter,
  RouteRecordRaw
} from 'vue-router'
import AppView from '../App.vue'
import MainView from '../components/MainView.vue'

import MainShell from '../components/MainShell.vue'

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
  }
]

const router = createRouter({
  history: createMemoryHistory(),
  routes
})

export default router