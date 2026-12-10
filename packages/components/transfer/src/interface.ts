import type { ExtractPropTypes, PropType } from 'vue'

export interface TransferItem {
  key: string | number
  label: string
  disabled?: boolean
}

export const transferProps = {
  modelValue: {
    type: Array as PropType<Array<string | number>>,
    default: () => []
  },
  data: {
    type: Array as PropType<TransferItem[]>,
    default: () => []
  },
  titles: {
    type: Array as unknown as PropType<[string, string]>,
    default: () => ['源列表', '目标列表']
  },
  filterable: {
    type: Boolean,
    default: false
  },
  filterPlaceholder: {
    type: String,
    default: '请输入关键词搜索'
  }
} as const

export const transferEmits = {
  'update:modelValue': (val: Array<string | number>) => Array.isArray(val),
  change: (
    val: Array<string | number>,
    direction: 'left' | 'right',
    movedKeys: Array<string | number>
  ) =>
    Array.isArray(val) &&
    (direction === 'left' || direction === 'right') &&
    Array.isArray(movedKeys)
}

export type TransferProps = ExtractPropTypes<typeof transferProps>
export type TransferEmits = typeof transferEmits
