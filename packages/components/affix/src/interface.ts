import type { ExtractPropTypes, PropType } from 'vue'

export const affixProps = {
  offsetTop: {
    type: Number,
    default: 0
  },
  offsetBottom: {
    type: Number,
    default: undefined
  },
  position: {
    type: String as PropType<'top' | 'bottom'>,
    default: 'top'
  },
  zIndex: {
    type: Number,
    default: 100
  }
} as const

export const affixEmits = {
  change: (fixed: boolean) => typeof fixed === 'boolean'
}

export type AffixProps = ExtractPropTypes<typeof affixProps>
