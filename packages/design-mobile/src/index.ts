import type { App, Component, Plugin } from 'vue'
import { MOBILE_COMPONENT_PREFIX, MOBILE_INSTALLED_KEY } from '@w-design/constants'
import components from './components'
import './styles/mobile.scss'

export * from './components/config-provider'
export * from './components/icon'
export * from './components/button'
export * from './components/cell'
export * from './components/cell-group'
export * from './components/tag'
export * from './components/badge'
export * from './components/divider'
export * from './components/image'
export * from './components/loading'
export * from './components/empty'
export * from './components/skeleton'
export * from './components/nav-bar'
export * from './components/tabbar'
export * from './components/tabs'
export * from './components/sticky'
export * from './components/back-top'
export * from './components/grid'
export * from './components/notice-bar'
export * from './components/field'
export * from './components/switch'
export * from './components/checkbox'
export * from './components/radio'
export * from './components/stepper'
export * from './components/search'
export * from './components/picker'
export * from './components/rate'
export * from './components/slider'
export * from './components/overlay'
export * from './components/popup'
export * from './components/action-sheet'
export * from './components/toast'
export * from './components/dialog'
export * from './components/pull-refresh'
export * from './components/list'
export * from './components/swipe'
export * from './components/swipe-cell'
export * from './components/progress'
export * from './components/count-down'
export * from './components/collapse'
export * from './components/cascader'
export * from './components/calendar'
export * from './components/uploader'
export * from './components/password-input'
export * from './components/number-keyboard'
export * from './components/sidebar'
export * from './components/index-bar'
export * from './components/pagination'
export * from './components/highlight'
export * from './components/share-sheet'
export * from './components/submit-bar'
export * from './components/action-bar'
export * from './components/text-ellipsis'
export * from './components/floating-bubble'
export * from './components/watermark'
export * from './components/space'
export * from './components/layout'
export * from './components/steps'
export * from './components/circle'
export * from './components/popover'
export * from './components/dropdown-menu'
export * from './components/notify'
export * from './components/image-preview'
export * from './components/date-picker'
export * from './components/time-picker'
export * from './components/card'
export * from './components/tree-select'
export * from './components/floating-panel'
export * from './components/form'
export * from './components/segmented'
export * from './components/signature'
export * from './components/rolling-text'
export { WDesignMobileResolver } from './resolver'

export const version = '5.0.0'

export interface MobileInstallOptions {
  /** Custom global component registration prefix (defaults to 'Wm') */
  prefix?: string
}

export const install = (app: App, options: MobileInstallOptions = {}) => {
  const markedApp = app as App & { [MOBILE_INSTALLED_KEY]?: boolean }
  if (markedApp[MOBILE_INSTALLED_KEY]) return
  markedApp[MOBILE_INSTALLED_KEY] = true

  const customPrefix = options.prefix?.trim()
  for (const comp of components) {
    const named = comp as Component & { name?: string }
    if (
      customPrefix &&
      customPrefix !== MOBILE_COMPONENT_PREFIX &&
      named.name?.startsWith(MOBILE_COMPONENT_PREFIX)
    ) {
      app.component(`${customPrefix}${named.name.slice(MOBILE_COMPONENT_PREFIX.length)}`, named)
    } else {
      app.use(comp as Plugin)
    }
  }
}

export default {
  version,
  install
}
