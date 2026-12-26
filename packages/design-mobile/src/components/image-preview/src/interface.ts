import type { ExtractPropTypes, PropType } from 'vue'

export interface MobileImagePreviewOptions {
  images: string[]
  startPosition?: number
  showIndex?: boolean
  closeable?: boolean
}

export const wmImagePreviewProps = {
  show: Boolean,
  images: {
    type: Array as PropType<string[]>,
    default: () => []
  },
  startPosition: {
    type: Number,
    default: 0
  },
  showIndex: {
    type: Boolean,
    default: true
  },
  closeable: {
    type: Boolean,
    default: true
  }
} as const

export const wmImagePreviewEmits = {
  'update:show': (val: boolean) => typeof val === 'boolean',
  change: (index: number) => typeof index === 'number',
  close: () => true
}

export type WmImagePreviewProps = ExtractPropTypes<typeof wmImagePreviewProps>
