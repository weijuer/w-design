import type { ExtractPropTypes } from 'vue'

export const wmNumberKeyboardProps = {
  show: Boolean,
  title: {
    type: String,
    default: ''
  },
  extraKey: {
    type: String,
    default: ''
  },
  closeButtonText: {
    type: String,
    default: '完成'
  },
  safeAreaInsetBottom: {
    type: Boolean,
    default: true
  },
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const wmNumberKeyboardEmits = {
  'update:show': (val: boolean) => typeof val === 'boolean',
  input: (key: string) => typeof key === 'string',
  delete: () => true,
  close: () => true
}

export type WmNumberKeyboardProps = ExtractPropTypes<typeof wmNumberKeyboardProps>
