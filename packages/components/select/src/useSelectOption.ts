import { type SetupContext, computed, inject } from 'vue'
import { SELECT_KEY, type SelectOptionEmits, type SelectOptionProps } from './interface'
import type { Numeric } from '../../_utils'

export const useSelectOption = (
  props: SelectOptionProps,
  emit: SetupContext<SelectOptionEmits>['emit']
) => {
  const selectContext: any = inject(SELECT_KEY, null)

  const selectOptionClass = computed(() => {
    return [
      {
        'is-selected': isSelected.value,
        'is-disabled': isDisabled.value
      }
    ]
  })

  const isSelected = computed(() => {
    const { value, selected } = props

    if (selectContext) {
      return selectContext.isSelected(value)
    } else {
      return selected
    }
  })

  const isDisabled = computed(() => {
    const { disabled } = props

    if (selectContext) {
      return selectContext.props.disabled || selectContext.props.loading || disabled
    } else {
      return disabled
    }
  })

  const onSelect = (value: Numeric) => {
    const { disabled } = props
    if (disabled) {
      return
    }

    if (selectContext) {
      selectContext.updateValue(value)
    } else {
      emit('select', value)
    }
  }

  return {
    selectOptionClass,
    isSelected,
    isDisabled,
    onSelect
  }
}
