import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      {
        find: /^@w-design\/icons$/,
        replacement: resolve(__dirname, 'packages/icons/src/index.ts')
      },
      {
        find: /^@w-design\/(.*)$/,
        replacement: resolve(__dirname, 'packages/$1')
      },
      {
        find: /^w-design-vue$/,
        replacement: resolve(__dirname, 'packages/design-vue/index.ts')
      },
      {
        find: /^w-design-mobile$/,
        replacement: resolve(__dirname, 'packages/design-mobile/src/index.ts')
      }
    ]
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['packages/**/__tests__/**/*.{test,spec}.{ts,tsx,js}']
  }
})
