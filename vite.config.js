import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// ⚡ IMPORTANT: replace "vue-app" with your repo name
export default defineConfig({
  plugins: [vue()],
  base: '/vue-app/' 
})
