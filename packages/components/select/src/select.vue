<template>
  <div
    ref="_ref"
    class="w-select"
    :class="[
      selectClass,
      `w-select--radius-${radius}`,
      { 'is-invalid': invalid || Boolean(errorMessage) }
    ]"
  >
    <label v-if="label" class="w-select__label">
      <span>{{ label }}</span>
      <span v-if="required" class="w-select__required" aria-hidden="true">*</span>
    </label>
    <w-button
      class="w-select__trigger"
      :glass="glass"
      :disabled="isDisabled"
      role="combobox"
      :aria-label="label || placeholder || 'Select option'"
      :aria-invalid="invalid || Boolean(errorMessage) || undefined"
      aria-haspopup="listbox"
      :aria-expanded="isExpanded"
      @click="onToggle"
    >
      <span class="w-select__value" :class="{ 'is-placeholder': !selectedText }">
        {{ selectedText }}
      </span>
      <template #end>
        <w-icon class="w-select__loading" v-if="loading" name="loading" />
        <w-icon v-else :class="{ 'is-expanded': isExpanded }" name="arrow-down" />
      </template>
    </w-button>
    <Teleport :to="teleportTarget">
      <Transition name="w-select-pop">
        <div
          v-if="isExpanded"
          ref="dropdownRef"
          class="w-select__dropdown"
          :class="{ 'is-glass': glass }"
          :style="dropdownStyle"
          role="listbox"
          :aria-expanded="isExpanded"
          :aria-multiselectable="isMultiple"
        >
          <div v-if="filterable" class="w-select__search-wrap" @click.stop>
            <input
              v-model="searchQuery"
              type="text"
              class="w-select__search"
              :placeholder="searchPlaceholder"
            />
          </div>
          <slot>
            <template v-if="isOptGroup">
              <w-select-option-group
                v-for="group of filteredOptionGroupList"
                :key="group.label"
                :label="group.label"
              >
                <w-select-option
                  v-for="option in group.options"
                  :name="name"
                  :key="option.value"
                  :value="option.value"
                  :label="String(option.label)"
                  :selected="isSelected(option.value)"
                  :disabled="option.disabled"
                  @select="updateValue(option.value)"
                >
                  {{ option.label }}
                </w-select-option>
              </w-select-option-group>
            </template>
            <template v-else>
              <transition-group name="dropdown" tag="ul" class="w-select__list">
                <w-select-option
                  v-for="option in filteredOptionList"
                  :name="name"
                  :key="option.value"
                  :value="option.value"
                  :label="String(option.label)"
                  :selected="isSelected(option.value)"
                  :disabled="option.disabled"
                  @select="updateValue(option.value)"
                >
                  {{ option.label }}
                </w-select-option>
              </transition-group>
              <div v-if="filterable && !filteredOptionList.length" class="w-select__empty">
                无匹配项
              </div>
            </template>
          </slot>
        </div>
      </Transition>
    </Teleport>
    <div v-if="errorMessage" class="w-select__error" role="alert">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'WSelect'
}
</script>

<script lang="ts" setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import WButton from '../../button'
import WIcon from '../../icon'
import WSelectOptionGroup from './select-option-group.vue'
import WSelectOption from './select-option.vue'
import { selectEmits, selectProps } from './interface'
import { useSelect } from './useSelect'

const props = defineProps(selectProps)
const emit = defineEmits(selectEmits)

const {
  _ref,
  selectClass,
  isOptGroup,
  isMultiple,
  isExpanded,
  isDisabled,
  selectedText,
  optionList,
  optionGroupList,
  onToggle,
  isSelected,
  updateValue
} = useSelect(props, emit)

const dropdownRef = ref<HTMLElement | null>(null)
const dropdownPos = ref({ top: 0, left: 0, width: 160, maxHeight: 288 })
const searchQuery = ref('')

