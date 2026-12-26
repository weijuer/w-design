import type { ExtractPropTypes, PropType } from 'vue'

export interface MobilePopoverAction {
  text: string
  icon?: string
  color?: string
  disabled?: boolean
}

export type MobilePopoverPlacement =
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'top'
  | 'top-start'
  | 'top-end'

export const wmPopoverProps = {
  show: Boolean,
  actions: {
    type: Array as PropType<MobilePopoverAction[]>,
    default: () => []
  },
  placement: {
    type: String as PropType<MobilePopoverPlacement>,
    default: 'bottom'
  },
  theme: {
    type: String as PropType<'light' | 'dark'>,
    default: 'light'
  },
  glass: {
    type: Boolean,
    default: true
  },
  closeOnClickAction: {
    type: Boolean,
    default: true
  }
} as const

export const wmPopoverEmits = {
  'update:show': (val: boolean) => typeof val === 'boolean',
  select: (action: MobilePopoverAction, index: number) =>
    Boolean(action) && typeof index === 'number'
}

export type WmPopoverProps = ExtractPropTypes<typeof wmPopoverProps>
