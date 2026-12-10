import { type SetupContext, computed, provide, ref, watch } from 'vue'
import {
  type Option,
  SELECT_KEY,
  type SelectEmits,
  type SelectProps,
  isNumbericArray,
  isOptionArray,
  isOptionGroupArray
} from './interface'
import type { Numeric } from '../../_utils'

const asValues = (value: Numeric | Numeric[] | undefined): Numeric[] => {
  if (Array.isArray(value)) return value
  return value === undefined || value === '' ? [] : [value]
}

export const useSelect = (props: SelectProps, emit: SetupContext<SelectEmits>['emit']) => {
  const _ref = ref<HTMLElement>()
  const initialValue = props.modelValue === '' ? props.defaultSelectedKeys : props.modelValue
  const inputValue = ref<Numeric | Numeric[]>(initialValue as Numeric | Numeric[])
  const isExpanded = ref(false)

  const isMultiple = computed(() => props.multiple || props.mode === 'multiple')
  const selectedValues = computed(() => asValues(inputValue.value))

  const selectClass = computed(() => {
    const { className, size, type, loading, disabled } = props

    return [
      className,
      type ? 'w-select__' + type : '',
      size ? 'w-select__' + size : '',
      {
        'is-loading': loading,
        'is-disabled': disabled || loading,
        'is-expanded': isExpanded.value
      }
    ]
  })

  const isDisabled = computed(() => props.disabled || props.loading)

  const optionGroupList = computed(() => {
    const options = props.options ?? []
    return isOptionGroupArray(options) ? options : []
  })

  const optionList = computed<Option[]>(() => {
    const options = props.options ?? []
    if (isOptionArray(options)) return options
    if (isNumbericArray(options)) {
      return options.map(value => ({ label: value, value }))
    }
    return []
  })

  const isOptGroup = computed(() => optionGroupList.value.length > 0)

  const optionLabels = computed(() => {
    const options = props.options ?? []
    const list = isOptionGroupArray(options)
      ? options.flatMap(group => group.options)
      : isOptionArray(options)
        ? options
        : isNumbericArray(options)
          ? options.map(value => ({ label: value, value }))
          : []
    return new Map(list.map(option => [option.value, option.label]))
  })

  const selectedText = computed(() => {
    const values = selectedValues.value
    if (!values.length) return props.placeholder ?? ''
    const labels = values.map(value => optionLabels.value.get(value) ?? value)
    return isMultiple.value ? labels.join(', ') : labels[0]
  })

  const isSelected = (value: Numeric) => selectedValues.value.includes(value)

  const updateValue = (value: Numeric) => {
    let nextValue: Numeric | Numeric[]
    if (isMultiple.value) {
      const selected = selectedValues.value
      nextValue = selected.includes(value)
        ? selected.filter(item => item !== value)
        : [...selected, value]
    } else {
      nextValue = selectedValues.value[0] === value ? '' : value
    }

    inputValue.value = nextValue
    emit('update:modelValue', nextValue)
    emit('change', nextValue)

    if (!isMultiple.value) isExpanded.value = false
  }

  const onToggle = () => {
    if (!isDisabled.value) isExpanded.value = !isExpanded.value
  }

  watch(
    () => props.modelValue,
    value => {
      inputValue.value = (value === '' && isMultiple.value ? [] : value) as Numeric | Numeric[]
    }
  )

  provide(SELECT_KEY, { props, updateValue, isSelected })

  return {
    _ref,
    selectClass,
    optionGroupList,
    optionList,
    selectedText,
    isOptGroup,
    isMultiple,
    isDisabled,
    isExpanded,
    updateValue,
    isSelected,
    onToggle
  }
}
