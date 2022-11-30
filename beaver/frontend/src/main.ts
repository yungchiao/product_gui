import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './index.css'

// export const getVersionString = (): string => import.meta.env.VITE_VERSION_STRING
// document.title = `Beaver - `

const app = createApp(App)

app
  .use(createPinia())
  .mount('#app')
