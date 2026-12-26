import type { ExtractPropTypes, PropType } from 'vue'

export interface ShareSheetOption {
  name: string
  icon?: string
  description?: string
}

export const wmShareSheetProps = {
  show: Boolean,
  title: {
    type: String,
    default: '立即分享给好友'
  },
  description: {
    type: String,
    default: ''
  },
  options: {
    type: Array as PropType<ShareSheetOption[]>,
    default: () => []
  },
  cancelText: {
    type: String,
    default: '取消'
  },
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const wmShareSheetEmits = {
  'update:show': (val: boolean) => typeof val === 'boolean',
  select: (option: ShareSheetOption, index: number) => Boolean(option) && typeof index === 'number',
  cancel: () => true
}

export type WmShareSheetProps = ExtractPropTypes<typeof wmShareSheetProps>
