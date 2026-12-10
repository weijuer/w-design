import { defineStore } from 'pinia'
import { ref } from 'vue'
import { teamMembers } from '@/mock/users'

export const useUserStore = defineStore('user', () => {
  const currentUser = ref({
    name: '张小满',
    avatar: '',
    role: '超级管理员',
    email: 'zhangxm@wdesign.com'
  })

  const teamMembersList = ref(teamMembers)

  return {
    currentUser,
    teamMembersList
  }
})
