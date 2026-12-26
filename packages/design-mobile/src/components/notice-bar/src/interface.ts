import type { ExtractPropTypes, PropType } from 'vue'

export const wmNoticeBarProps = {
  text: {
    type: String,
    default: ''
  },
  mode: {
    type: String as PropType<'' | 'closeable' | 'link'>,
    default: ''
  },
  leftIcon: {
    type: String,
    default: 'info-outlined'
  },
  scrollable: Boolean,
  color: {
    type: String,
    default: ''
  },
  background: {
    type: String,
    default: ''
  }
} as const

export const wmNoticeBarEmits = {
  close: (evt: MouseEvent) => evt instanceof MouseEvent,
  click: (evt: MouseEvent) => evt instanceof MouseEvent
}

export type WmNoticeBarProps = ExtractPropTypes<typeof wmNoticeBarProps>
