import type { ExtractPropTypes, PropType } from 'vue'

export const wmCalendarProps = {
  type: {
    type: String as PropType<'single' | 'range'>,
    default: 'single'
  },
  title: {
    type: String,
    default: '日期选择'
  },
  confirmText: {
    type: String,
    default: '确定'
  },
  showConfirm: {
    type: Boolean,
    default: true
  }
} as const

export const wmCalendarEmits = {
  select: (val: Date | [Date, Date]) => Boolean(val),
  confirm: (val: Date | [Date, Date]) => Boolean(val)
}

export type WmCalendarProps = ExtractPropTypes<typeof wmCalendarProps>
