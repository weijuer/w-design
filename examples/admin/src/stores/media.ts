import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  initialAccounts,
  initialCollectedItems,
  initialHotspots,
  initialPublishHistory,
  platformMap,
  type CollectedItem,
  type HotspotItem,
  type MediaAccount,
  type PlatformKey,
  type PublishRecord
} from '@/mock/media'

export const useMediaStore = defineStore('media', () => {
  const hotspots = ref<HotspotItem[]>(initialHotspots.map(item => ({ ...item })))
  const collectedItems = ref<CollectedItem[]>(initialCollectedItems.map(item => ({ ...item })))
  const publishHistory = ref<PublishRecord[]>(initialPublishHistory.map(item => ({ ...item })))
  const accounts = ref<MediaAccount[]>(initialAccounts.map(item => ({ ...item })))
  const watermarkEnabled = ref(true)

  function collectHotspot(id: string) {
    const spot = hotspots.value.find(item => item.id === id)
    if (!spot) return false
    if (spot.collected) return false
    spot.collected = true

    const meta = platformMap[spot.platform]
    collectedItems.value.unshift({
      id: `col-${Date.now()}`,
      title: spot.title,
      platform: spot.platform,
      author: `${meta.shortName}热榜`,
      url: `https://wmedia.studio/hotspot/${spot.id}`,
      category: spot.category,
      summary:
        spot.angles[0] ||
        `热点话题：${spot.title}，当前处于${spot.lifecycle}（热度 ${spot.heatText}）。`,
      likes: Math.round(spot.heat * 120),
      favorites: Math.round(spot.heat * 180),
      comments: Math.round(spot.heat * 18),
      score: 5,
      status: 'pending',
      tags: [...spot.keywords.slice(0, 3)],
      collectedAt: '刚刚',
      coverColor: `linear-gradient(135deg, ${meta.color} 0%, #4827ec 100%)`
    })
    return true
  }

  function addCollectedItem(payload: {
    title: string
    platform: PlatformKey
    author: string
    url: string
    category: string
    summary: string
    tags: string[]
  }) {
    const meta = platformMap[payload.platform]
    collectedItems.value.unshift({
      id: `col-${Date.now()}`,
      title: payload.title,
      platform: payload.platform,
      author: payload.author || '@手动录入',
      url: payload.url || 'https://wmedia.studio/custom',
      category: payload.category || '效率工具',
      summary: payload.summary || '手动搜集的优质创作灵感素材',
      likes: 0,
      favorites: 0,
      comments: 0,
      score: 4.5,
      status: 'pending',
      tags: payload.tags.length ? payload.tags : ['灵感素材'],
      collectedAt: '刚刚',
      coverColor: `linear-gradient(135deg, ${meta.color} 0%, #4827ec 100%)`
    })
  }

  function schedulePublish(payload: {
    title: string
    format: PublishRecord['format']
    platforms: PlatformKey[]
    publishTime: string
  }) {
    publishHistory.value.unshift({
      id: `pub-${Date.now()}`,
      title: payload.title,
      format: payload.format,
      platforms: payload.platforms,
      status: 'scheduled',
      publishTime: payload.publishTime,
      views: 0,
      likes: 0,
      comments: 0,
      shares: 0,
      newFollowers: 0,
      operator: 'Luna'
    })
  }

  function retryPublish(id: string) {
    const rec = publishHistory.value.find(item => item.id === id)
    if (!rec) return
    rec.status = 'reviewing'
    rec.failReason = undefined
    rec.publishTime = '刚刚重新提交'
  }

  function addAccount(payload: {
    platform: PlatformKey
    accountName: string
    handle: string
    niche: string
    operator: string
  }) {
    accounts.value.unshift({
      id: `acc-${Date.now()}`,
      platform: payload.platform,
      accountName: payload.accountName,
      handle: payload.handle,
      followers: 1200,
      authStatus: 'authorized',
      expireAt: '2027-12-10',
      operator: payload.operator || 'Luna',
      dailyQuotaUsed: 0,
      dailyQuotaTotal: 3,
      autoSync: true,
      niche: payload.niche || '综合内容'
    })
  }

  function reauthorizeAccount(id: string) {
    const acc = accounts.value.find(item => item.id === id)
    if (!acc) return
    acc.authStatus = 'authorized'
    acc.expireAt = '2027-12-10'
    acc.autoSync = true
  }

  return {
    hotspots,
    collectedItems,
    publishHistory,
    accounts,
    watermarkEnabled,
    collectHotspot,
    addCollectedItem,
    schedulePublish,
    retryPublish,
    addAccount,
    reauthorizeAccount
  }
})
