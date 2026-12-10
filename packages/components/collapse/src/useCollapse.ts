import { type SetupContext, computed, provide, ref } from 'vue'
import { COLLAPSE_KEY, type CollapseEmits, type CollapseProps, type Numeric } from './interface'

export const useCollapse = (props: CollapseProps, emit: SetupContext<CollapseEmits>['emit']) => {
  const _ref = ref<HTMLDivElement>()
  const innerActiveKey = ref<Numeric | Numeric[]>(props.accordion ? -1 : [])

  const currentActiveKey = computed(() =>
    props.activeKey !== undefined ? props.activeKey : innerActiveKey.value
  )

  const handleChange = (name: Numeric | Numeric[]) => {
    innerActiveKey.value = name
    emit('change', name)
    emit('update:activeKey', name)
  }

  const toggle = (name: Numeric, expanded: boolean) => {
    const { accordion } = props
    const active = currentActiveKey.value

    if (accordion) {
      handleChange(name === active ? '' : name)
    } else {
      const list = Array.isArray(active) ? active : []
      if (expanded) {
        handleChange(list.includes(name) ? list : list.concat(name))
      } else {
        handleChange(list.filter(activeName => activeName !== name))
      }
    }
  }

  const isExpanded = (name: Numeric) => {
    const { accordion } = props
    const active = currentActiveKey.value

    return accordion ? active === name : Array.isArray(active) && active.includes(name)
  }

  provide(COLLAPSE_KEY, { toggle, isExpanded })

  return { _ref, toggle, isExpanded }
}
