import type { ExtractPropTypes, PropType } from 'vue'

export const splitterProps = {
  modelValue: {
    type: Number,
    default: 50
  },
  direction: {
    type: String as PropType<'horizontal' | 'vertical'>,
    default: 'horizontal'
  },
  min: {
    type: Number,
    default: 15
  },
  max: {
    type: Number,
    default: 85
  },
  disabled: Boolean
}

export const splitterEmits = {
  'update:modelValue': (val: number) => typeof val === 'number',
  change: (val: number) => typeof val === 'number'
}

export type SplitterProps = ExtractPropTypes<typeof splitterProps>
