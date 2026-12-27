<template>
  <section class="w-prompt-suggestions">
    <h3 v-if="title" class="w-prompt-suggestions__title">{{ title }}</h3>
    <div class="w-prompt-suggestions__grid" :style="{ '--w-prompt-cols': String(columns) }">
      <button
        v-for="item in items"
        :key="item.key"
        type="button"
        class="w-prompt-suggestions__card"
        :class="{ 'is-glass': glass }"
        @click="emit('select', item)"
      >
        <div class="w-prompt-suggestions__card-head">
          <span class="w-prompt-suggestions__card-title">{{ item.title }}</span>
          <span v-if="item.tag" class="w-prompt-suggestions__tag">{{ item.tag }}</span>
        </div>
        <p v-if="item.description" class="w-prompt-suggestions__desc">
          {{ item.description }}
        </p>
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { promptSuggestionsEmits, promptSuggestionsProps } from './interface'

defineOptions({ name: 'WPromptSuggestions' })
defineProps(promptSuggestionsProps)
const emit = defineEmits(promptSuggestionsEmits)
</script>

<style lang="scss" src="./prompt-suggestions.scss" />
