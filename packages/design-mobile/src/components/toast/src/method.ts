import { createVNode, render } from 'vue'
import Toast from './toast.vue'
import type { ToastOptions } from './interface'

let container: HTMLElement | null = null
let timer: ReturnType<typeof setTimeout> | null = null

export function closeToast() {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
  if (container) {
    render(null, container)
  }
}

export function showToast(options: string | ToastOptions) {
  if (typeof document === 'undefined') return { close: closeToast }
  const opts: ToastOptions = typeof options === 'string' ? { message: options } : options
  closeToast()

  if (!container) {
    container = document.createElement('div')
    document.body.appendChild(container)
  }

  const vnode = createVNode(Toast, {
    show: true,
    type: opts.type ?? 'text',
    message: opts.message ?? '',
    position: opts.position ?? 'middle',
    forbidClick: opts.forbidClick ?? false
  })
  render(vnode, container)

  const duration = opts.duration ?? 2000
  if (duration > 0) {
    timer = setTimeout(closeToast, duration)
  }

  return { close: closeToast }
}

export const showSuccessToast = (message: string | ToastOptions) =>
  showToast(
    typeof message === 'string' ? { type: 'success', message } : { ...message, type: 'success' }
  )

export const showFailToast = (message: string | ToastOptions) =>
  showToast(typeof message === 'string' ? { type: 'fail', message } : { ...message, type: 'fail' })

export const showLoadingToast = (message: string | ToastOptions) =>
  showToast(
    typeof message === 'string'
      ? { type: 'loading', message, duration: 0 }
      : { duration: 0, ...message, type: 'loading' }
  )
