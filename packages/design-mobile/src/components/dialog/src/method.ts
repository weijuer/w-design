import { createVNode, render } from 'vue'
import Dialog from './dialog.vue'
import type { MobileDialogOptions } from './interface'

export function showDialog(options: MobileDialogOptions): Promise<'confirm'> {
  return new Promise((resolve, reject) => {
    if (typeof document === 'undefined') {
      resolve('confirm')
      return
    }
    const host = document.createElement('div')
    document.body.appendChild(host)

    const cleanup = () => {
      render(null, host)
      host.remove()
    }

    const vnode = createVNode(Dialog, {
      show: true,
      title: options.title ?? '',
      message: options.message ?? '',
      confirmButtonText: options.confirmButtonText ?? '确认',
      cancelButtonText: options.cancelButtonText ?? '取消',
      showCancelButton: options.showCancelButton ?? false,
      glass: options.glass ?? true,
      onConfirm: () => {
        cleanup()
        resolve('confirm')
      },
      onCancel: () => {
        cleanup()
        reject(new Error('cancel'))
      }
    })
    render(vnode, host)
  })
}

export const showConfirmDialog = (options: MobileDialogOptions) =>
  showDialog({ ...options, showCancelButton: true })
