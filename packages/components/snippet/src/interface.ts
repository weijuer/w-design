import type { ExtractPropTypes, PropType } from 'vue'

export type SnippetType = 'default' | 'primary' | 'success' | 'warning' | 'danger'
export type SnippetVariant = 'flat' | 'bordered' | 'solid'

export const snippetProps = {
  code: {
    type: String,
    default: ''
  },
  symbol: {
    type: String,
    default: '$'
  },
  type: {
    type: String as PropType<SnippetType>,
    default: 'default'
  },
  variant: {
    type: String as PropType<SnippetVariant>,
    default: 'flat'
  },
  hideCopyButton: {
    type: Boolean,
    default: false
  },
  hideSymbol: {
    type: Boolean,
    default: false
  }
} as const

export const snippetEmits = {
  copy: (code: string) => typeof code === 'string'
}

export type SnippetProps = ExtractPropTypes<typeof snippetProps>
export type SnippetEmits = typeof snippetEmits
