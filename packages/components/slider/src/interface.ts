import type { ExtractPropTypes, PropType } from 'vue'

export type SliderValue = number | [number, number]
export type SliderOrientation = 'horizontal' | 'vertical'
export type SliderSize = 'small' | 'default' | 'large'
export type SliderColor = 'primary' | 'success' | 'warning' | 'danger' | 'info'

export interface SliderMark {
  value: number
  label?: string
}

export const sliderProps = {
  modelValue: {
    type: [Number, Array] as PropType<SliderValue>,
    default: 0
  },
  min: {
    type: Number,
    default: 0
  },
  max: {
    type: Number,
    default: 100
  },
  step: {
    type: Number,
    default: 1
  },
  label: {
    type: String,
    default: ''
  },
  orientation: {
    type: String as PropType<SliderOrientation>,
    default: 'horizontal'
  },
  size: {
    type: String as PropType<SliderSize>,
    default: 'default'
  },
  color: {
    type: String as PropType<SliderColor>,
    default: 'primary'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  showValue: {
    type: Boolean,
    default: false
  },
  showTooltip: {
    type: Boolean,
    default: false
  },
  showSteps: {
    type: Boolean,
    default: false
  },
  marks: {
    type: Array as PropType<Array<number | SliderMark>>,
    default: () => []
  },
  formatValue: {
    type: Function as PropType<(value: SliderValue) => string>,
    default: undefined
  },
  verticalHeight: {
    type: Number,
    default: 180
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export const sliderEmits = {
  'update:modelValue': (val: SliderValue) => typeof val === 'number' || Array.isArray(val),
  change: (val: SliderValue) => typeof val === 'number' || Array.isArray(val)
}

export type SliderProps = ExtractPropTypes<typeof sliderProps>
export type SliderEmits = typeof sliderEmits
