import type { ExtractPropTypes, PropType } from 'vue'

export type FloatButtonType = 'default' | 'primary'
export type FloatButtonShape = 'circle' | 'square'

export const floatButtonProps = {
  type: {
    type: String as PropType<FloatButtonType>,
    default: 'default'
  },
  shape: {
    type: String as PropType<FloatButtonShape>,
    default: 'circle'
  },
  icon: {
    type: String,
    default: 'plus'
  },
  description: {
    type: String,
    default: ''
  },
  tooltip: {
    type: String,
    default: ''
  },
  glass: {
    type: Boolean,
    default: true
  },
  backTop: Boolean,
  visibilityHeight: {
    type: Number,
    default: 200
  }
}

export const floatButtonEmits = {
  click: (evt: MouseEvent) => evt instanceof MouseEvent
}

export type FloatButtonProps = ExtractPropTypes<typeof floatButtonProps>
