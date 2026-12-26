import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        preview: resolve(__dirname, 'preview.html')
      }
    }
  },
  resolve: {
    alias: {
      'w-design-mobile/style.css': resolve(
        __dirname,
        '../../packages/design-mobile/dist/index.css'
      ),
      'w-design-mobile': resolve(__dirname, '../../packages/design-mobile/es/index.js')
    }
  }
})
