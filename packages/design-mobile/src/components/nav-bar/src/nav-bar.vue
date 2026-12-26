<template>
  <div class="wm-nav-bar-wrap">
    <header
      class="wm-nav-bar"
      :class="{
        'is-fixed': fixed,
        'has-border': border,
        'is-safe-top': safeAreaInsetTop,
        'is-glass': glass
      }"
      :style="fixed ? { zIndex } : undefined"
    >
      <div class="wm-nav-bar__left" @click="emit('clickLeft', $event)">
        <slot name="left">
          <wm-icon v-if="leftArrow" name="chevron-left" class="wm-nav-bar__arrow" />
          <span v-if="leftText" class="wm-nav-bar__text">{{ leftText }}</span>
        </slot>
      </div>
      <div class="wm-nav-bar__title">
        <slot name="title">{{ title }}</slot>
      </div>
      <div class="wm-nav-bar__right" @click="emit('clickRight', $event)">
        <slot name="right">
          <span v-if="rightText" class="wm-nav-bar__text">{{ rightText }}</span>
        </slot>
      </div>
    </header>
    <div v-if="fixed && placeholder" class="wm-nav-bar__placeholder" />
  </div>
</template>

<script setup lang="ts">
import WmIcon from '../../icon'
import { wmNavBarEmits, wmNavBarProps } from './interface'

defineOptions({ name: 'WmNavBar' })
defineProps(wmNavBarProps)
const emit = defineEmits(wmNavBarEmits)
</script>

<style lang="scss" src="./nav-bar.scss" />
