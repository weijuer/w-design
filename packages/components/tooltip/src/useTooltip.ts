import { type SetupContext, computed, nextTick, onBeforeUnmount, reactive, ref } from 'vue'
import type { TooltipEmits, TooltipProps } from './interface'
import { useDebounceFn, useEventListener } from '@w-design/hooks'
import { addUnit } from '../../_utils'

export const useTooltip = (props: TooltipProps, emit: SetupContext<TooltipEmits>['emit']) => {
  const targetWrapperRef = ref<HTMLSpanElement>()
  const popperRef = ref<HTMLDivElement>()
  // const targetRef = ref<HTMLElement>()
  const { modelValue, defaultOpen, placement } = props
  const visible = ref(defaultOpen ? defaultOpen : modelValue)
  const placementInner = ref(placement ? placement : 'top')

  const state = reactive({
    top: 0,
    left: 0,
    arrowX: '',
    arrowY: ''
  })

  const tooltipClass = computed(() => {
    const { className, type, arrowed, showArrow, glass } = props

    return [
      className,
      type ? 'w-tooltip__' + type : '',
      placementInner.value ? 'w-tooltip__' + placementInner.value : '',
      {
        'is-arrowed': arrowed || showArrow,
        'is-glass': glass
      }
    ]
  })

  const tooltipStyle = computed(() => {
    const { openDelay, closeDelay } = props

    return {
      top: state.top + 'px',
      left: state.left + 'px',
      '--w-arrow-x': state.arrowX || undefined,
      '--w-arrow-y': state.arrowY || undefined,
      transitionDelay: visible.value ? addUnit(openDelay, 'ms') : addUnit(closeDelay, 'ms')
    }
  })

  const checkOverflow = (dir: string, sub: string) => {
    const gap = props.offset ?? (props.arrowed || props.showArrow ? 8 : 6)
    const { offsetWidth: popperWidth, offsetHeight: popperHeight } = popperRef.value!
    const { top, left, right, bottom } = targetWrapperRef.value!.getBoundingClientRect()

    const spaceAbove = top - gap - 8
    const spaceBelow = window.innerHeight - bottom - gap - 8
    const spaceLeft = left - gap - 8
    const spaceRight = window.innerWidth - right - gap - 8

    // horizontal
    if (['left', 'right'].includes(dir)) {
      if (dir === 'left' && spaceLeft < popperWidth) {
        if (spaceRight > spaceLeft && spaceRight >= popperWidth) {
          dir = 'right'
        } else if (Math.max(spaceBelow, spaceAbove) > Math.max(spaceLeft, spaceRight)) {
          dir = spaceBelow >= spaceAbove ? 'bottom' : 'top'
        } else if (spaceRight > spaceLeft) {
          dir = 'right'
        }
      } else if (dir === 'right' && spaceRight < popperWidth) {
        if (spaceLeft > spaceRight && spaceLeft >= popperWidth) {
          dir = 'left'
        } else if (Math.max(spaceBelow, spaceAbove) > Math.max(spaceLeft, spaceRight)) {
          dir = spaceBelow >= spaceAbove ? 'bottom' : 'top'
        } else if (spaceLeft > spaceRight) {
          dir = 'left'
        }
      }
      placementInner.value = sub ? dir + '-' + sub : dir
      if (['left', 'right'].includes(dir)) {
        updateHorizontal(dir, sub)
      } else {
        updateVertical(dir, sub)
      }
      return
    }

    // vertical
    if (['top', 'bottom'].includes(dir)) {
      if (dir === 'top' && spaceAbove < popperHeight && spaceBelow > spaceAbove) {
        dir = 'bottom'
      } else if (dir === 'bottom' && spaceBelow < popperHeight && spaceAbove > spaceBelow) {
        dir = 'top'
      }
      placementInner.value = sub ? dir + '-' + sub : dir
      updateVertical(dir, sub)
    }
  }

  const updateVertical = (dir: string, sub: string | undefined) => {
    const gap = props.offset ?? (props.arrowed || props.showArrow ? 8 : 6)
    const { offsetWidth: popperWidth, offsetHeight: popperHeight } = popperRef.value!
    const { top, left, width, height } = targetWrapperRef.value!.getBoundingClientRect()

    const targetTop = top + window.scrollY
    const popperOffsetTop = -(popperHeight + gap)
    const popperOffsetBottom = height + gap

    // vertical
    if (dir === 'top') {
      state.top = targetTop + popperOffsetTop
      state.left = left + window.scrollX + (width - popperWidth) * 0.5
    } else if (dir === 'bottom') {
      state.top = targetTop + popperOffsetBottom
      state.left = left + window.scrollX + (width - popperWidth) * 0.5
    }

    // start-end
    if (sub === 'start') {
      state.left = left + window.scrollX
    } else if (sub === 'end') {
      state.left = left + window.scrollX + width - popperWidth
    }

    const minLeft = window.scrollX + 8
    const maxLeft = Math.max(minLeft, window.scrollX + window.innerWidth - popperWidth - 8)
    const minTop = window.scrollY + 8
    const maxTop = Math.max(minTop, window.scrollY + window.innerHeight - popperHeight - 8)
    state.left = Math.min(Math.max(minLeft, state.left), maxLeft)
    state.top = Math.min(Math.max(minTop, state.top), maxTop)
    const triggerCenterX = left + window.scrollX + width / 2
    const arrowX = Math.min(
      Math.max(12, triggerCenterX - state.left),
      Math.max(12, popperWidth - 12)
    )
    state.arrowX = `${arrowX}px`
    state.arrowY = ''
  }

  const updateHorizontal = (dir: string, sub: string | undefined) => {
    const gap = props.offset ?? (props.arrowed || props.showArrow ? 8 : 6)
    const { offsetWidth: popperWidth, offsetHeight: popperHeight } = popperRef.value!
    const { top, left, width, height } = targetWrapperRef.value!.getBoundingClientRect()

    const targetLeft = left + window.scrollX
    const popperOffsetLeft = -(popperWidth + gap)
    const popperOffsetRight = width + gap

    // horizontal
    if (dir === 'left') {
      state.left = targetLeft + popperOffsetLeft
      state.top = top + window.scrollY + Math.abs(popperHeight - height) * 0.5
    } else if (dir === 'right') {
      state.left = targetLeft + popperOffsetRight
      state.top = top + window.scrollY + Math.abs(popperHeight - height) * 0.5
    }

    // start-end
    if (sub === 'start') {
      state.top = top + window.scrollY
    } else if (sub === 'end') {
      state.top = top + window.scrollY + height - popperHeight
    }

    const minLeft = window.scrollX + 8
    const maxLeft = Math.max(minLeft, window.scrollX + window.innerWidth - popperWidth - 8)
    const minTop = window.scrollY + 8
    const maxTop = Math.max(minTop, window.scrollY + window.innerHeight - popperHeight - 8)
    state.left = Math.min(Math.max(minLeft, state.left), maxLeft)
    state.top = Math.min(Math.max(minTop, state.top), maxTop)
    const triggerCenterY = top + window.scrollY + height / 2
    const arrowY = Math.min(
      Math.max(12, triggerCenterY - state.top),
      Math.max(12, popperHeight - 12)
    )
    state.arrowY = `${arrowY}px`
    state.arrowX = ''
  }

  const updateTarget = () => {
    if (!popperRef.value || !targetWrapperRef.value) return
    const [dir, sub] = placementInner.value.split('-')

    if (['top', 'bottom'].includes(dir)) {
      updateVertical(dir, sub)
    } else {
      updateHorizontal(dir, sub)
    }

    checkOverflow(dir, sub)
  }

  const handleDocumentClick = (e: Event) => {
    const targetWrapper = targetWrapperRef.value
    const popper = popperRef.value
    const path = e.composedPath?.() ?? []
    const target = e.target as HTMLElement

    if (
      !targetWrapper ||
      path.includes(targetWrapper) ||
      targetWrapper.contains(target) ||
      !popper ||
      path.includes(popper) ||
      popper.contains(target)
    ) {
      return
    }

    visible.value = false
  }

  const destory = () => {
    visible.value = false
  }

  const reset = () => {
    placementInner.value = props.placement
    state.top = 0
    state.left = 0
  }

  const handleTrigger = () => {
    const { trigger } = props
    visible.value = trigger === 'click' ? !visible.value : true

    nextTick(() => {
      reset()
      updateTarget()
      onChange()
    })
  }

  const handleUnTrigger = () => {
    visible.value = false
    onChange()
    onClose()
  }

  const debouncedUpdateTarget = useDebounceFn(updateTarget, 500)

  const initEvents = () => {
    const { trigger } = props

    useEventListener(window, 'resize', debouncedUpdateTarget)
    useEventListener(window, 'scroll', debouncedUpdateTarget)

    if (trigger !== 'hover') {
      useEventListener(document, 'click', handleDocumentClick)
    }
  }

  const onClose = () => {
    emit('close')
  }

  const onChange = () => {
    emit('update:modelValue', visible.value)
    emit('change', visible.value)
  }

  onBeforeUnmount(() => {
    destory()
  })

  if (typeof window !== 'undefined') {
    initEvents()
  }

  return {
    targetWrapperRef,
    popperRef,
    tooltipClass,
    tooltipStyle,
    visible,
    handleTrigger,
    handleUnTrigger,
    reset,
    onClose,
    onChange
  }
}
