<template>
  <article class="w-chat-message" :class="[`w-chat-message--${role}`, { 'is-glass': glass }]">
    <w-avatar
      v-if="role !== 'system'"
      class="w-chat-message__avatar"
      :src="avatar || undefined"
      :name="name || (role === 'user' ? 'U' : 'AI')"
    />

    <div class="w-chat-message__main">
      <header v-if="name || model || time" class="w-chat-message__head">
        <span v-if="name" class="w-chat-message__name">{{ name }}</span>
        <span v-if="model" class="w-chat-message__model">{{ model }}</span>
        <time v-if="time" class="w-chat-message__time">{{ time }}</time>
      </header>

      <div v-if="reasoning" class="w-chat-message__reasoning">
        <button
          type="button"
          class="w-chat-message__reasoning-toggle"
          :aria-expanded="reasoningOpen"
          @click="reasoningOpen = !reasoningOpen"
        >
          <span>{{ reasoningTitle }}</span>
          <w-icon :name="reasoningOpen ? 'chevron-up' : 'chevron-down'" />
        </button>
        <div v-if="reasoningOpen" class="w-chat-message__reasoning-body">
          {{ reasoning }}
        </div>
      </div>

      <div class="w-chat-message__body">
        <div v-if="loading" class="w-chat-message__streaming" aria-label="AI 正在生成回复">
          <span class="w-chat-message__dot" />
          <span class="w-chat-message__dot" />
          <span class="w-chat-message__dot" />
          <span class="w-chat-message__streaming-text">正在生成内容...</span>
        </div>
        <slot v-else>
          <div class="w-chat-message__text">{{ content }}</div>
        </slot>
      </div>

      <div v-if="sources.length" class="w-chat-message__sources">
        <span class="w-chat-message__sources-label">参考来源：</span>
        <a
          v-for="(src, idx) in sources"
          :key="src.title + idx"
          class="w-chat-message__source-chip"
          :href="src.url || undefined"
          :target="src.url ? '_blank' : undefined"
          rel="noopener noreferrer"
        >
          <span>[{{ idx + 1 }}]</span>
          <span>{{ src.title }}</span>
        </a>
      </div>

      <footer
        v-if="showActions && role === 'assistant' && !loading"
        class="w-chat-message__actions"
      >
        <slot name="actions">
          <button type="button" class="w-chat-message__action-btn" @click="onCopy">
            {{ copied ? '已复制' : '复制' }}
          </button>
          <button type="button" class="w-chat-message__action-btn" @click="emit('regenerate')">
            重新生成
          </button>
          <button
            type="button"
            class="w-chat-message__action-btn"
            :class="{ 'is-active': vote === 'like' }"
            @click="onVote('like')"
          >
            赞
          </button>
          <button
            type="button"
            class="w-chat-message__action-btn"
            :class="{ 'is-active': vote === 'dislike' }"
            @click="onVote('dislike')"
          >
            踩
          </button>
        </slot>
      </footer>
    </div>
  </article>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import WAvatar from '../../avatar'
import WIcon from '../../icon'
import { chatMessageEmits, chatMessageProps } from './interface'

defineOptions({ name: 'WChatMessage' })
const props = defineProps(chatMessageProps)
const emit = defineEmits(chatMessageEmits)

const reasoningOpen = ref(props.defaultReasoningOpen)
const copied = ref(false)
const vote = ref<'like' | 'dislike' | null>(null)

const onCopy = () => {
  if (typeof navigator !== 'undefined' && navigator.clipboard && props.content) {
    void navigator.clipboard.writeText(props.content)
  }
  copied.value = true
  emit('copy', props.content)
  setTimeout(() => {
    copied.value = false
  }, 1500)
}

const onVote = (type: 'like' | 'dislike') => {
  vote.value = type
  emit('feedback', type)
}
</script>

<style lang="scss" src="./chat-message.scss" />
