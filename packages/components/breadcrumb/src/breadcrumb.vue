<template>
  <nav class="w-breadcrumb" aria-label="Breadcrumb">
    <ol ref="_ref" class="w-breadcrumb__list">
      <slot></slot>
    </ol>
  </nav>
</template>

<script lang="ts">
export default {
  name: 'WBreadcrumb'
}
</script>

<script lang="ts" setup>
import { provide, ref } from 'vue'
import { breadcrumbProps } from './interface'

const props = defineProps(breadcrumbProps)
const _ref = ref<HTMLUListElement>()

provide('breadcrumb', props)

defineExpose({
  ref: _ref
})
</script>

<style src="./breadcrumb.scss" lang="scss" />
