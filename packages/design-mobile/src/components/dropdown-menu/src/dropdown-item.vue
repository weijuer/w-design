<template>
  <Transition name="wm-dropdown-slide">
    <div v-if="isOpen" class="wm-dropdown-item">
      <slot>
        <button
          v-for="opt in options"
          :key="opt.value"
          type="button"
          class="wm-dropdown-item__option"
          :class="{ 'is-active': opt.value === modelValue }"
          :style="opt.value === modelValue ? { color: activeColor } : undefined"
          @click="onSelect(opt)"
        >
          <span>{{ opt.text }}</span>
          <span v-if="opt.value === modelValue" class="wm-dropdown-item__check">✓</span>
        </button>
      </slot>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, inject, onBeforeUnmount, onMounted, watch } from 'vue'
import {
  MOBILE_DROPDOWN_KEY,
  type MobileDropdownOption,
  wmDropdownItemEmits,
  wmDropdownItemProps
} from './interface'

defineOptions({ name: 'WmDropdownItem' })
const props = defineProps(wmDropdownItemProps)
const emit = defineEmits(wmDropdownItemEmits)
const ctx = inject(MOBILE_DROPDOWN_KEY, null)
const uid = getCurrentInstance()?.uid ?? 0

const isOpen = computed(() => ctx?.activeUid.value === uid)
const activeColor = computed(() => ctx?.activeColor.value ?? 'var(--color-primary, #4827ec)')
const activeLabel = computed(() => {
  const found = props.options.find(o => o.value === props.modelValue)
  return found ? found.text : props.title
})

const sync = () => {
  ctx?.register({
    uid,
    title: props.title,
    disabled: props.disabled,
    activeLabel: activeLabel.value
  })
}

const onSelect = (opt: MobileDropdownOption) => {
  emit('update:modelValue', opt.value)
  emit('change', opt.value)
  ctx?.close()
}

onMounted(sync)
watch(() => [props.title, props.disabled, props.modelValue, props.options], sync, { deep: true })
onBeforeUnmount(() => ctx?.unregister(uid))
</script>
