import type { ExtractPropTypes, PropType } from 'vue'

export type DescriptionsSize = 'small' | 'default' | 'large'

export const descriptionsProps = {
  title: {
    type: String,
    default: ''
  },
  extra: {
    type: String,
    default: ''
  },
  column: {
    type: Number,
    default: 3
  },
  border: {
    type: Boolean,
    default: false
  },
  size: {
    type: String as PropType<DescriptionsSize>,
    default: 'default'
  }
} as const

export const descriptionsItemProps = {
  label: {
    type: String,
    default: ''
  },
  span: {
    type: Number,
    default: 1
  }
} as const

export type DescriptionsProps = ExtractPropTypes<typeof descriptionsProps>
export type DescriptionsItemProps = ExtractPropTypes<typeof descriptionsItemProps>
