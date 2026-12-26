import { type SetupContext, ref } from 'vue'
import type { AvatarEmits, AvatarProps } from './interface'

export const useAvatar = (_props: AvatarProps, emit: SetupContext<AvatarEmits>['emit']) => {
  const _ref = ref<HTMLElement>()

  const onClick = (event: MouseEvent) => {
    emit('click', event)
  }

  // const avatarGroupContext: any = inject(AVATAR_KEY);

  return { _ref, onClick }
}
