import { createVNode, render } from 'vue'
import AlertComponent from './alert.vue'

export type AlertMethodType = 'primary' | 'success' | 'warning' | 'error' | 'info'

export interface AlertMethodOptions {
  title?: string
  description?: string
  type?: AlertMethodType
  closable?: boolean
  showIcon?: boolean
  duration?: number
  onClose?: () => void
}

export interface AlertHandler {
  close: () => void
}

const instances: Array<{ id: number; el: HTMLElement; close: () => void }> = []
let seed = 1

const updateOffsets = () => {
  let top = 20
  for (const item of instances) {
    item.el.style.top = `${top}px`
    top += (item.el.offsetHeight || 52) + 12
  }
}

const createAlert = (options: AlertMethodOptions | string): AlertHandler => {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { close: () => undefined }
  }

  const normalized: AlertMethodOptions =
    typeof options === 'string' ? { title: options } : { ...options }

  const id = seed++
  const host = document.createElement('div')
  host.style.position = 'fixed'
  host.style.left = '50%'
  host.style.transform = 'translateX(-50%)'
  host.style.zIndex = '2010'
  host.style.width = 'min(90vw, 480px)'
  host.style.transition = 'top 0.2s ease'

  let top = 20
  for (const item of instances) {
    top += (item.el.offsetHeight || 52) + 12
  }
  host.style.top = `${top}px`

  let timer: ReturnType<typeof setTimeout> | undefined
  let closed = false

  const close = () => {
    if (closed) return
    closed = true
    if (timer) clearTimeout(timer)
    const idx = instances.findIndex(item => item.id === id)
    if (idx !== -1) {
      instances.splice(idx, 1)
      updateOffsets()
    }
    render(null, host)
    host.remove()
    normalized.onClose?.()
  }

  const vnode = createVNode(AlertComponent, {
    type: normalized.type ?? 'primary',
    title: normalized.title ?? '',
    description: normalized.description ?? '',
    closable: normalized.closable ?? true,
    showIcon: normalized.showIcon ?? true,
    onClose: close
  })

  render(vnode, host)
  document.body.appendChild(host)
  instances.push({ id, el: host, close })

  const duration = normalized.duration ?? 4000
  if (duration > 0) {
    timer = setTimeout(close, duration)
  }

  return { close }
}

type AlertFn = ((opts: AlertMethodOptions | string) => AlertHandler) & {
  primary: (opts: AlertMethodOptions | string) => AlertHandler
  success: (opts: AlertMethodOptions | string) => AlertHandler
  warning: (opts: AlertMethodOptions | string) => AlertHandler
  error: (opts: AlertMethodOptions | string) => AlertHandler
  info: (opts: AlertMethodOptions | string) => AlertHandler
  closeAll: () => void
}

const buildTyped =
  (type: AlertMethodType) =>
  (opts: AlertMethodOptions | string): AlertHandler => {
    const normalized: AlertMethodOptions =
      typeof opts === 'string' ? { title: opts, type } : { ...opts, type }
    return createAlert(normalized)
  }

export const alert: AlertFn = Object.assign(createAlert, {
  primary: buildTyped('primary'),
  success: buildTyped('success'),
  warning: buildTyped('warning'),
  error: buildTyped('error'),
  info: buildTyped('info'),
  closeAll: () => {
    for (const item of [...instances]) {
      item.close()
    }
  }
})
