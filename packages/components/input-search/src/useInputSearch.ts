import { type SetupContext, ref } from 'vue'
import type { InputSearchEmits, InputSearchProps } from './interface'

export const useInputSearch = (
  _props: InputSearchProps,
  emit: SetupContext<InputSearchEmits>['emit']
) => {
  const _ref = ref<any>()

  const onSearch = (event: Event) => {
    _ref.value?.focus()
    emit('search', _ref.value?.inputValue, event)
  }

  return { _ref, onSearch }
}
