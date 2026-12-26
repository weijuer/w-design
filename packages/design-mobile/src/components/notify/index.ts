import { createApp, h } from 'vue'
import { withInstall } from '@w-design/utils'
import Notify from './src/notify.vue'
import type { MobileNotifyOptions } from './src/interface'

export const WmNotify = withInstall(Notify)

let notifyTimer: ReturnType<typeof setTimeout> | null = null
let activeCleanup: (() => void) | null = null

export function closeNotify() {
  if (notifyTimer) {
    clearTimeout(notifyTimer)
    notifyTimer = null
  }
  activeCleanup?.()
  activeCleanup = null
}

export function showNotify(options: string | MobileNotifyOptions) {
  if (typeof document === 'undefined') return
  closeNotify()
  const opts: MobileNotifyOptions = typeof options === 'string' ? { message: options } : options

  const container = document.createElement('div')
  document.body.appendChild(container)

  const app = createApp({
    render() {
      return h(Notify, {
        show: true,
        type: opts.type ?? 'danger',
        message: opts.message ?? '',
        color: opts.color,
        background: opts.background
      })
    }
  })

  app.mount(container)
  activeCleanup = () => {
    app.unmount()
    container.remove()
  }

  const duration = opts.duration ?? 2500
  if (duration > 0) {
    notifyTimer = setTimeout(closeNotify, duration)
  }
}

export default WmNotify
export * from './src/interface'
