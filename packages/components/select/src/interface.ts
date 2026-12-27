import type { ExtractPropTypes, InjectionKey, PropType } from 'vue'
import type { Numeric, Size, Type } from '../../_utils'

export enum SelectItemType {
  NEXT = 'next',
  PREV = 'prev',
  DOT = 'dot'
}

export type SelectItem = {
  type: string
  text: Numeric
  number: number
  active?: boolean
}

export interface Option {
  label: Numeric
  value: Numeric
  selected?: boolean
  disabled?: boolean
}

export interface Options {
  label: Numeric
  options: Option[]
}

export type SelectProvide = {
  props: SelectProps
  updateValue: (option: Numeric) => void
  isSelected: (option: Numeric) => boolean
}

export const SELECT_KEY: InjectionKey<SelectProvide> = Symbol('select')

export const isNumbericArray = (options: Numeric[] | Option[] | Options[]): options is Numeric[] =>
  options.every(option => typeof option === 'string' || typeof option === 'number')

export const isOptionArray = (options: Numeric[] | Option[] | Options[]): options is Option[] =>
  options.every(
    option =>
      typeof option === 'object' &&
      option !== null &&
      'label' in option &&
      'value' in option &&
      !('options' in option)
  )

export const isOptionGroupArray = (
  options: Numeric[] | Option[] | Options[]
): options is Options[] =>
  options.every(option => typeof option === 'object' && option !== null && 'options' in option)

export type SelectionMode = 'single' | 'multiple'

export const selectProps = {
  mode: {
    type: String as PropType<SelectionMode>,
    default: 'single'
  },
  modelValue: {
    type: [String, Number, Array] as PropType<Numeric | Numeric[]>,
    default: ''
  },
  selectedKeys: {
    type: [String, Number, Array] as PropType<Numeric | Numeric[]>
  },
  defaultSelectedKeys: {
    type: [String, Number, Array] as PropType<Numeric | Numeric[]>,
    default: ''
  },
  disabledKeys: {
    type: [String, Array] as PropType<string[]>
  },
  type: {
    type: String as PropType<Type>
  },
  size: {
    type: String as PropType<Size>
  },
  options: {
    type: [String, Number, Array] as PropType<Numeric[] | Option[] | Options[]>,
    default: []
  },
  name: String,
  label: String,
  placeholder: String,
  required: Boolean,
  invalid: Boolean,
  errorMessage: String,
  radius: {
    type: String as PropType<'sm' | 'md' | 'lg' | 'full'>,
    default: 'lg'
  },
  className: String,
  multiple: Boolean,
  borderd: Boolean,
  disabled: Boolean,
  loading: Boolean,
  closable: Boolean,
  filterable: Boolean,
  searchPlaceholder: {
    type: String,
    default: '搜索...'
  },
  glass: {
    type: Boolean,
    default: true
  }
}

export const selectOptionProps = {
  value: [String, Number] as PropType<Numeric>,
  label: String,
  selected: Boolean,
  disabled: Boolean
}

export const selectOptionGroupProps = {
  label: [String, Number] as PropType<Numeric>,
  value: String as PropType<Numeric>
}

export const selectEmits = ['update:modelValue', 'change']
export const selectOptionEmits = ['select']

export type SelectProps = ExtractPropTypes<typeof selectProps>
export type SelectEmits = typeof selectEmits
export type SelectOptionProps = ExtractPropTypes<typeof selectOptionProps>
export type SelectOptionEmits = typeof selectOptionEmits
export type SelectOptionGroupProps = ExtractPropTypes<typeof selectOptionGroupProps>
