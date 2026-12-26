import { COMPONENT_PREFIX, INSTALLED_KEY } from '@w-design/constants'
import type { App, Component, Plugin } from 'vue'
import { version } from './package.json'

export interface DesignInstallOptions {
  /** Custom global component registration prefix (defaults to 'W') */
  prefix?: string
}

export const designInstaller = (components: Plugin[] = []) => {
  const install = (app: App, options: DesignInstallOptions = {}) => {
    const markedApp = app as App & { [INSTALLED_KEY]?: boolean }
    if (markedApp[INSTALLED_KEY]) return
    markedApp[INSTALLED_KEY] = true

    const customPrefix = options.prefix?.trim()
    if (!customPrefix || customPrefix === COMPONENT_PREFIX) {
      components.forEach(c => app.use(c))
      return
    }

    components.forEach(comp => {
      const named = comp as Component & { name?: string }
      const rawName = named.name
      if (rawName && rawName.startsWith(COMPONENT_PREFIX)) {
        app.component(`${customPrefix}${rawName.slice(COMPONENT_PREFIX.length)}`, named)
      } else {
        app.use(comp)
      }
    })
  }

  return {
    install,
    version
  }
}
