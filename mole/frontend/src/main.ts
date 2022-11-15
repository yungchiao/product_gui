import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './index.css'

export const getVersionString = ():string => import.meta.env.VITE_VERSION_STRING;
document.title = `Mole - 簡單好用的分散式 ETL 工具 by Lab (build ${getVersionString()})`

const app = createApp(App)

app
  .use(createPinia())
  .mount('#app')
