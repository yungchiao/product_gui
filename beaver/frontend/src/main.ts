import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './index.css'
import Antd from 'ant-design-vue'

// export const getVersionString = (): string => import.meta.env.VITE_VERSION_STRING
// document.title = `Beaver - `

const app = createApp(App)

app
  .use(createPinia())
  .use(Antd)
  .mount('#app')
