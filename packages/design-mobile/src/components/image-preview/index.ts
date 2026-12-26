import { createApp, h, ref } from 'vue'
import { withInstall } from '@w-design/utils'
import ImagePreview from './src/image-preview.vue'
import type { MobileImagePreviewOptions } from './src/interface'

export const WmImagePreview = withInstall(ImagePreview)

export function showImagePreview(options: string[] | MobileImagePreviewOptions) {
  if (typeof document === 'undefined') return
  const opts: MobileImagePreviewOptions = Array.isArray(options) ? { images: options } : options

  const container = document.createElement('div')
  document.body.appendChild(container)
  const visible = ref(true)

  const app = createApp({
    render() {
      return h(ImagePreview, {
        show: visible.value,
        images: opts.images,
        startPosition: opts.startPosition ?? 0,
        showIndex: opts.showIndex ?? true,
        closeable: opts.closeable ?? true,
        'onUpdate:show': (val: boolean) => {
          visible.value = val
          if (!val) {
            setTimeout(() => {
              app.unmount()
              container.remove()
            }, 220)
          }
        }
      })
    }
  })

  app.mount(container)
}

export default WmImagePreview
export * from './src/interface'
