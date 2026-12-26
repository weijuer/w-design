import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    dts({
      tsconfigPath: resolve(__dirname, 'tsconfig.json'),
      entryRoot: __dirname,
      outDir: ['es', 'lib'],
      exclude: ['vite.config.ts', '__tests__/**']
    })
  ],
  build: {
    target: 'esnext',
    minify: false,
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, 'index.ts')
    },
    rollupOptions: {
      external: ['vue'],
      output: [
        {
          dir: 'es',
          format: 'es',
          entryFileNames: '[name].js'
        },
        {
          dir: 'lib',
          format: 'cjs',
          exports: 'named',
          entryFileNames: '[name].js'
        }
      ]
    }
  }
})
