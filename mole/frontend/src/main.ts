import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './index.css'
import router from './router'

export const getVersionString = (): string => import.meta.env.VITE_VERSION_STRING;
export let isAuthEnabled = (): boolean => String(import.meta.env.VITE_ENABLE_AUTH).toLowerCase() == "true";
document.title = `Mole - 簡單好用的分散式 ETL 工具 by Lab (build ${getVersionString()})`

const app = createApp(App)

app
  .use(createPinia())
  .use(router)
  .mount('#app')
