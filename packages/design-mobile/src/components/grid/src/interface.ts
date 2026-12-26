import type { ExtractPropTypes } from 'vue'

export const wmGridProps = {
  columnNum: {
    type: Number,
    default: 4
  },
  gutter: {
    type: Number,
    default: 0
  },
  border: {
    type: Boolean,
    default: true
  },
  square: Boolean
} as const

export const wmGridItemProps = {
  text: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: ''
  },
  dot: Boolean,
  badge: {
    type: [Number, String],
    default: ''
  }
}

export const wmGridItemEmits = {
  click: (evt: MouseEvent) => evt instanceof MouseEvent
}

export type WmGridProps = ExtractPropTypes<typeof wmGridProps>
export type WmGridItemProps = ExtractPropTypes<typeof wmGridItemProps>
