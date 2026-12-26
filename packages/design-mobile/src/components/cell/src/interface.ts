import type { ExtractPropTypes, PropType } from 'vue'

export const wmCellProps = {
  title: {
    type: [String, Number] as PropType<string | number>,
    default: ''
  },
  value: {
    type: [String, Number] as PropType<string | number>,
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: ''
  },
  isLink: Boolean,
  clickable: Boolean,
  center: Boolean,
  required: Boolean,
  border: {
    type: Boolean,
    default: true
  }
} as const

export const wmCellEmits = {
  click: (evt: MouseEvent) => evt instanceof MouseEvent
}

export type WmCellProps = ExtractPropTypes<typeof wmCellProps>
