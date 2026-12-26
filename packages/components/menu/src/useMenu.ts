import { type SetupContext, computed, provide, ref, useAttrs } from 'vue'
import { MENU_KEY, type MenuEmits, type MenuProps } from './interface'
import type { Numeric } from '../../_utils'

export const useMenu = (props: MenuProps, emit: SetupContext<MenuEmits>['emit']) => {
  const _ref = ref<HTMLUListElement>()
  const innerSelectedKeys = ref<Numeric | Numeric[]>(props.multiple ? [] : '')
  const innerExpandedKeys = ref<Numeric | Numeric[]>(props.accordion ? '' : [])

  const menuClass = computed(() => {
    const { mode, theme, disabled, glass } = props

    return [
      'w-menu__list',
      mode ? 'w-menu__list--' + mode : '',
      theme ? 'w-menu__list--' + theme : '',
      {
        'is-disabled': disabled,
        'is-glass': glass
      }
    ]
  })

  const menuStyle = computed(() => {
    const { style } = useAttrs()

    return {
      ...(style as Record<string, any>)
    }
  })

  const currentSelected = computed(() =>
    props.modelValue !== undefined
      ? props.modelValue
      : props.selectedKeys !== undefined
        ? props.selectedKeys
        : innerSelectedKeys.value
  )

  const currentExpanded = computed(() =>
    props.expandedKeys !== undefined ? props.expandedKeys : innerExpandedKeys.value
  )

  const isSelected = (value: Numeric) => {
    const selected = currentSelected.value
    if (props.multiple) {
      return Array.isArray(selected) && selected.includes(value)
    }
    return selected === value
  }

  const isExpanded = (value: Numeric) => {
    const { accordion } = props
    const expanded = currentExpanded.value

    return accordion ? expanded === value : Array.isArray(expanded) && expanded.includes(value)
  }

  const updateSelectedKeys = (value: Numeric | Numeric[]) => {
    innerSelectedKeys.value = value
    emit('update:modelValue', value)
    emit('update:selectedKeys', value)
    emit('select', value)
  }

  const updateExpandedKeys = (value: Numeric | Numeric[]) => {
    innerExpandedKeys.value = value
    emit('update:expandedKeys', value)
  }

  const select = (value: Numeric | Numeric[]) => {
    const { multiple } = props
    const selected = currentSelected.value
    if (multiple) {
      const list = Array.isArray(selected) ? selected : []
      updateSelectedKeys(list.concat(value))
    } else {
      updateSelectedKeys(value)
    }
  }

  const toggle = (value: Numeric, expanded: boolean) => {
    const { accordion } = props
    const current = currentExpanded.value

    if (accordion) {
      updateExpandedKeys(value === current ? '' : value)
    } else {
      const list = Array.isArray(current) ? current : []
      if (expanded) {
        updateExpandedKeys(list.filter(activeName => activeName !== value))
      } else {
        updateExpandedKeys(list.concat(value))
      }
    }
  }

  provide(MENU_KEY, { props, isSelected, isExpanded, select, toggle })

  return {
    _ref,
    menuClass,
    menuStyle
  }
}
