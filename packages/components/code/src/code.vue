<template>
  <code class="w-code" :class="[`w-code--${color}`, `w-code--${size}`, `w-code--radius-${radius}`]">
    <slot></slot>
  </code>
</template>

<script setup lang="ts">
import { codeProps } from './interface'

defineOptions({ name: 'WCode' })
defineProps(codeProps)
</script>

<style lang="scss" src="./code.scss" />
