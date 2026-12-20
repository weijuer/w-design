import { computed, ref } from 'vue'
import { useId } from '../../_utils'
import type { CollapseItemProps } from './interface'
import { COLLAPSE_KEY, type CollapseProvide } from '../../collapse/src/interface'
import { useParent } from '@w-design/hooks'

export const useCollapseItem = (props: CollapseItemProps) => {
  const _ref = ref<HTMLDivElement>()
  const uid = useId()

  const { parent, index } = useParent(COLLAPSE_KEY)

  const name = computed(() =>
    props.name !== '' && props.name !== undefined
      ? props.name
      : index.value >= 0
        ? index.value
        : uid
  )
  const expanded = computed(() => (parent as unknown as CollapseProvide).isExpanded(name.value))

  const itemClass = computed(() => [
    'w-collapse__item',
    { 'w-collapse__item--expanded': expanded.value }
  ])

  const toggle = (newValue = !expanded.value) => {
    ;(parent as unknown as CollapseProvide).toggle(name.value, newValue)
  }

  const toggleTitle = () => {
    const { disabled, readonly } = props
    if (!disabled && !readonly) {
      toggle()
    }
  }

  return { _ref, itemClass, expanded, toggleTitle }
}
