import { createVNode, render } from 'vue'
import MessageComponent from './message.vue'
import type { MessageHandler, MessageOptions, MessageType } from './interface'

interface MessageInstance {
  id: string
  close: () => void
  el: HTMLElement
}

const instances: MessageInstance[] = []
let seed = 1
const GAP = 16
const BASE_OFFSET = 20

const updateOffsets = () => {
  let currentOffset = BASE_OFFSET
  for (const item of instances) {
    item.el.style.top = `${currentOffset}px`
    currentOffset += (item.el.offsetHeight || 44) + GAP
  }
}

const removeInstance = (id: string) => {
  const idx = instances.findIndex(item => item.id === id)
  if (idx !== -1) {
    instances.splice(idx, 1)
    updateOffsets()
  }
}

const createMessage = (options: MessageOptions | string): MessageHandler => {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { close: () => undefined }
  }

  const normalized: MessageOptions =
    typeof options === 'string' ? { message: options } : { ...options }

  const id = normalized.id || `w-message-${seed++}`
  const container = document.createElement('div')

  let offset = normalized.offset ?? BASE_OFFSET
  for (const item of instances) {
    offset += (item.el.offsetHeight || 44) + GAP
  }

  const vnode = createVNode(MessageComponent, {
    ...normalized,
    id,
    offset,
    onDestroy: () => {
      render(null, container)
      container.remove()
      removeInstance(id)
    }
  })

  render(vnode, container)
  const el = container.firstElementChild as HTMLElement
  document.body.appendChild(container)

  const close = () => {
    vnode.component?.exposed?.close?.()
  }

  if (el) {
    instances.push({ id, close, el })
  }

  return { close }
}

type MessageFn = ((options: MessageOptions | string) => MessageHandler) & {
  primary: (msg: string | Omit<MessageOptions, 'type'>) => MessageHandler
  info: (msg: string | Omit<MessageOptions, 'type'>) => MessageHandler
  success: (msg: string | Omit<MessageOptions, 'type'>) => MessageHandler
  warning: (msg: string | Omit<MessageOptions, 'type'>) => MessageHandler
  error: (msg: string | Omit<MessageOptions, 'type'>) => MessageHandler
  closeAll: () => void
}

const buildTyped =
  (type: MessageType) =>
  (msg: string | Omit<MessageOptions, 'type'>): MessageHandler => {
    const opts: MessageOptions = typeof msg === 'string' ? { message: msg, type } : { ...msg, type }
    return createMessage(opts)
  }

export const message: MessageFn = Object.assign(createMessage, {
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
