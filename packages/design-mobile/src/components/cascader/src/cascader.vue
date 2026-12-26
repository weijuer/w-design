<template>
  <div class="wm-cascader">
    <div class="wm-cascader__header">
      <h2 class="wm-cascader__title">{{ title }}</h2>
      <button
        v-if="closeable"
        type="button"
        class="wm-cascader__close"
        aria-label="关闭"
        @click="emit('close')"
      >
        <wm-icon name="close-outlined" />
      </button>
    </div>
    <div class="wm-cascader__tabs" role="tablist">
      <button
        v-for="(tab, idx) in tabs"
        :key="idx"
        type="button"
        class="wm-cascader__tab"
        :class="{ 'is-active': activeTab === idx }"
        @click="activeTab = idx"
      >
        {{ tab.selected ? tab.selected.text : placeholder }}
      </button>
    </div>
    <ul class="wm-cascader__options" role="listbox">
      <li
        v-for="opt in currentOptions"
        :key="opt.value"
        class="wm-cascader__option"
        :class="{
          'is-selected': tabs[activeTab]?.selected?.value === opt.value,
          'is-disabled': opt.disabled
        }"
        @click="onSelect(opt)"
      >
        <span>{{ opt.text }}</span>
        <wm-icon v-if="tabs[activeTab]?.selected?.value === opt.value" name="check-outlined" />
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import WmIcon from '../../icon'
import { type MobileCascaderOption, wmCascaderEmits, wmCascaderProps } from './interface'

defineOptions({ name: 'WmCascader' })
const props = defineProps(wmCascaderProps)
const emit = defineEmits(wmCascaderEmits)

interface TabLevel {
  options: MobileCascaderOption[]
  selected: MobileCascaderOption | null
}

const tabs = ref<TabLevel[]>([])
const activeTab = ref(0)

watch(
  () => props.options,
  opts => {
    tabs.value = [{ options: opts, selected: null }]
    activeTab.value = 0
  },
  { immediate: true }
)

const currentOptions = computed(() => tabs.value[activeTab.value]?.options ?? [])

const onSelect = (opt: MobileCascaderOption) => {
  if (opt.disabled) return
  const nextTabs = tabs.value.slice(0, activeTab.value + 1)
  nextTabs[activeTab.value] = { ...nextTabs[activeTab.value], selected: opt }
  if (opt.children?.length) {
    nextTabs.push({ options: opt.children, selected: null })
    tabs.value = nextTabs
    activeTab.value += 1
  } else {
    tabs.value = nextTabs
  }
  const selectedOptions = nextTabs.map(t => t.selected).filter(Boolean) as MobileCascaderOption[]
  emit('update:modelValue', opt.value)
  emit('change', { value: opt.value, selectedOptions })
  if (!opt.children?.length) {
    emit('finish', { value: opt.value, selectedOptions })
  }
}
</script>

<style lang="scss" src="./cascader.scss" />
