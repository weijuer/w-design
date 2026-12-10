import { type SetupContext, computed, inject, useId } from 'vue'
import { MENU_KEY, type MenuItemEmits, type MenuItemProps, type MenuProvide } from './interface'
import type { Numeric } from '../../_utils'

export const useMenuItem = (props: MenuItemProps, emit: SetupContext<MenuItemEmits>['emit']) => {
  const menuContext: any = inject(MENU_KEY, null)
  const uid = useId()
  const itemKey = computed<Numeric>(
    () => props.value || props.name || props.title || props.label || uid
  )

  const menuItemClass = computed(() => {
    return [
      'w-menu__item',
      {
        'is-selected': menuContext?.isSelected(itemKey.value) ?? false,
        'is-expanded': expanded.value,
        'is-disabled': isDisabled.value
      }
    ]
  })

  const isDisabled = computed(() => {
    const { disabled } = props

    if (menuContext) {
      return menuContext.props.disabled || disabled
    } else {
      return disabled
    }
  })

  const expanded = computed(
    () => (menuContext as unknown as MenuProvide | null)?.isExpanded(itemKey.value) ?? false
  )

  const onSelect = (value?: Numeric) => {
    const { disabled } = props
    if (disabled) {
      return
    }

    const key = value !== undefined && value !== '' ? value : itemKey.value
    emit('click', key)
    if (menuContext) {
      menuContext.select(key)
    }
  }

  const onToggle = () => {
    menuContext?.toggle(itemKey.value, expanded.value)
  }

  return {
    menuItemClass,
    isDisabled,
    expanded,
    onSelect,
    onToggle
  }
}
