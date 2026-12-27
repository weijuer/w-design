import type { ExtractPropTypes, PropType } from 'vue'

export interface ChatSource {
  title: string
  url?: string
  domain?: string
}

export const chatMessageProps = {
  role: {
    type: String as PropType<'user' | 'assistant' | 'system'>,
    default: 'assistant'
  },
  name: {
    type: String,
    default: ''
  },
  avatar: {
    type: String,
    default: ''
  },
  model: {
    type: String,
    default: ''
  },
  content: {
    type: String,
    default: ''
  },
  time: {
    type: String,
    default: ''
  },
  reasoning: {
    type: String,
    default: ''
  },
  reasoningTitle: {
    type: String,
    default: '深度思考过程'
  },
  defaultReasoningOpen: {
    type: Boolean,
    default: false
  },
  sources: {
    type: Array as PropType<ChatSource[]>,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  },
  showActions: {
    type: Boolean,
    default: true
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export const chatMessageEmits = {
  copy: (content: string) => typeof content === 'string',
  regenerate: () => true,
  feedback: (type: 'like' | 'dislike') => type === 'like' || type === 'dislike'
}

export type ChatMessageProps = ExtractPropTypes<typeof chatMessageProps>
export type ChatMessageEmits = typeof chatMessageEmits
