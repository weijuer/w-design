import Preview from './src/preview.vue'
import { withInstall } from '@w-design/utils'

export const WPreview = withInstall(Preview)

export default WPreview

export { previewProps, previewEmits, type PreviewProps, type PreviewEmits } from './src/interface'
