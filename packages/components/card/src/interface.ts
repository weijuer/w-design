import type { ExtractPropTypes, PropType } from 'vue'

export type Size = number | 'default' | 'small' | 'medium' | 'large'

export const previewProps = {
  size: {
    type: [Number, String] as PropType<Size>,
    default: ''
  },
  type: String,
  title: { default: '', type: [Object, String] },
  footer: { default: '', type: [Object, String] },
  extra: { default: '', type: [Object, String] },
  actions: { type: Array as PropType<string[]>, default: () => [] },
  desc: String,
  hoverable: Boolean,
  loading: Boolean,
  bordered: Boolean,
  glass: {
    type: Boolean,
    default: true
  }
}

export const previewEmits = ['click', 'action-click']

export type PreviewProps = ExtractPropTypes<typeof previewProps>
export type PreviewEmits = typeof previewEmits
