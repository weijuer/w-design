import {
  type ComputedRef,
  type ExtractPropTypes,
  type InjectionKey,
  type PropType,
  inject
} from 'vue'
import type { Size } from '../../_utils'

export type ConfigThemeMode = 'light' | 'dark' | 'auto'
export type ConfigLocale = 'zh-CN' | 'en-US'

export interface ThemeOverrides {
  primaryColor?: string
  successColor?: string
  warningColor?: string
  dangerColor?: string
  infoColor?: string
  radiusTiny?: string
  radiusSmall?: string
  radiusMedium?: string
  radiusLarge?: string
  glassBg?: string
  glassBlur?: string
  [key: string]: string | undefined
}

export interface ConfigProviderContext {
  theme: ConfigThemeMode
  size: Size
  locale: ConfigLocale
  glass: boolean
  liquidLight: boolean
  refraction: boolean
  zIndex: number
  themeOverrides?: ThemeOverrides
}

export const CONFIG_PROVIDER_KEY: InjectionKey<ComputedRef<ConfigProviderContext>> =
  Symbol('WConfigProvider')

export function useConfigProvider() {
  return inject(CONFIG_PROVIDER_KEY, null)
}

export const configProviderProps = {
  theme: {
    type: String as PropType<ConfigThemeMode>,
    default: 'light'
  },
  size: {
    type: String as PropType<Size>,
    default: 'medium'
  },
  locale: {
    type: String as PropType<ConfigLocale>,
    default: 'zh-CN'
  },
  glass: {
    type: Boolean,
    default: true
  },
  liquidLight: {
    type: Boolean,
    default: true
  },
  refraction: {
    type: Boolean,
    default: false
  },
  zIndex: {
    type: Number,
    default: 1000
  },
  themeOverrides: {
    type: Object as PropType<ThemeOverrides>,
    default: undefined
  },
  global: {
    type: Boolean,
    default: false
  },
  tag: {
    type: String,
    default: 'div'
  }
} as const

export type ConfigProviderProps = ExtractPropTypes<typeof configProviderProps>
