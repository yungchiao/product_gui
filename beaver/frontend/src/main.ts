import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './index.css'
import Antd from 'ant-design-vue'
import router from './router'

export const getVersionString = (): string => import.meta.env.VITE_VERSION_STRING
document.title = `Beaver - 叢集設定工具 by Lab (build ${getVersionString()})`

const app = createApp(App)

app
  .use(createPinia())
  .use(router)
  .use(Antd)
  .mount('#app')
