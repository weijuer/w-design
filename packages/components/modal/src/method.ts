import { createVNode, render } from 'vue'
import ModalComponent from './modal.vue'

export type ModalMethodType = 'info' | 'success' | 'warning' | 'error' | 'confirm'

export interface ModalOptions {
  title?: string
  content?: string | (() => any)
  okText?: string
  cancelText?: string
  okType?: 'primary' | 'success' | 'warning' | 'danger' | 'info'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  dismissable?: boolean
  backdrop?: 'transparent' | 'opaque' | 'blur'
  onOk?: () => void | Promise<void>
  onCancel?: () => void
}

const createModal = (options: ModalOptions | string): Promise<boolean> => {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.resolve(false)
  }

  const normalized: ModalOptions =
    typeof options === 'string' ? { title: '提示', content: options } : { ...options }

  return new Promise<boolean>(resolve => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    let settled = false
    const cleanup = () => {
      setTimeout(() => {
        render(null, container)
        container.remove()
      }, 260)
    }

    const finish = (result: boolean) => {
      if (settled) return
      settled = true
      // 通过重新渲染传入新的 modelValue 关闭弹窗，避免直接改写组件 props
      render(createVNode(ModalComponent, { ...vnodeProps, modelValue: false }), container)
      cleanup()
      resolve(result)
    }

    // 组件的出现方式（按钮、遮罩、Esc）都会先 emit('cancel') 再 emit('update:modelValue')，
    // 统一收敛到这里并用 settled 去重，保证用户回调只触发一次
    const handleCancel = () => {
      if (settled) return
      normalized.onCancel?.()
      finish(false)
    }

    const vnodeProps = {
      modelValue: true,
      title: normalized.title ?? '提示',
      content: normalized.content ?? '',
      okText: normalized.okText ?? '确定',
      cancelText: normalized.cancelText ?? '取消',
      okType: normalized.okType ?? 'primary',
      size: normalized.size ?? 'sm',
      dismissable: normalized.dismissable ?? true,
      backdrop: normalized.backdrop ?? 'opaque',
      'onUpdate:modelValue': (val: boolean) => {
        if (!val) {
          handleCancel()
        }
      },
      onOk: async () => {
        await normalized.onOk?.()
        finish(true)
      },
      onCancel: () => {
        handleCancel()
      }
    }

    render(createVNode(ModalComponent, vnodeProps), container)
  })
}

const okTypeMap: Record<ModalMethodType, ModalOptions['okType']> = {
  confirm: 'primary',
  info: 'info',
  success: 'success',
  warning: 'warning',
  error: 'danger'
}

type ModalFn = ((options: ModalOptions | string) => Promise<boolean>) & {
  confirm: (opts: ModalOptions | string) => Promise<boolean>
  info: (opts: ModalOptions | string) => Promise<boolean>
  success: (opts: ModalOptions | string) => Promise<boolean>
  warning: (opts: ModalOptions | string) => Promise<boolean>
  error: (opts: ModalOptions | string) => Promise<boolean>
}

const buildTyped =
  (type: ModalMethodType) =>
  (opts: ModalOptions | string): Promise<boolean> => {
    const normalized: ModalOptions =
      typeof opts === 'string'
        ? { title: '提示', content: opts, okType: okTypeMap[type] }
        : { okType: okTypeMap[type], ...opts }
    return createModal(normalized)
  }

export const modal: ModalFn = Object.assign(createModal, {
  confirm: buildTyped('confirm'),
  info: buildTyped('info'),
  success: buildTyped('success'),
  warning: buildTyped('warning'),
  error: buildTyped('error')
})
