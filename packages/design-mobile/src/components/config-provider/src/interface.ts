import {
  type ComputedRef,
  type ExtractPropTypes,
  type InjectionKey,
  type PropType,
  inject
} from 'vue'

export type MobileThemeMode = 'light' | 'dark' | 'auto'

export interface MobileThemeOverrides {
  primaryColor?: string
  successColor?: string
  warningColor?: string
  dangerColor?: string
  navbarHeight?: string
  tabbarHeight?: string
  radiusSmall?: string
  radiusMedium?: string
  radiusLarge?: string
  [key: string]: string | undefined
}

export interface MobileConfigContext {
  theme: 'light' | 'dark'
  glass: boolean
  zIndex: number
  themeOverrides?: MobileThemeOverrides
}

export const MOBILE_CONFIG_KEY: InjectionKey<ComputedRef<MobileConfigContext>> =
  Symbol('WmConfigProvider')

export function useMobileConfig() {
  return inject(MOBILE_CONFIG_KEY, null)
}

export const wmConfigProviderProps = {
  theme: {
    type: String as PropType<MobileThemeMode>,
    default: 'light'
  },
  glass: {
    type: Boolean,
    default: false
  },
  zIndex: {
    type: Number,
    default: 2000
  },
  themeOverrides: {
    type: Object as PropType<MobileThemeOverrides>,
    default: undefined
  },
  tag: {
    type: String,
    default: 'div'
  }
} as const

export type WmConfigProviderProps = ExtractPropTypes<typeof wmConfigProviderProps>
