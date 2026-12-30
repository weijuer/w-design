import type { ExtractPropTypes, InjectionKey, PropType } from 'vue'

export type WmFormValidateTrigger = 'onBlur' | 'onChange' | 'onSubmit'

export interface WmFormRule {
  required?: boolean
  message?: string
  pattern?: RegExp
  trigger?: WmFormValidateTrigger | WmFormValidateTrigger[]
  validator?: (
    value: any,
    rule: WmFormRule
  ) => boolean | string | void | Promise<boolean | string | void>
}

export interface WmFormFieldContext {
  name: string
  getValue: () => any
  validate: (trigger?: WmFormValidateTrigger) => Promise<string | null>
  resetValidation: () => void
}

export interface WmFormContext {
  labelWidth?: string | number
  labelAlign?: 'left' | 'center' | 'right' | 'top'
  inputAlign?: 'left' | 'center' | 'right'
  readonly?: boolean
  disabled?: boolean
  addField: (field: WmFormFieldContext) => void
  removeField: (field: WmFormFieldContext) => void
}

export const WM_FORM_KEY: InjectionKey<WmFormContext> = Symbol('WmForm')

export const wmFormProps = {
  labelWidth: {
    type: [String, Number] as PropType<string | number>,
    default: '6.2em'
  },
  labelAlign: {
    type: String as PropType<'left' | 'center' | 'right' | 'top'>,
    default: 'left'
  },
  inputAlign: {
    type: String as PropType<'left' | 'center' | 'right'>,
    default: 'left'
  },
  readonly: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  inset: {
    type: Boolean,
    default: true
  },
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const wmFormEmits = {
  submit: (_values: Record<string, any>) => true,
  failed: (_info: {
    values: Record<string, any>
    errors: Array<{ name: string; message: string }>
  }) => true
}

export type WmFormProps = ExtractPropTypes<typeof wmFormProps>
export type WmFormEmits = typeof wmFormEmits
