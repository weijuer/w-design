<template>
  <div class="w-cascader" :class="{ 'is-disabled': disabled }">
    <div
      ref="triggerRef"
      class="w-cascader__control"
      :class="{ 'is-open': isOpen }"
      @click="toggleOpen"
    >
      <input
        class="w-cascader__input"
        type="text"
        readonly
        :value="displayLabel"
        :placeholder="placeholder"
        :disabled="disabled"
        :aria-expanded="isOpen"
      />
      <button
        v-if="clearable && modelValue.length && !disabled"
        type="button"
        class="w-cascader__clear"
        aria-label="Clear selection"
        @click.stop="onClear"
      >
        <w-icon name="close-outlined" size="small" />
      </button>
      <w-icon
        class="w-cascader__arrow"
        :class="{ 'is-open': isOpen }"
        name="arrow-down"
        size="small"
      />
    </div>

    <Teleport :to="teleportTarget">
      <div
        v-if="isOpen"
        ref="panelRef"
        class="w-cascader__panel"
        :class="{ 'is-glass': glass }"
        :style="panelStyle"
        role="listbox"
      >
        <ul v-for="(menu, level) in menus" :key="level" class="w-cascader__menu">
          <li
            v-for="opt in menu"
            :key="opt.value"
            class="w-cascader__option"
            :class="{
              'is-active': activePath[level] === opt.value,
              'is-selected': modelValue[level] === opt.value,
              'is-disabled': opt.disabled
            }"
            @click="onOptionClick(opt, level)"
            @mouseenter="
              expandTrigger === 'hover' && opt.children?.length ? onExpand(opt, level) : undefined
            "
          >
            <span class="w-cascader__option-label">{{ opt.label }}</span>
            <w-icon v-if="opt.children?.length" name="chevron-right" size="small" />
          </li>
        </ul>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import WIcon from '../../icon'
import { useFloatingPopup } from '../../_utils/popup'
import { type CascaderOption, cascaderEmits, cascaderProps } from './interface'

defineOptions({
  name: 'WCascader'
})

const props = defineProps(cascaderProps)
const emit = defineEmits(cascaderEmits)

const triggerRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const isOpen = ref(false)
const activePath = ref<Array<string | number>>([...props.modelValue])

const { teleportTarget, panelStyle } = useFloatingPopup(triggerRef, panelRef, isOpen, {
  minWidth: 180
})

watch(
  () => props.modelValue,
  val => {
    activePath.value = [...val]
  }
)

const resolveOptionsByPath = (path: Array<string | number>): CascaderOption[] => {
  const result: CascaderOption[] = []
  let list = props.options
  for (const val of path) {
    const found = list.find(item => item.value === val)
    if (!found) break
    result.push(found)
    list = found.children ?? []
  }
  return result
}

const displayLabel = computed(() => {
  const selected = resolveOptionsByPath(props.modelValue)
  return selected.map(item => item.label).join(props.separator)
})

const menus = computed(() => {
  const cols: CascaderOption[][] = []
  if (props.options.length === 0) return cols
  cols.push(props.options)
  let current = props.options
  for (const val of activePath.value) {
    const found = current.find(item => item.value === val)
    if (!found || !found.children?.length) break
    cols.push(found.children)
    current = found.children
  }
  return cols
})

const toggleOpen = () => {
  if (props.disabled) return
  if (!isOpen.value) {
    activePath.value = [...props.modelValue]
  }
  isOpen.value = !isOpen.value
}

const onExpand = (opt: CascaderOption, level: number) => {
  if (opt.disabled) return
  activePath.value = [...activePath.value.slice(0, level), opt.value]
}

const onOptionClick = (opt: CascaderOption, level: number) => {
  if (opt.disabled) return
  const nextPath = [...activePath.value.slice(0, level), opt.value]
  activePath.value = nextPath
  if (!opt.children || opt.children.length === 0) {
    const selectedOptions = resolveOptionsByPath(nextPath)
    emit('update:modelValue', nextPath)
    emit('change', nextPath, selectedOptions)
    isOpen.value = false
  }
}

const onClear = () => {
  activePath.value = []
  emit('update:modelValue', [])
  emit('change', [], [])
}
</script>

<style lang="scss" src="./cascader.scss" />
