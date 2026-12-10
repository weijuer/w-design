import { createVNode, render } from 'vue'
import NotificationComponent from './notification.vue'
import type {
  NotificationHandler,
  NotificationOptions,
  NotificationPosition,
  NotificationType
} from './interface'

interface NotificationInstance {
  id: string
  position: NotificationPosition
  close: () => void
  el: HTMLElement
}

const instances: NotificationInstance[] = []
let seed = 1
const GAP = 14
const BASE_OFFSET = 16

const updateOffsets = (position: NotificationPosition) => {
  const isTop = position.startsWith('top')
  let current = BASE_OFFSET
  for (const item of instances) {
    if (item.position !== position) continue
    if (isTop) {
      item.el.style.top = `${current}px`
    } else {
      item.el.style.bottom = `${current}px`
    }
    current += (item.el.offsetHeight || 72) + GAP
  }
}

const removeInstance = (id: string, position: NotificationPosition) => {
  const idx = instances.findIndex(item => item.id === id)
  if (idx !== -1) {
    instances.splice(idx, 1)
    updateOffsets(position)
  }
}

const createNotification = (options: NotificationOptions | string): NotificationHandler => {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { close: () => undefined }
  }

  const normalized: NotificationOptions =
    typeof options === 'string' ? { message: options } : { ...options }

  const id = normalized.id || `w-notification-${seed++}`
  const position: NotificationPosition = normalized.position || 'top-right'
  const container = document.createElement('div')

  let offset = normalized.offset ?? BASE_OFFSET
  for (const item of instances) {
    if (item.position === position) {
      offset += (item.el.offsetHeight || 72) + GAP
    }
  }

  const vnode = createVNode(NotificationComponent, {
    ...normalized,
    id,
    position,
    offset,
    onDestroy: () => {
      render(null, container)
      container.remove()
      removeInstance(id, position)
    }
  })

  render(vnode, container)
  const el = container.firstElementChild as HTMLElement
  document.body.appendChild(container)

  const close = () => {
    vnode.component?.exposed?.close?.()
  }

  if (el) {
    instances.push({ id, position, close, el })
  }

  return { close }
}

type NotificationFn = ((options: NotificationOptions | string) => NotificationHandler) & {
  primary: (opts: string | Omit<NotificationOptions, 'type'>) => NotificationHandler
  info: (opts: string | Omit<NotificationOptions, 'type'>) => NotificationHandler
  success: (opts: string | Omit<NotificationOptions, 'type'>) => NotificationHandler
  warning: (opts: string | Omit<NotificationOptions, 'type'>) => NotificationHandler
  error: (opts: string | Omit<NotificationOptions, 'type'>) => NotificationHandler
  closeAll: () => void
}

const buildTyped =
  (type: NotificationType) =>
  (opts: string | Omit<NotificationOptions, 'type'>): NotificationHandler => {
    const normalized: NotificationOptions =
      typeof opts === 'string' ? { message: opts, type } : { ...opts, type }
    return createNotification(normalized)
  }

export const notification: NotificationFn = Object.assign(createNotification, {
  primary: buildTyped('primary'),
  info: buildTyped('info'),
  success: buildTyped('success'),
  warning: buildTyped('warning'),
  error: buildTyped('error'),
  closeAll: () => {
    for (const item of [...instances]) {
      item.close()
    }
  }
})
