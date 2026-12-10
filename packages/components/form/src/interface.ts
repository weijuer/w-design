import type { ExtractPropTypes, InjectionKey, PropType } from 'vue'

export type FormLayout = 'horizontal' | 'vertical' | 'inline'
export type FormLabelAlign = 'left' | 'right'
export type FormValidateTrigger = 'blur' | 'change'

export interface FormRule {
  required?: boolean
  message?: string
  trigger?: FormValidateTrigger | FormValidateTrigger[]
  min?: number
  max?: number
  pattern?: RegExp
  type?: 'string' | 'number' | 'email' | 'url' | 'array'
  validator?: (
    rule: FormRule,
    value: any
  ) => boolean | string | void | Promise<boolean | string | void>
}

export type FormRules = Record<string, FormRule | FormRule[]>

export const formProps = {
  model: {
    type: Object as PropType<Record<string, any>>,
    default: () => ({})
  },
  rules: {
    type: Object as PropType<FormRules>,
    default: () => ({})
  },
  layout: {
    type: String as PropType<FormLayout>,
    default: 'horizontal',
    validator(value: string) {
      return ['horizontal', 'vertical', 'inline'].includes(value)
    }
  },
  labelWidth: {
    type: [String, Number] as PropType<string | number>,
    default: '100px'
  },
  labelAlign: {
    type: String as PropType<FormLabelAlign>,
    default: 'right',
    validator(value: string) {
      return ['left', 'right'].includes(value)
    }
  },
  disabled: {
    type: Boolean,
    default: false
  }
} as const

export const formEmits = {
  submit: (evt: Event) => evt instanceof Event,
  validate: (_prop: string, _isValid: boolean, _message: string) => true
}

export const formItemProps = {
  label: {
    type: String,
    default: ''
  },
  prop: {
    type: String,
    default: ''
  },
  required: {
    type: Boolean,
    default: false
  },
  rules: {
    type: [Object, Array] as PropType<FormRule | FormRule[]>,
    default: undefined
  },
  labelWidth: {
    type: [String, Number] as PropType<string | number>,
    default: undefined
  },
  error: {
    type: String,
    default: ''
  },
  showMessage: {
    type: Boolean,
    default: true
  }
} as const

export interface FormItemContext {
  prop: string
  validate: (trigger?: FormValidateTrigger) => Promise<boolean>
  resetField: () => void
  clearValidate: () => void
}

export interface FormContext {
  model: Record<string, any>
  rules: FormRules
  layout: FormLayout
  labelWidth: string | number
  labelAlign: FormLabelAlign
  disabled: boolean
  addField: (field: FormItemContext) => void
  removeField: (field: FormItemContext) => void
  emitValidate: (prop: string, isValid: boolean, message: string) => void
}

export const FORM_KEY: InjectionKey<FormContext> = Symbol('WForm')

export type FormProps = ExtractPropTypes<typeof formProps>
export type FormItemProps = ExtractPropTypes<typeof formItemProps>
