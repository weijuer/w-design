import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export type WorkflowStage = 'idea' | 'drafting' | 'review' | 'scheduled' | 'published'

export interface WorkflowTask {
  id: string
  title: string
  platform: string
  owner: string
  due: string
  stage: WorkflowStage
  brief: string
}

const stageOrder: WorkflowStage[] = ['idea', 'drafting', 'review', 'scheduled', 'published']

export const useWorkflowStore = defineStore('workflow', () => {
  const tasks = ref<WorkflowTask[]>([
    {
      id: 'task-1',
      title: '年末效率工具清单：创作者必备的 8 个 AI 工作流',
      platform: '小红书 · 公众号',
      owner: 'Luna',
      due: '今天 16:00',
      stage: 'drafting',
      brief: '围绕真实使用场景，整理工具对比、工作流截图和可复制模板。'
    },
    {
      id: 'task-2',
      title: '短视频开场 3 秒怎么留住观众？',
      platform: '抖音 · 视频号',
      owner: '阿杰',
      due: '今天 18:30',
      stage: 'review',
      brief: '用三个同主题开场做 A/B 对照，配口播脚本和镜头提示。'
    },
    {
      id: 'task-3',
      title: '一人团队如何做每周内容复盘',
      platform: '公众号',
      owner: 'Luna',
      due: '明天 10:00',
      stage: 'idea',
      brief: '从选题命中率、完读率和涨粉三个维度拆解复盘方法。'
    },
    {
      id: 'task-4',
      title: '本周热点：AI 搜索改变内容分发',
      platform: '小红书 · 抖音',
      owner: '小满',
      due: '明天 12:00',
      stage: 'scheduled',
      brief: '结合热点趋势，输出图文和短视频两个版本。'
    },
    {
      id: 'task-5',
      title: '品牌合作案例：从 brief 到多平台交付',
      platform: '小红书',
      owner: '阿杰',
      due: '昨天 20:00',
      stage: 'published',
      brief: '复盘商务内容从接单、创作到数据回收的完整链路。'
    }
  ])

  const stageCounts = computed(() =>
    stageOrder.reduce<Record<WorkflowStage, number>>(
      (counts, stage) => {
        counts[stage] = tasks.value.filter(task => task.stage === stage).length
        return counts
      },
      { idea: 0, drafting: 0, review: 0, scheduled: 0, published: 0 }
    )
  )

  function addTask(task: Omit<WorkflowTask, 'id'>) {
    tasks.value.unshift({ ...task, id: `task-${Date.now()}` })
  }

  function advanceTask(id: string) {
    const task = tasks.value.find(item => item.id === id)
    if (!task) return
    const currentIndex = stageOrder.indexOf(task.stage)
    if (currentIndex < stageOrder.length - 1) task.stage = stageOrder[currentIndex + 1]
  }

  function moveTask(id: string, stage: WorkflowStage) {
    const task = tasks.value.find(item => item.id === id)
    if (task) task.stage = stage
  }

  return { tasks, stageCounts, addTask, advanceTask, moveTask }
})
