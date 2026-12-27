import type { ExtractPropTypes, PropType } from 'vue'

export interface ChecklistItem {
  key: string | number
  title: string
  description?: string
  done?: boolean
}

export const checklistCardProps = {
  title: {
    type: String,
    default: '新手引导清单'
  },
  description: {
    type: String,
    default: ''
  },
  items: {
    type: Array as PropType<ChecklistItem[]>,
    default: () => []
  },
  glass: {
    type: Boolean,
    default: true
  }
}

export const checklistCardEmits = {
  toggle: (item: ChecklistItem) => Boolean(item),
  'update:items': (items: ChecklistItem[]) => Array.isArray(items)
}

export type ChecklistCardProps = ExtractPropTypes<typeof checklistCardProps>
