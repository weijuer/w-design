import type { ExtractPropTypes, PropType } from 'vue'

export interface AnchorItem {
  key: string
  title: string
  href: string
  children?: AnchorItem[]
}

export const anchorProps = {
  items: {
    type: Array as PropType<AnchorItem[]>,
    default: () => []
  },
  modelValue: {
    type: String,
    default: ''
  },
  offsetTop: {
    type: Number,
    default: 80
  },
  affix: {
    type: Boolean,
    default: false
  }
} as const

export const anchorEmits = {
  'update:modelValue': (key: string) => typeof key === 'string',
  change: (key: string) => typeof key === 'string'
}

export type AnchorProps = ExtractPropTypes<typeof anchorProps>
export type AnchorEmits = typeof anchorEmits
