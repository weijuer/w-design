import type { ExtractPropTypes, PropType } from 'vue'
import type { WmFormRule } from '../../form/src/interface'

export const wmFieldProps = {
  modelValue: {
    type: [String, Number] as PropType<string | number>,
    default: ''
  },
  name: {
    type: String,
    default: ''
  },
  rules: {
    type: Array as PropType<WmFormRule[]>,
    default: () => []
  },
  label: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  },
  placeholder: {
    type: String,
    default: ''
  },
  maxlength: {
    type: Number,
    default: undefined
  },
  showWordLimit: Boolean,
  clearable: Boolean,
  required: Boolean,
  disabled: Boolean,
  readonly: Boolean,
  errorMessage: {
    type: String,
    default: ''
  },
  inputAlign: {
    type: String as PropType<'left' | 'center' | 'right'>,
    default: 'left'
  }
} as const

export const wmFieldEmits = {
  'update:modelValue': (val: string | number) => typeof val === 'string' || typeof val === 'number',
  clear: () => true,
  focus: (evt: FocusEvent) => evt instanceof FocusEvent,
  blur: (evt: FocusEvent) => evt instanceof FocusEvent
}

export type WmFieldProps = ExtractPropTypes<typeof wmFieldProps>
