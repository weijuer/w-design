import type { ExtractPropTypes } from 'vue'

export const wmNavBarProps = {
  title: {
    type: String,
    default: ''
  },
  leftText: {
    type: String,
    default: ''
  },
  rightText: {
    type: String,
    default: ''
  },
  leftArrow: Boolean,
  border: {
    type: Boolean,
    default: true
  },
  fixed: Boolean,
  placeholder: Boolean,
  safeAreaInsetTop: Boolean,
  glass: {
    type: Boolean,
    default: true
  },
  zIndex: {
    type: Number,
    default: 100
  }
} as const

export const wmNavBarEmits = {
  clickLeft: (evt: MouseEvent) => evt instanceof MouseEvent,
  clickRight: (evt: MouseEvent) => evt instanceof MouseEvent
}

export type WmNavBarProps = ExtractPropTypes<typeof wmNavBarProps>
