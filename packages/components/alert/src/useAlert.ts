import { type SetupContext, computed, ref } from 'vue'
import type { AlertEmits, AlertProps } from './interface'

export const useAlert = (props: AlertProps, emit: SetupContext<AlertEmits>['emit']) => {
  const isActive = ref(true)

  const alertClass = computed(() => {
    const { className, type, glass } = props

    return [
      className,
      type ? 'w-alert__' + type : '',
      { active: isActive.value, 'is-glass': glass }
    ]
  })

  const alertIconName = computed(() => {
    const { type } = props

    switch (type) {
      case 'default':
      case 'primary':
      case 'info':
        return 'info-outlined'
      case 'success':
        return 'check-outlined'
      case 'warning':
      case 'danger':
      case 'error':
        return 'exclamation-outlined'
      default:
        return 'info-outlined'
    }
  })

  const onClose = () => {
    isActive.value = false
    emit('close')
  }

  return {
    isActive,
    alertClass,
    alertIconName,
    onClose
  }
}
