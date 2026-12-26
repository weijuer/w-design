<template>
  <div class="wm-tabbar-wrap">
    <nav
      class="wm-tabbar"
      :class="{
        'is-fixed': fixed,
        'has-border': border,
        'is-safe-bottom': safeAreaInsetBottom,
        'is-glass': glass
      }"
      :style="fixed ? { zIndex } : undefined"
      role="tablist"
    >
      <slot></slot>
    </nav>
    <div v-if="fixed && placeholder" class="wm-tabbar__placeholder" />
  </div>
</template>

<script setup lang="ts">
import { computed, provide, toRef } from 'vue'
import { TABBAR_KEY, type TabbarValue, wmTabbarEmits, wmTabbarProps } from './interface'

defineOptions({ name: 'WmTabbar' })
const props = defineProps(wmTabbarProps)
const emit = defineEmits(wmTabbarEmits)

const selectItem = (name: TabbarValue) => {
  emit('update:modelValue', name)
  emit('change', name)
}

provide(TABBAR_KEY, {
  active: computed(() => props.modelValue),
  activeColor: toRef(props, 'activeColor'),
  inactiveColor: toRef(props, 'inactiveColor'),
  selectItem
})
</script>

<style lang="scss" src="./tabbar.scss" />
