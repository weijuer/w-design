<template>
  <div v-show="isActive" class="wm-tab__pane" role="tabpanel">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, inject, onBeforeUnmount, onMounted, watch } from 'vue'
import { MOBILE_TABS_KEY, wmTabProps } from './interface'

defineOptions({ name: 'WmTab' })
const props = defineProps(wmTabProps)
const ctx = inject(MOBILE_TABS_KEY, null)
const uid = getCurrentInstance()?.uid ?? 0

const tabKey = computed(() => (props.name !== undefined ? props.name : uid))
const isActive = computed(() => ctx?.active.value === tabKey.value)

const sync = () => {
  ctx?.register({
    name: tabKey.value,
    title: props.title,
    disabled: props.disabled
  })
}

onMounted(sync)
watch(() => [props.title, props.disabled, tabKey.value], sync)
onBeforeUnmount(() => ctx?.unregister(tabKey.value))
</script>
