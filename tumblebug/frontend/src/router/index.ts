import { createRouter, createWebHistory, RouteRecordRaw, useRouter } from 'vue-router'
import { Login } from '../../../../common/frontend/src/components'
import StartPage from '../components/StartPage.vue'
import MainPage from '../components/MainPage.vue'
import { useAuthStore } from '../store'
import App from '../App.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: App
  },
  {
    path: "/login",
    name: "login",
    component: Login,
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
    component: StartPage
  },
  {
    path: "/mainPage",
    name: "mainPage",
    component: MainPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// router.beforeEach((to, from) => {
//   console.log('to', to)
//   console.log('from', from)
// })

export default router
