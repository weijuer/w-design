import type { ExtractPropTypes, PropType } from 'vue'

export interface PromptAttachment {
  id: string
  name: string
  size?: number
  type?: string
  url?: string
}

export interface PromptModelOption {
  value: string
  label: string
  badge?: string
}

export interface PromptSubmitMeta {
  model: string
  attachments: PromptAttachment[]
  webSearch: boolean
  deepThink: boolean
}

export const promptInputProps = {
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: '输入你的问题或指令，支持拖拽文件，Enter 发送...'
  },
  maxlength: {
    type: Number,
    default: 4000
  },
  rows: {
    type: Number,
    default: 2
  },
  maxRows: {
    type: Number,
    default: 8
  },
  suggestions: {
    type: Array as PropType<string[]>,
    default: () => []
  },
  attachments: {
    type: Array as PropType<PromptAttachment[]>,
    default: () => []
  },
  allowAttachments: {
    type: Boolean,
    default: false
  },
  accept: {
    type: String,
    default: 'image/*,.pdf,.txt,.md,.csv,.json'
  },
  models: {
    type: Array as PropType<PromptModelOption[]>,
    default: () => []
  },
  model: {
    type: String,
    default: ''
  },
  allowWebSearch: {
    type: Boolean,
    default: false
  },
  webSearch: {
    type: Boolean,
    default: false
  },
  allowDeepThink: {
    type: Boolean,
    default: false
  },
  deepThink: {
    type: Boolean,
    default: false
  },
  showCount: {
    type: Boolean,
    default: true
  },
  loading: Boolean,
  disabled: Boolean,
  glass: {
    type: Boolean,
    default: true
  }
}

export const promptInputEmits = {
  'update:modelValue': (val: string) => typeof val === 'string',
  'update:attachments': (list: PromptAttachment[]) => Array.isArray(list),
  'update:model': (val: string) => typeof val === 'string',
  'update:webSearch': (val: boolean) => typeof val === 'boolean',
  'update:deepThink': (val: boolean) => typeof val === 'boolean',
  submit: (val: string, meta?: PromptSubmitMeta) =>
    typeof val === 'string' && (meta === undefined || typeof meta === 'object'),
  stop: () => true,
  attach: (files: PromptAttachment[]) => Array.isArray(files),
  removeAttachment: (item: PromptAttachment) => Boolean(item)
}

export type PromptInputProps = ExtractPropTypes<typeof promptInputProps>
export type PromptInputEmits = typeof promptInputEmits
