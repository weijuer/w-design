import type { ExtractPropTypes, PropType } from 'vue'

export type ChatBubbleRole = 'user' | 'assistant' | 'system'

export const chatBubbleProps = {
  role: {
    type: String as PropType<ChatBubbleRole>,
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
  content: {
    type: String,
    default: ''
  },
  time: {
    type: String,
    default: ''
  },
  loading: Boolean,
  glass: {
    type: Boolean,
    default: true
  }
}

export type ChatBubbleProps = ExtractPropTypes<typeof chatBubbleProps>
