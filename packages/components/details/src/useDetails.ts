import { type SetupContext, ref, watch } from 'vue'
import type { DetailsEmits, DetailsProps } from './interface'

export const useDetails = (props: DetailsProps, emit: SetupContext<DetailsEmits>['emit']) => {
  const _ref = ref<HTMLElement>()
  const expanded = ref(Boolean(props.open))

  watch(
    () => props.open,
    val => {
      expanded.value = Boolean(val)
    }
  )

  const onToggle = (event: Event) => {
    const nextOpen = (event.target as HTMLDetailsElement).open
    expanded.value = nextOpen
    emit('toggle', nextOpen)
  }

  const onClick = (event: MouseEvent) => {
    emit('click', event)
  }

  return { _ref, expanded, onClick, onToggle }
}
