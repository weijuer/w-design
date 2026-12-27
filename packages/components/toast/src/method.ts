import { type Ref, TransitionGroup, createVNode, defineComponent, h, ref, render } from 'vue'
import type { ToastColor, ToastOptions, ToastPlacement } from './interface'
import ToastComponent from './toast.vue'

interface ToastInstance {
  id: string
  close: () => void
}

interface ToastRecord {
  id: string
  title: string
  description: string
  color: ToastColor
  placement: ToastPlacement
  closable: boolean
  actionText: string
  glass: boolean
  onAction?: () => void
}

const stackStores = new Map<ToastPlacement, Ref<ToastRecord[]>>()
const mountedContainers = new Map<ToastPlacement, HTMLElement>()
const activeClosers = new Map<string, () => void>()
let toastSeed = 0

function resolveColor(opts: ToastOptions): ToastColor {
  if (opts.type === 'error') return 'danger'
  if (opts.type) return opts.type
  return opts.color ?? 'default'
}

function createStackComponent(placement: ToastPlacement, listRef: Ref<ToastRecord[]>) {
  return defineComponent({
    name: 'WToastStack',
    setup() {
      const expanded = ref(false)
      const isTop = placement.startsWith('top-')

      return () =>
        h(
          'div',
          {
            class: [
              'w-toast-stack',
              isTop ? 'is-top' : 'is-bottom',
              { 'is-expanded': expanded.value }
            ],
            onMouseenter: () => {
              expanded.value = true
            },
            onMouseleave: () => {
              expanded.value = false
            },
            onFocusin: () => {
              expanded.value = true
            },
            onFocusout: () => {
              expanded.value = false
            }
          },
          [
            h(
              TransitionGroup,
              { name: 'w-toast-pop', tag: 'div', class: 'w-toast-stack__list' },
              {
                default: () =>
                  listRef.value.map((item, idx) =>
                    h(
                      'div',
                      {
                        key: item.id,
                        class: ['w-toast-slot', { 'is-hidden': !expanded.value && idx >= 3 }],
                        style: {
                          '--w-toast-index': String(idx),
                          zIndex: String(listRef.value.length - idx)
                        }
                      },
                      [
                        h(ToastComponent, {
                          id: item.id,
                          modelValue: true,
                          title: item.title,
                          description: item.description,
                          color: item.color,
                          placement: item.placement,
                          duration: 0,
                          closable: item.closable,
                          actionText: item.actionText,
                          glass: item.glass,
                          standalone: false,
                          onClose: () => activeClosers.get(item.id)?.(),
                          onAction: () => item.onAction?.()
                        })
                      ]
                    )
                  )
              }
            )
          ]
        )
    }
  })
}

function ensureStackMounted(placement: ToastPlacement, offset?: number): Ref<ToastRecord[]> | null {
  if (typeof document === 'undefined') return null
  let listRef = stackStores.get(placement)
  if (!listRef) {
    listRef = ref<ToastRecord[]>([])
    stackStores.set(placement, listRef)
  }

  let el = mountedContainers.get(placement)
  if (!el) {
    const cls = `w-toast-container--${placement}`
    el = (document.querySelector(`.${cls}`) as HTMLElement | null) ?? undefined
    if (!el) {
      el = document.createElement('div')
      el.className = `w-toast-container ${cls}`
      document.body.appendChild(el)
    }
    const StackComp = createStackComponent(placement, listRef)
    render(createVNode(StackComp), el)
    mountedContainers.set(placement, el)
  }

  if (typeof offset === 'number') {
    if (placement.startsWith('top-')) el.style.top = `${offset}px`
    else el.style.bottom = `${offset}px`
  }

  return listRef
}

function showToast(options: ToastOptions | string): ToastInstance {
  const opts: ToastOptions = typeof options === 'string' ? { title: options } : options
  const id = opts.id || `w-toast-${++toastSeed}`
  const placement = opts.placement ?? opts.position ?? 'bottom-right'

  if (typeof document === 'undefined') {
    return { id, close: () => {} }
  }

  const listRef = ensureStackMounted(placement, opts.offset)
  if (!listRef) return { id, close: () => {} }

  let closed = false
  let timer: ReturnType<typeof setTimeout> | undefined

  const close = () => {
    if (closed) return
    closed = true
    if (timer) clearTimeout(timer)
    activeClosers.delete(id)
    listRef.value = listRef.value.filter(item => item.id !== id)
    opts.onClose?.()

    if (listRef.value.length === 0) {
      const container = mountedContainers.get(placement)
      if (container) {
        render(null, container)
        container.remove()
        mountedContainers.delete(placement)
      }
    }
  }

  activeClosers.set(id, close)

  listRef.value = [
    {
      id,
      title: opts.title ?? '',
      description: opts.description ?? opts.message ?? '',
      color: resolveColor(opts),
      placement,
      closable: opts.closable ?? true,
      actionText: opts.actionText ?? '',
      glass: opts.glass ?? true,
      onAction: opts.onAction
    },
    ...listRef.value
  ]

  const duration = opts.duration ?? 4000
  if (duration > 0) {
    timer = setTimeout(close, duration)
  }

  return { id, close }
}

const createTypedToast = (color: ToastColor) => (options: ToastOptions | string) => {
  const opts: ToastOptions = typeof options === 'string' ? { title: options } : options
  return showToast({ ...opts, color })
}

export const toast = {
  show: showToast,
  primary: createTypedToast('primary'),
  success: createTypedToast('success'),
  warning: createTypedToast('warning'),
  danger: createTypedToast('danger'),
  error: createTypedToast('danger'),
  info: createTypedToast('info'),
  closeAll: () => {
    Array.from(activeClosers.values()).forEach(fn => fn())
  }
}
