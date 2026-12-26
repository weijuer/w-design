import type { ExtractPropTypes, PropType } from 'vue'

export const wmHighlightProps = {
  keywords: {
    type: [String, Array] as PropType<string | string[]>,
    default: ''
  },
  sourceString: {
    type: String,
    default: ''
  },
  caseSensitive: Boolean
} as const

export type WmHighlightProps = ExtractPropTypes<typeof wmHighlightProps>
