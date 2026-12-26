import Avatar from './src/avatar.vue'
import { withInstall } from '@w-design/utils'

export const WAvatar = withInstall(Avatar)

export default WAvatar

export { avatarProps, avatarEmits, type AvatarProps, type AvatarEmits } from './src/interface'
