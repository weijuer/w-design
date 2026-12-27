import type { ExtractPropTypes, PropType } from 'vue'

export interface PromptSuggestionItem {
  key: string
  title: string
  description?: string
  prompt: string
  tag?: string
}

export const promptSuggestionsProps = {
  title: {
    type: String,
    default: '你可以这样向我提问'
  },
  items: {
    type: Array as PropType<PromptSuggestionItem[]>,
    default: () => []
  },
  columns: {
    type: Number,
    default: 2
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export const promptSuggestionsEmits = {
  select: (item: PromptSuggestionItem) => Boolean(item && item.prompt !== undefined)
}

export type PromptSuggestionsProps = ExtractPropTypes<typeof promptSuggestionsProps>
export type PromptSuggestionsEmits = typeof promptSuggestionsEmits
