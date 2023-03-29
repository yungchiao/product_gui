import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './index.css'

export let getVersionString = ():string => import.meta.env.VITE_VERSION_STRING;
export let isAuthEnabled = ():boolean => String(import.meta.env.VITE_ENABLE_AUTH).toLowerCase() == "true";
console.debug(`VITE_ENABLE_AUTH=${isAuthEnabled()}`)
document.title = `Tumblebug - 大規模自動特徵搜尋工具 by Lab (build ${getVersionString()})`

const app = createApp(App)

app
  .use(createPinia())
  .use(router)
  .mount('#app')

