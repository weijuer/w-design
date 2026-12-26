import type { ExtractPropTypes, PropType } from 'vue'

export const wmFloatingPanelProps = {
  height: {
    type: Number,
    default: 220
  },
  anchors: {
    type: Array as PropType<number[]>,
    default: () => [100, 220, 420]
  },
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const wmFloatingPanelEmits = {
  'update:height': (val: number) => typeof val === 'number',
  heightChange: (payload: { height: number }) => typeof payload?.height === 'number'
}

export type WmFloatingPanelProps = ExtractPropTypes<typeof wmFloatingPanelProps>
