import {
  createRouter,
  createWebHistory,
  RouteRecordRaw,
  useRouter
} from 'vue-router'

import { useAuthStore } from '../store'

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "home",
    component: () => import("../App.vue"),
    children: [
      {
        path: "/login",
        name: "login",
        component: () => import("../../../../common/frontend/src/components/Login.vue"),
        props: () => {
          const { login, isLogin } = useAuthStore()
          const router = useRouter()
          const params = {
            login,
            isLogin,
            router
          }
          
          return { params }
        }
      },
      {
        path: "/startPage",
        name: "startPage",
        component: () => import("../components/StartPage.vue"),
        meta: { requiresAuth: true }
      },
      {
        path: "/mainPage",
        name: "mainPage",
        component: () => import("../components/MainPage.vue"),
        meta: { requiresAuth: true }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth) {
    if (!auth.isLogin) {
      router.push("/login")

      return false
    }
  }
})

export default router
