import type { ExtractPropTypes, PropType } from 'vue'

export interface ActionSheetAction {
  name: string
  subname?: string
  color?: string
  disabled?: boolean
}

export const wmActionSheetProps = {
  show: Boolean,
  actions: {
    type: Array as PropType<ActionSheetAction[]>,
    default: () => []
  },
  description: {
    type: String,
    default: ''
  },
  cancelText: {
    type: String,
    default: '取消'
  },
  closeOnClickAction: {
    type: Boolean,
    default: true
  },
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const wmActionSheetEmits = {
  'update:show': (val: boolean) => typeof val === 'boolean',
  select: (action: ActionSheetAction, index: number) =>
    Boolean(action) && typeof index === 'number',
  cancel: () => true
}

export type WmActionSheetProps = ExtractPropTypes<typeof wmActionSheetProps>
