import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './index.css'
import router from './router'

export const getVersionString = (): string => import.meta.env.VITE_VERSION_STRING
document.title = `AutoMLab - 自動化機器學習工具 by Lab(build ${getVersionString()})`

const app = createApp(App)

app
  .use(createPinia())
  .use(router)
  .mount("#app")
