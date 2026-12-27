import type { ExtractPropTypes } from 'vue'
import { inputEmits, inputProps } from '../../input/src/interface'

export const textareaProps = Object.assign({}, inputProps, {
  autosize: {
    type: [Boolean, Object],
    default: true
  },
  modelValue: {
    type: String,
    default: ''
  },
  rows: {
    type: String,
    default: '6'
  },
  defaultValue: String,
  clearable: Boolean,
  showCount: Boolean,
  invalid: Boolean,
  errorMessage: {
    type: String,
    default: ''
  }
})

export const textareaEmits = [...inputEmits, 'press-enter']

export type TextareaProps = ExtractPropTypes<typeof textareaProps>
export type TextareaEmits = typeof textareaEmits
