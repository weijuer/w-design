import type { ExtractPropTypes, PropType } from 'vue'

export type PopoverTrigger = 'click' | 'hover' | 'focus'
export type PopoverPlacement =
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'top-start'
  | 'top-end'
  | 'bottom-start'
  | 'bottom-end'

export const popoverProps = {
  modelValue: {
    type: Boolean as PropType<boolean | undefined>,
    default: undefined
  },
  title: {
    type: String,
    default: ''
  },
  content: {
    type: String,
    default: ''
  },
  trigger: {
    type: String as PropType<PopoverTrigger>,
    default: 'click',
    validator(value: string) {
      return ['click', 'hover', 'focus'].includes(value)
    }
  },
  placement: {
    type: String as PropType<PopoverPlacement>,
    default: 'top',
    validator(value: string) {
      return [
        'top',
        'bottom',
        'left',
        'right',
        'top-start',
        'top-end',
        'bottom-start',
        'bottom-end'
      ].includes(value)
    }
  },
  width: {
    type: [String, Number] as PropType<string | number>,
    default: undefined
  },
  disabled: {
    type: Boolean,
    default: false
  },
  offset: {
    type: Number,
    default: 8
  },
  showArrow: {
    type: Boolean,
    default: true
  },
  color: {
    type: String as PropType<'default' | 'primary' | 'success' | 'warning' | 'danger'>,
    default: 'default'
  },
  radius: {
    type: String as PropType<'none' | 'sm' | 'md' | 'lg' | 'full'>,
    default: 'md'
  },
  shadow: {
    type: String as PropType<'none' | 'sm' | 'md' | 'lg'>,
    default: 'md'
  },
  backdrop: {
    type: String as PropType<'transparent' | 'opaque' | 'blur'>,
    default: 'transparent'
  },
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const popoverEmits = {
  'update:modelValue': (val: boolean) => typeof val === 'boolean',
  open: () => true,
  close: () => true
}

export type PopoverProps = ExtractPropTypes<typeof popoverProps>
export type PopoverEmits = typeof popoverEmits
