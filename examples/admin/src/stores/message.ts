import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { messages as mockMessages, messageCats } from '@/mock/data'

export const useMessageStore = defineStore('message', () => {
  const list = ref([...mockMessages])
  const categories = ref(messageCats)

  const unreadCount = computed(() => list.value.filter(m => !m.read).length)

  function markAllRead() {
    list.value.forEach(m => (m.read = true))
    categories.value.forEach(c => (c.unread = 0))
  }

  function markRead(id: number) {
    const msg = list.value.find(m => m.id === id)
    if (msg) {
      msg.read = true
      const cat = categories.value.find(c => c.key === msg.type)
      if (cat && cat.unread > 0) cat.unread--
      const all = categories.value.find(c => c.key === 'all')
      if (all && all.unread > 0) all.unread--
    }
  }

  function remove(id: number) {
    list.value = list.value.filter(m => m.id !== id)
  }

  return {
    list,
    categories,
    unreadCount,
    markAllRead,
    markRead,
    remove
  }
})
