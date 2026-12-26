import type { ExtractPropTypes, PropType } from 'vue'

export interface MobileUploaderFile {
  url?: string
  name?: string
  file?: File
}

export const wmUploaderProps = {
  modelValue: {
    type: Array as PropType<MobileUploaderFile[]>,
    default: () => []
  },
  maxCount: {
    type: Number,
    default: 9
  },
  accept: {
    type: String,
    default: 'image/*'
  },
  multiple: Boolean,
  disabled: Boolean
} as const

export const wmUploaderEmits = {
  'update:modelValue': (list: MobileUploaderFile[]) => Array.isArray(list),
  delete: (file: MobileUploaderFile, index: number) => Boolean(file) && typeof index === 'number'
}

export type WmUploaderProps = ExtractPropTypes<typeof wmUploaderProps>
