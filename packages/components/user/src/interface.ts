import type { ExtractPropTypes, PropType } from 'vue'

export interface UserAvatarProps {
  src?: string
  name?: string
  size?: 'tiny' | 'small' | 'default' | 'medium' | 'large'
  bordered?: boolean
  status?: 'online' | 'offline' | 'busy'
}

export const userProps = {
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  avatarProps: {
    type: Object as PropType<UserAvatarProps>,
    default: () => ({})
  },
  src: {
    type: String,
    default: ''
  },
  focusable: {
    type: Boolean,
    default: false
  }
} as const

export const userEmits = {
  click: (evt: MouseEvent) => evt instanceof MouseEvent
}

export type UserProps = ExtractPropTypes<typeof userProps>
export type UserEmits = typeof userEmits
