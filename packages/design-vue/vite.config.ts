import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { type Plugin, defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

const componentsRoot = resolve(__dirname, '../components')

function getComponentEntries(): Record<string, string> {
  const entries: Record<string, string> = {
    index: resolve(__dirname, 'index.ts'),
    resolver: resolve(__dirname, 'resolver.ts')
  }

  for (const name of readdirSync(componentsRoot)) {
    if (name.startsWith('_') || name === 'node_modules') continue
    const entryFile = resolve(componentsRoot, name, 'index.ts')
    if (existsSync(entryFile)) {
      entries[`components/${name}/index`] = entryFile
    }
  }

  return entries
}

function componentStyleLayoutPlugin(): Plugin {
  return {
    name: 'w-design-component-style-layout',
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

const componentEntries = getComponentEntries()

export default defineConfig({
  plugins: [
    vue(),
    componentStyleLayoutPlugin(),
    dts({
      tsconfigPath: resolve(__dirname, 'tsconfig.json'),
      entryRoot: resolve(__dirname, '..'),
      outDir: ['es', 'lib'],
      cleanVueFileName: true,
      beforeWriteFile(filePath, content) {
        let normalized = filePath.replace(/([/\\](?:es|lib))[/\\]design-vue([/\\])/, '$1$2')
        let fixedContent = content
          .replace(/from ['"]\.\/src\//g, "from './")
          .replace(/import\(['"]\.\/src\//g, "import('./")

        if (/([/\\]components[/\\][^/\\]+)[/\\]src[/\\](?!index\.d\.ts)/.test(normalized)) {
          normalized = normalized.replace(/([/\\]components[/\\][^/\\]+)[/\\]src[/\\]/, '$1/')
          fixedContent = fixedContent
            .replace(/from ['"]\.\.\/\.\.\/\.\.\//g, "from '../../")
            .replace(/from ['"]\.\.\/\.\.\/(?!\.\.)/g, "from '../")
            .replace(/import\(['"]\.\.\/\.\.\/\.\.\//g, "import('../../")
            .replace(/import\(['"]\.\.\/\.\.\/(?!\.\.)/g, "import('../")
        }

        if (/[/\\](?:es|lib)[/\\][^/\\]+\.d\.ts$/.test(normalized)) {
          fixedContent = fixedContent
            .replace(/from ['"]\.\.\/components['"]/g, "from './components/index'")
            .replace(/from ['"]\.\.\/(utils|hooks|constants|icons)/g, "from './$1")
        }

        return {
          filePath: normalized,
          content: fixedContent
        }
      }
    }) as Plugin
  ],
  resolve: {
    alias: [
      {
        find: '@',
        replacement: resolve(__dirname, 'src')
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
      entry: resolve(__dirname, 'index.ts'),
      name: 'WDesignVue'
    },
    rollupOptions: {
      external: ['vue'],
      input: componentEntries,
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
