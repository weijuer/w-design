import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { type Plugin, defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

const componentsRoot = resolve(__dirname, 'src/components')

function getComponentEntries(): Record<string, string> {
  const entries: Record<string, string> = {
    index: resolve(__dirname, 'src/index.ts'),
    resolver: resolve(__dirname, 'src/resolver.ts')
  }

  if (existsSync(componentsRoot)) {
    for (const name of readdirSync(componentsRoot)) {
      if (name.startsWith('_') || name === 'node_modules') continue
      const entryFile = resolve(componentsRoot, name, 'index.ts')
      if (existsSync(entryFile)) {
        entries[`components/${name}/index`] = entryFile
      }
    }
  }

  return entries
}

function componentStyleLayoutPlugin(): Plugin {
  return {
    name: 'w-design-mobile-style-layout',
    generateBundle(outputOptions, bundle) {
      const obsoleteCss = new Set<string>()
      const isCjs = outputOptions.format === 'cjs'

      for (const item of Object.values(bundle)) {
        if (item.type !== 'chunk' || !item.isEntry) continue
        const match = item.fileName.match(/^components\/([^/]+)\/index\.js$/)
        if (!match) continue
        const compName = match[1]
        const importedCss = (item as { viteMetadata?: { importedCss?: Set<string> } }).viteMetadata
          ?.importedCss
        if (!importedCss || importedCss.size === 0) continue

        const cssChunks: string[] = []
        for (const cssFile of importedCss) {
          const asset = bundle[cssFile]
          if (asset && asset.type === 'asset') {
            cssChunks.push(String(asset.source))
            obsoleteCss.add(cssFile)
          }
        }

        if (cssChunks.length > 0) {
          this.emitFile({
            type: 'asset',
            fileName: `components/${compName}/style/index.css`,
            source: cssChunks.join('\n')
          })
          this.emitFile({
            type: 'asset',
            fileName: `components/${compName}/style/index.js`,
            source: isCjs ? "require('./index.css');\n" : "import './index.css';\n"
          })
        }
      }

      for (const cssFile of obsoleteCss) {
        delete bundle[cssFile]
      }
    }
  }
}

const sharedAssetFileNames = (assetInfo: { name?: string }) => {
  const name = assetInfo.name || ''
  if (name.endsWith('.css')) {
    return 'style/[name][extname]'
  }
  return 'assets/[name][extname]'
}

export default defineConfig({
  plugins: [
    vue(),
    componentStyleLayoutPlugin(),
    dts({
      tsconfigPath: resolve(__dirname, 'tsconfig.json'),
      entryRoot: resolve(__dirname, 'src'),
      outDir: ['es', 'lib'],
      cleanVueFileName: true
    }) as Plugin
  ],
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
    minify: false,
    cssCodeSplit: true,
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'WDesignMobile'
    },
    rollupOptions: {
      external: ['vue'],
      input: getComponentEntries(),
      output: [
        {
          dir: 'es',
          format: 'es',
          entryFileNames: '[name].js',
          chunkFileNames: 'shared/[name]-[hash].js',
          assetFileNames: sharedAssetFileNames
        },
        {
          dir: 'lib',
          format: 'cjs',
          exports: 'named',
          entryFileNames: '[name].js',
          chunkFileNames: 'shared/[name]-[hash].js',
          assetFileNames: sharedAssetFileNames
        }
      ]
    }
  }
})
