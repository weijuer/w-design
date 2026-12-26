import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      {
        find: /^@w-design\/icons$/,
        replacement: resolve(__dirname, '../icons/src')
      },
      {
        find: /^@w-design\/(.*)$/,
        replacement: resolve(__dirname, '../$1')
      }
    ],
    dedupe: ['vue']
  },
  build: {
    target: 'esnext',
    minify: true,
    cssCodeSplit: true,
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, 'src/index.ts')
    },
    rollupOptions: {
      external: ['vue'],
      input: resolve(__dirname, 'src/index.ts'),
      output: [
        {
          dir: 'dist',
          format: 'umd',
          exports: 'named',
          name: 'WDesignMobile',
          globals: {
            vue: 'Vue'
          },
          entryFileNames: 'w-design-mobile.js'
        },
        {
          dir: 'dist',
          format: 'esm',
          entryFileNames: 'w-design-mobile.mjs'
        }
      ]
    }
  }
})
