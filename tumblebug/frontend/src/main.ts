import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './index.css'

export const getVersionString = ():string => import.meta.env.VITE_VERSION_STRING;
document.title = `Tumblebug - 大規模自動特徵搜尋工具 by Lab (build ${getVersionString()})`

const app = createApp(App)

app
  .use(createPinia())
  .use(router)
  .mount('#app')

