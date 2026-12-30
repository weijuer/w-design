import type { ExtractPropTypes, PropType } from 'vue'

export interface MentionOption {
  label: string
  value: string
  disabled?: boolean
}

export const mentionsProps = {
  modelValue: {
    type: String,
    default: ''
  },
  options: {
    type: Array as PropType<MentionOption[]>,
    default: () => []
  },
  prefix: {
    type: String,
    default: '@'
  },
  placeholder: {
    type: String,
    default: '输入 @ 提及成员...'
  },
  rows: {
    type: Number,
    default: 3
  },
  disabled: Boolean,
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const mentionsEmits = {
  'update:modelValue': (val: string) => typeof val === 'string',
  select: (option: MentionOption) => Boolean(option)
}

export type MentionsProps = ExtractPropTypes<typeof mentionsProps>
