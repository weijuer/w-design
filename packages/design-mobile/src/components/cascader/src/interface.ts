import type { ExtractPropTypes, PropType } from 'vue'

export interface MobileCascaderOption {
  text: string
  value: string | number
  children?: MobileCascaderOption[]
  disabled?: boolean
}

export const wmCascaderProps = {
  modelValue: {
    type: [String, Number] as PropType<string | number>,
    default: ''
  },
  title: {
    type: String,
    default: '请选择'
  },
  placeholder: {
    type: String,
    default: '请选择'
  },
  options: {
    type: Array as PropType<MobileCascaderOption[]>,
    default: () => []
  },
  closeable: {
    type: Boolean,
    default: true
  }
} as const

export const wmCascaderEmits = {
  'update:modelValue': (val: string | number) => typeof val === 'string' || typeof val === 'number',
  change: (payload: { value: string | number; selectedOptions: MobileCascaderOption[] }) =>
    Boolean(payload),
  finish: (payload: { value: string | number; selectedOptions: MobileCascaderOption[] }) =>
    Boolean(payload),
  close: () => true
}

export type WmCascaderProps = ExtractPropTypes<typeof wmCascaderProps>
