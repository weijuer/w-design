import { type SetupContext, computed, ref, watch } from 'vue'
import type { ModalEmits, ModalProps } from './interface'
import { addUnit } from '../../_utils'
import { useEventListener, useZIndex } from '@w-design/hooks'

export const useModal = (props: ModalProps, emit: SetupContext<ModalEmits>['emit']) => {
  const _ref = ref<HTMLElement>()
  const { currentZIndex, nextZIndex } = useZIndex(1000)
  const dynamicZIndex = ref(currentZIndex.value)

  watch(
    () => props.modelValue,
    val => {
      if (val) {
        dynamicZIndex.value = nextZIndex()
      }
    },
    { immediate: true }
  )

  const modalClass = computed(() => {
    const { type, backdrop, placement, centered, bordered, glass } = props

    return [
      type ? 'w-modal__' + type : '',
      placement ? 'w-modal__' + placement : '',
      backdrop && backdrop != 'opaque' ? 'w-modal__overlay-' + backdrop : '',
      {
        'is-centered': centered,
        'is-bordered': bordered,
        'is-glass': glass,
        'is-solid': glass === false
      }
    ]
  })

  const modalStyle = computed(() => {
    const { width } = props
    if (!width) return {}
    const unit = addUnit(width)
    return {
      width: unit,
      '--w-modal-max-width': unit
    }
  })

  const onOk = (e: Event) => {
    emit('ok', e)
  }

  const onCancel = (e: Event) => {
    emit('cancel', e)
    emit('update:modelValue', false)
  }

  const onOverlayClick = (event: Event) => {
    const { dismissable } = props

    if (!dismissable) {
      return
    }

    onCancel(event)
  }

  const onEsc = (event: Event) => {
    const { dismissable } = props

    if (!dismissable) {
      return
    }

    if ((event as KeyboardEvent).code === 'Escape') {
      onCancel(event)
    }
  }

  if (typeof document !== 'undefined') {
    useEventListener(document, 'keydown', onEsc)
  }

  return {
    _ref,
    dynamicZIndex,
    modalClass,
    modalStyle,
    onOk,
    onCancel,
    onOverlayClick
  }
}
