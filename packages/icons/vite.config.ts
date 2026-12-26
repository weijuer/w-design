import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    vue(),
    dts({
      tsconfigPath: resolve(__dirname, 'tsconfig.json'),
      entryRoot: resolve(__dirname, 'src'),
      outDir: ['es', 'lib'],
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'WDesignIcons',
    },
    rollupOptions: {
      external: ['vue'],
      output: [
        {
          dir: 'es',
          format: 'es',
          entryFileNames: '[name].js',
        },
        {
          dir: 'lib',
          format: 'cjs',
          exports: 'named',
          entryFileNames: '[name].js',
        },
      ],
    },
  },
})
