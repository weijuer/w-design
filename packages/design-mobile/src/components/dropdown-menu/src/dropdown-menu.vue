<template>
  <div class="wm-dropdown-menu">
    <div class="wm-dropdown-menu__bar">
      <button
        v-for="item in items"
        :key="item.uid"
        type="button"
        class="wm-dropdown-menu__item"
        :class="{
          'is-active': activeUid === item.uid,
          'is-disabled': item.disabled
        }"
        :style="activeUid === item.uid ? { color: activeColor } : undefined"
        :disabled="item.disabled"
        @click="toggle(item.uid)"
      >
        <span class="wm-dropdown-menu__title">{{ item.activeLabel || item.title }}</span>
        <span class="wm-dropdown-menu__arrow" aria-hidden="true">▾</span>
      </button>
    </div>
    <Transition name="wm-dropdown-fade">
      <div
        v-if="overlay && activeUid !== null"
        class="wm-dropdown-menu__overlay"
        @click="onClickOverlay"
      />
    </Transition>
    <div class="wm-dropdown-menu__panels">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import { MOBILE_DROPDOWN_KEY, type MobileDropdownItemMeta, wmDropdownMenuProps } from './interface'

defineOptions({ name: 'WmDropdownMenu' })
const props = defineProps(wmDropdownMenuProps)

const items = ref<MobileDropdownItemMeta[]>([])
const activeUid = ref<number | null>(null)

const register = (meta: MobileDropdownItemMeta) => {
  const idx = items.value.findIndex(i => i.uid === meta.uid)
  if (idx === -1) items.value.push(meta)
  else items.value[idx] = meta
}

const unregister = (uid: number) => {
  items.value = items.value.filter(i => i.uid !== uid)
  if (activeUid.value === uid) activeUid.value = null
}

const toggle = (uid: number) => {
  const target = items.value.find(i => i.uid === uid)
  if (target?.disabled) return
  activeUid.value = activeUid.value === uid ? null : uid
}

const close = () => {
  activeUid.value = null
}

const onClickOverlay = () => {
  if (props.closeOnClickOverlay) close()
}

provide(MOBILE_DROPDOWN_KEY, {
  activeUid,
  activeColor: computed(() => props.activeColor),
  register,
  unregister,
  toggle,
  close
})
</script>

<style lang="scss" src="./dropdown-menu.scss" />
