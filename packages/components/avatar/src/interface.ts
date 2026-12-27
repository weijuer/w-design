import type { ExtractPropTypes, PropType } from 'vue'

export type Size = number | 'tiny' | 'default' | 'small' | 'medium' | 'large'

export const avatarProps = {
  icon: {
    type: Object,
    default: () => {}
  },
  size: {
    type: [Number, String] as PropType<Size>,
    default: ''
  },
  square: Boolean,
  status: Boolean,
  bordered: Boolean,
  statusColor: String,
  statusStyle: Object,
  alt: String,
  src: String,
  srcSet: String
}

export const avatarEmits = ['click']

export type AvatarProps = ExtractPropTypes<typeof avatarProps>
export type AvatarEmits = typeof avatarEmits