const filteredOptionList = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!props.filterable || !q) return optionList.value
  return optionList.value.filter(
    opt =>
      String(opt.label).toLowerCase().includes(q) || String(opt.value).toLowerCase().includes(q)
  )
})

const filteredOptionGroupList = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!props.filterable || !q) return optionGroupList.value
  return optionGroupList.value
    .map(g => ({
      ...g,
      options: g.options.filter(
        opt =>
          String(opt.label).toLowerCase().includes(q) || String(opt.value).toLowerCase().includes(q)
      )
    }))
    .filter(g => g.options.length > 0)
})

watch(isExpanded, val => {
  if (!val) searchQuery.value = ''
})

const teleportTarget = computed<string | ShadowRoot>(() => {
  if (typeof document === 'undefined') return 'body'
  const root = _ref.value?.getRootNode?.()
  if (root && typeof ShadowRoot !== 'undefined' && root instanceof ShadowRoot) {
    return root
  }
  return 'body'
})

const dropdownStyle = computed(() => ({
  top: `${dropdownPos.value.top}px`,
  left: `${dropdownPos.value.left}px`,
  minWidth: `${dropdownPos.value.width}px`,
  maxHeight: `${dropdownPos.value.maxHeight}px`
}))

const updatePosition = () => {
  if (!_ref.value || typeof window === 'undefined') return
  const rect = _ref.value.getBoundingClientRect()
  const vw = window.innerWidth
  const vh = window.innerHeight
  const margin = 8
  const gap = 4

  const measuredRect = dropdownRef.value?.getBoundingClientRect()
  const dropdownWidth = Math.min(Math.max(rect.width, 120), vw - margin * 2)
  const actualWidth = Math.min(measuredRect?.width || dropdownWidth, vw - margin * 2)
  const availBelow = Math.max(80, vh - rect.bottom - margin)
  const availAbove = Math.max(80, rect.top - margin)
  const rawHeight = measuredRect?.height ?? 260
  const openUp = availBelow < Math.min(rawHeight, 180) && availAbove > availBelow
  const maxHeight = Math.max(110, Math.min(288, openUp ? availAbove : availBelow))
  const effectiveHeight = Math.min(rawHeight, maxHeight)

  const top = openUp
    ? Math.max(margin, rect.top - effectiveHeight - gap)
    : Math.min(rect.bottom + gap, Math.max(margin, vh - effectiveHeight - margin))
  const left = Math.max(margin, Math.min(rect.left, vw - actualWidth - margin))

  dropdownPos.value = {
    top,
    left,
    width: dropdownWidth,
    maxHeight
  }
}

const onDocClick = (e: MouseEvent) => {
  if (!isExpanded.value) return
  const path = e.composedPath?.() ?? []
  const insideTrigger =
    _ref.value && (path.includes(_ref.value) || _ref.value.contains(e.target as Node))
  const insideDropdown =
    dropdownRef.value &&
    (path.includes(dropdownRef.value) || dropdownRef.value.contains(e.target as Node))
  if (!insideTrigger && !insideDropdown) {
    isExpanded.value = false
  }
}

const onKeydown = (e: KeyboardEvent) => {
  if (isExpanded.value && e.key === 'Escape') {
    e.preventDefault()
    isExpanded.value = false
    _ref.value?.querySelector('button')?.focus()
  }
}

watch(isExpanded, async val => {
  if (val) {
    await nextTick()
    updatePosition()
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', updatePosition, true)
      window.addEventListener('resize', updatePosition)
      document.addEventListener('click', onDocClick, true)
      document.addEventListener('keydown', onKeydown)
    }
  } else if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', updatePosition, true)
    window.removeEventListener('resize', updatePosition)
    document.removeEventListener('click', onDocClick, true)
    document.removeEventListener('keydown', onKeydown)
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', updatePosition, true)
    window.removeEventListener('resize', updatePosition)
    document.removeEventListener('click', onDocClick, true)
    document.removeEventListener('keydown', onKeydown)
  }
})
</script>

<style src="./select.scss" lang="scss" />
