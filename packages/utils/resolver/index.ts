type Awaitable<T> = T | PromiseLike<T>
export interface ImportInfo {
  as?: string
  name?: string
  from: string
}

type SideEffectsInfo = (ImportInfo | string)[] | ImportInfo | string | undefined
interface ComponentInfo extends ImportInfo {
  sideEffects?: SideEffectsInfo
}
type ComponentResolveResult = Awaitable<string | ComponentInfo | null | undefined | void>
type ComponentResolverFunction = (name: string) => ComponentResolveResult
interface ComponentResolverObject {
  type: 'component' | 'directive'
  resolve: ComponentResolverFunction
}

export type ComponentResolver = ComponentResolverFunction | ComponentResolverObject

export interface WDesignVueResolverOptions {
  /**
   * import style css or sass with components
   *
   * @default 'css'
   */
  importStyle?: boolean | 'css' | 'sass'

  /**
   * exclude component name, if match do not resolve the name
   */
  exclude?: RegExp

  /**
   * custom component prefix (default: 'W' for Vue, 'Wm' for Mobile)
   */
  prefix?: string
}

function kebabCase(key: string) {
  const result = key.replace(/([A-Z])/g, ' $1').trim()
  return result.split(' ').join('-').toLowerCase()
}

function getSideEffects(
  partialName: string,
  options: WDesignVueResolverOptions
): SideEffectsInfo | undefined {
  const { importStyle = 'css' } = options

  if (!importStyle || partialName.endsWith('-item')) return

  if (importStyle === 'sass') {
    return [`w-design-vue/es/components/${partialName}/src/${partialName}.scss`]
  } else {
    return [`w-design-vue/es/components/${partialName}/style/index.css`]
  }
}

/**
 * Resolver for W-Design-Vue
 * @link https://weijuer.github.io/w-design-vue/
 * @version w-design-vue ^1.0.0, @vue ^3.2.0
 * @author weijuer
 */
export default function WDesignVueResolver(
  options: WDesignVueResolverOptions = {}
): ComponentResolverObject {
  const prefix = options.prefix || 'W'
  const pattern = new RegExp(`^${prefix}[A-Z]`)

  return {
    type: 'component',
    resolve: (name: string) => {
      if (options.exclude && name.match(options.exclude)) return
      if (pattern.test(name)) {
        const compName = name.slice(prefix.length)
        const partialName = kebabCase(compName)

        return {
          name: `W${compName}`,
          as: name,
          from: 'w-design-vue',
          sideEffects: getSideEffects(partialName, options)
        }
      }
    }
  }
}

export function WDesignMobileResolver(
  options: WDesignVueResolverOptions = {}
): ComponentResolverObject {
  const prefix = options.prefix || 'Wm'
  const pattern = new RegExp(`^${prefix}[A-Z]`)

  return {
    type: 'component',
    resolve: (name: string) => {
      if (options.exclude && name.match(options.exclude)) return
      if (pattern.test(name)) {
        const compName = name.slice(prefix.length)
        const partialName = kebabCase(compName)
        const { importStyle = 'css' } = options

        return {
          name: `Wm${compName}`,
          as: name,
          from: 'w-design-mobile',
          sideEffects: importStyle
            ? [`w-design-mobile/es/components/${partialName}/style/index.css`]
            : undefined
        }
      }
    }
  }
}
