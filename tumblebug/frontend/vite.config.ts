import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@tab': '/src/components/tabSlot'
    },
    // 移除重複的 module，避免 vue 初始化錯誤
    // Doc: https://vitejs.dev/config/#resolve-dedupe
    // Fix: https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/9
    dedupe: [
      'vue'
    ]
  }
})
