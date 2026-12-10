export type PlatformKey =
  | 'wechat'
  | 'xiaohongshu'
  | 'douyin'
  | 'channels'
  | 'instagram'
  | 'youtube'
  | 'x'

export interface PlatformMeta {
  key: PlatformKey
  name: string
  shortName: string
  color: string
  bg: string
  chipType: 'success' | 'danger' | 'primary' | 'warning' | 'info'
  region: '国内' | '海外'
  followers: number
  dailyViews: number
  viralRate: number
  growthRate: number
  status: 'normal' | 'warning' | 'pending'
  accountName: string
}

export interface HotspotItem {
  id: string
  rank: number
  title: string
  platform: PlatformKey
  category: '科技AI' | '生活方式' | '职场成长' | '商业财经' | '美妆穿搭'
  heat: number
  heatText: string
  surge: string
  tag: '爆' | '热' | '新' | '飙升'
  lifecycle: '爆发期' | '上升期' | '长尾期'
  audience: string
  keywords: string[]
  angles: string[]
  riskTip: string
  collected?: boolean
}

export interface CollectedItem {
  id: string
  title: string
  platform: PlatformKey
  author: string
  url: string
  category: string
  summary: string
  likes: number
  favorites: number
  comments: number
  score: number
  status: 'pending' | 'adapting' | 'reused'
  tags: string[]
  collectedAt: string
  coverColor: string
}

export interface ViralBreakdownItem {
  id: string
  title: string
  platform: PlatformKey
  format: '图文笔记' | '口播短视频' | '深度长文' | 'Carousel' | '剧情短片'
  author: string
  publishDate: string
  views: number
  likeRate: number
  saveRate: number
  completionRate: number
  followRate: number
  hookFormula: string
  titleFormula: string
  targetPainPoint: string
  structureSteps: {
    stage: string
    duration: string
    technique: string
    example: string
  }[]
  reusableTitleTemplate: string
  reusableTags: string[]
  ctaScript: string
}

export interface PublishRecord {
  id: string
  title: string
  format: '图文' | '短视频' | '长文' | 'Carousel'
  platforms: PlatformKey[]
  status: 'published' | 'scheduled' | 'reviewing' | 'failed'
  publishTime: string
  views: number
  likes: number
  comments: number
  shares: number
  newFollowers: number
  failReason?: string
  operator: string
}

export interface MediaAccount {
  id: string
  platform: PlatformKey
  accountName: string
  handle: string
  followers: number
  authStatus: 'authorized' | 'expiring' | 'expired'
  expireAt: string
  operator: string
  dailyQuotaUsed: number
  dailyQuotaTotal: number
  autoSync: boolean
  niche: string
}

export const platforms: PlatformMeta[] = [
  {
    key: 'wechat',
    name: '微信公众号',
    shortName: '公众号',
    color: '#07C160',
    bg: 'rgba(7, 193, 96, 0.12)',
    chipType: 'success',
    region: '国内',
    followers: 342800,
    dailyViews: 128400,
    viralRate: 24,
    growthRate: 8.6,
    status: 'normal',
    accountName: '媒界深度观察'
  },
  {
    key: 'xiaohongshu',
    name: '小红书',
    shortName: '小红书',
    color: '#FF2442',
    bg: 'rgba(255, 36, 66, 0.12)',
    chipType: 'danger',
    region: '国内',
    followers: 286400,
    dailyViews: 412000,
    viralRate: 38,
    growthRate: 19.4,
    status: 'normal',
    accountName: '产品经理Luna'
  },
  {
    key: 'douyin',
    name: '抖音',
    shortName: '抖音',
    color: '#FE2C55',
    bg: 'rgba(254, 44, 85, 0.12)',
    chipType: 'danger',
    region: '国内',
    followers: 418900,
    dailyViews: 865000,
    viralRate: 31,
    growthRate: 14.2,
    status: 'normal',
    accountName: '科技效率实验室'
  },
  {
    key: 'channels',
    name: '微信视频号',
    shortName: '视频号',
    color: '#FA9D3B',
    bg: 'rgba(250, 157, 59, 0.14)',
    chipType: 'warning',
    region: '国内',
    followers: 112500,
    dailyViews: 194000,
    viralRate: 22,
    growthRate: 15.8,
    status: 'normal',
    accountName: '媒界研究院'
  },
  {
    key: 'instagram',
    name: 'Instagram',
    shortName: 'INS',
    color: '#E4405F',
    bg: 'rgba(228, 64, 95, 0.12)',
    chipType: 'danger',
    region: '海外',
    followers: 64200,
    dailyViews: 98500,
    viralRate: 27,
    growthRate: 11.3,
    status: 'normal',
    accountName: '@wmedia.studio'
  },
  {
    key: 'youtube',
    name: 'YouTube',
    shortName: 'YT',
    color: '#FF0000',
    bg: 'rgba(255, 0, 0, 0.10)',
    chipType: 'danger',
    region: '海外',
    followers: 38600,
    dailyViews: 74200,
    viralRate: 19,
    growthRate: 9.7,
    status: 'warning',
    accountName: 'WMedia Global'
  },
  {
    key: 'x',
    name: 'X (Twitter)',
    shortName: 'X',
    color: '#1DA1F2',
    bg: 'rgba(29, 161, 242, 0.12)',
    chipType: 'info',
    region: '海外',
    followers: 21250,
    dailyViews: 53400,
    viralRate: 16,
    growthRate: 6.4,
    status: 'pending',
    accountName: '@wmedia_ai'
  }
]

export const platformMap: Record<PlatformKey, PlatformMeta> = platforms.reduce(
  (acc, item) => {
    acc[item.key] = item
    return acc
  },
  {} as Record<PlatformKey, PlatformMeta>
)

export const trendSeries: Record<'7d' | '30d' | '90d', { labels: string[]; values: number[] }> = {
  '7d': {
    labels: ['12/04', '12/05', '12/06', '12/07', '12/08', '12/09', '12/10'],
    values: [540, 620, 585, 790, 910, 845, 1025]
  },
  '30d': {
    labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10'],
    values: [410, 480, 520, 610, 590, 720, 780, 860, 920, 1025]
  },
  '90d': {
    labels: ['09月', '10月上', '10月下', '11月上', '11月下', '12月上'],
    values: [320, 445, 530, 680, 820, 1025]
  }
}

export const initialHotspots: HotspotItem[] = [
  {
    id: 'hs-1',
    rank: 1,
    title: 'AI Agent 个人工作流自动化实测：1人顶一个团队',
    platform: 'xiaohongshu',
    category: '科技AI',
    heat: 98.6,
    heatText: '482.5w',
    surge: '+340%',
    tag: '爆',
    lifecycle: '爆发期',
    audience: '22-35岁互联网从业者、独立开发者、自由职业者',
    keywords: ['AI Agent', '一人公司', '自动化工作流', '效率革命'],
    angles: [
      '实测对比：用 3 个开源 Agent 替代日常周报与选题收集',
      '避坑指南：普通人搭建自动化工作流最容易踩的 4 个坑',
      '模板分享：直接可抄的 Prompt + 自动化触发器清单'
    ],
    riskTip: '避免夸大“零代码躺赚”宣传，需给出真实耗时与操作截图。'
  },
  {
    id: 'hs-2',
    rank: 2,
    title: '年终极简桌面改造：把工位变成效率充电站',
    platform: 'instagram',
    category: '生活方式',
    heat: 94.2,
    heatText: '318.2w',
    surge: '+215%',
    tag: '飙升',
    lifecycle: '上升期',
    audience: '设计师、程序员、居家办公人群',
    keywords: ['DeskSetup', '极简工位', '氛围灯', '生产力工具'],
    angles: [
      'Before & After 15秒高反差转场 Reels / 抖音短视频',
      '百元内提升工位幸福感的 5 个桌面好物清单'
    ],
    riskTip: '带货链接需标注广告合作，避免生硬植入。'
  },
  {
    id: 'hs-3',
    rank: 3,
    title: '微信小店新规解读：私域流量如何承接公域推荐',
    platform: 'channels',
    category: '商业财经',
    heat: 91.5,
    heatText: '264.0w',
    surge: '+185%',
    tag: '热',
    lifecycle: '爆发期',
    audience: '品牌运营、中小商家、私域操盘手',
    keywords: ['微信小店', '视频号带货', '公私域联动', '送礼功能'],
    angles: [
      '一图看懂公众号文章直连视频号直播间的最新链路',
      '中小团队如何用低成本短视频撬动微信社交裂变'
    ],
    riskTip: '涉及平台官方政策解读时请引用最新官方公告原文。'
  },
  {
    id: 'hs-4',
    rank: 4,
    title: '为什么越来越多人开始戒掉“伪自律”打卡？',
    platform: 'wechat',
    category: '职场成长',
    heat: 89.1,
    heatText: '198.4w',
    surge: '+142%',
    tag: '热',
    lifecycle: '上升期',
    audience: '一二线城市职场白领、大学生',
    keywords: ['反内耗', '精力管理', '职场心理', '深度工作'],
    angles: [
      '深度长文：从“时间管理”转向“能量管理”的 3 个关键转变',
      '真实案例拆解：每天只做 1 件核心大事反而升职加薪'
    ],
    riskTip: '避免制造焦虑，重在给出可落地的微习惯调整方法。'
  },
  {
    id: 'hs-5',
    rank: 5,
    title: '30秒口播脚本拆解：一条带货视频如何做到 45% 完播率',
    platform: 'douyin',
    category: '商业财经',
    heat: 87.8,
    heatText: '356.7w',
    surge: '+276%',
    tag: '新',
    lifecycle: '爆发期',
    audience: '短视频创作者、实体店老板、直播运营',
    keywords: ['黄金三秒', '口播脚本', '完播率', '短视频起号'],
    angles: [
      '逐帧拉片：拆解前 3 秒如何用反常识提问留住用户',
      '可直接套用的 4 段式高转化口播填空模板'
    ],
    riskTip: '避免使用“绝对第一”“稳上热门”等违规承诺词。'
  },
  {
    id: 'hs-6',
    rank: 6,
    title: '2026 Tech Stack for Creators: Filming & Editing Gear',
    platform: 'youtube',
    category: '科技AI',
    heat: 84.3,
    heatText: '142.8w',
    surge: '+118%',
    tag: '飙升',
    lifecycle: '长尾期',
    audience: 'YouTubers, Indie Filmmakers, Tech Enthusiasts',
    keywords: ['CreatorGear', 'CameraSetup', 'Workflow', '4K60'],
    angles: ['对比不同预算档位（$500 vs $2000）的真实成片画质差异', '外置录音与无线麦收音降噪实测'],
    riskTip: '海外平台注意背景音乐版权授权（Epidemic Sound / Artlist）。'
  },
  {
    id: 'hs-7',
    rank: 7,
    title: 'Build in Public: 30天从0打造SaaS小产品的全记录',
    platform: 'x',
    category: '科技AI',
    heat: 81.9,
    heatText: '96.5w',
    surge: '+164%',
    tag: '新',
    lifecycle: '上升期',
    audience: 'Indie Hackers, AI Builders, Product Designers',
    keywords: ['BuildInPublic', 'IndieHacker', 'MicroSaaS', 'MVP'],
    angles: [
      'Thread 串推：第 1 周获取前 100 个付费用户的冷启动渠道',
      '同步翻译为小红书/公众号“独立开发出海日记”系列'
    ],
    riskTip: '公开营收数据时建议打码敏感商户信息。'
  }
]

export const initialCollectedItems: CollectedItem[] = [
  {
    id: 'col-1',
    title: '我用这套 Notion + AI 选题库，把小红书更新效率提升了 4 倍',
    platform: 'xiaohongshu',
    author: '@效率酱的日常',
    url: 'https://xiaohongshu.com/explore/67a1f02',
    category: '效率工具',
    summary: '通过四象限分类法管理选题灵感，结合每周热点复盘表实现稳定日更不断档。',
    likes: 18420,
    favorites: 24600,
    comments: 842,
    score: 5,
    status: 'adapting',
    tags: ['选题库', '小红书运营', '工作流'],
    collectedAt: '2026-12-10 10:25',
    coverColor: 'linear-gradient(135deg, #ff2442 0%, #ff7a8a 100%)'
  },
  {
    id: 'col-2',
    title: '深度长文结构拆解：为什么这篇 10w+ 文章转发率高达 12%？',
    platform: 'wechat',
    author: '新榜有数',
    url: 'https://mp.weixin.qq.com/s/demo-102',
    category: '写作方法论',
    summary: '总结了“社会情绪切口 + 数据论证 + 情绪价值金句”的三段式爆款公众号行文结构。',
    likes: 6430,
    favorites: 9120,
    comments: 315,
    score: 5,
    status: 'pending',
    tags: ['公众号', '10w+', '长文写作'],
    collectedAt: '2026-12-10 09:10',
    coverColor: 'linear-gradient(135deg, #07c160 0%, #36d399 100%)'
  },
  {
    id: 'col-3',
    title: '7-Slide Carousel Design Rules That Double Saves on Instagram',
    platform: 'instagram',
    author: '@design.chris',
    url: 'https://instagram.com/p/C9xDemo03',
    category: '视觉设计',
    summary: '首图大字报对比 + 第2-6页留白节奏 + 末页强保存 CTA，收藏率提升至 8.4%。',
    likes: 31200,
    favorites: 42100,
    comments: 620,
    score: 4.5,
    status: 'reused',
    tags: ['Carousel', '排版', 'INS增长'],
    collectedAt: '2026-12-09 19:40',
    coverColor: 'linear-gradient(135deg, #e4405f 0%, #f77737 100%)'
  },
  {
    id: 'col-4',
    title: '口播短视频灯光布光指南：一盏灯拍出电影级质感',
    platform: 'douyin',
    author: '摄影师阿杰',
    url: 'https://douyin.com/video/7419082',
    category: '拍摄剪辑',
    summary: '45度侧逆光伦勃朗光布光实拍演示，低成本打造人物立体轮廓与背景景深。',
    likes: 54900,
    favorites: 38200,
    comments: 1490,
    score: 4.5,
    status: 'pending',
    tags: ['布光', '口播', '拍摄技巧'],
    collectedAt: '2026-12-09 16:15',
    coverColor: 'linear-gradient(135deg, #161823 0%, #fe2c55 100%)'
  },
  {
    id: 'col-5',
    title: '视频号冷启动必看：中老年与高净值人群的互动偏好好在哪？',
    platform: 'channels',
    author: '私域增长笔记',
    url: 'https://channels.weixin.qq.com/demo05',
    category: '平台运营',
    summary: '拆解视频号“点赞即推荐”社交推荐机制，强共鸣金句与实用生活科普转发率最高。',
    likes: 11200,
    favorites: 8450,
    comments: 530,
    score: 4,
    status: 'adapting',
    tags: ['视频号', '社交推荐', '冷启动'],
    collectedAt: '2026-12-08 14:30',
    coverColor: 'linear-gradient(135deg, #fa9d3b 0%, #fbbf24 100%)'
  },
  {
    id: 'col-6',
    title: 'How I Edit 10 Shorts a Day Without Burning Out',
    platform: 'youtube',
    author: 'Ali Studio',
    url: 'https://youtube.com/watch?v=demo06',
    category: '工作流',
    summary: '将长视频自动切片、自动生成多语言字幕并批量导出适配 Shorts/Reels/抖音 9:16 规格。',
    likes: 22800,
    favorites: 15400,
    comments: 780,
    score: 4.5,
    status: 'pending',
    tags: ['Shorts', '一鱼多吃', '剪辑流'],
    collectedAt: '2026-12-08 11:00',
    coverColor: 'linear-gradient(135deg, #dc2626 0%, #f87171 100%)'
  }
]

export const viralBreakdowns: ViralBreakdownItem[] = [
  {
    id: 'vb-1',
    title: '别再盲目熬夜做表了！这 4 个免费 AI 自动化流让你准点下班',
    platform: 'xiaohongshu',
    format: '图文笔记',
    author: '产品经理Luna',
    publishDate: '2026-12-06',
    views: 684000,
    likeRate: 6.2,
    saveRate: 9.8,
    completionRate: 78,
    followRate: 2.4,
    hookFormula: '痛点否定（「别再盲目…」）+ 具体数字（「4个免费」）+ 结果承诺（「准点下班」）',
    titleFormula: '[禁止动作] + [数字+低成本方案] + [强情绪收益]',
    targetPainPoint: '职场人每天被重复性数据整理、周报汇总消耗大量加班时间',
    structureSteps: [
      {
        stage: '第1页 · 强对比封面',
        duration: '0-2s',
        technique: '红绿对比 + 大字报痛点提问',
        example: '左图深夜加班崩溃 vs 右图6点准时下班，标题直击“免费自动化”'
      },
      {
        stage: '第2-5页 · 场景化步骤拆解',
        duration: '3-15s',
        technique: '一页一个工具，附真实截图与配置参数',
        example: '每页只讲清楚“输入是什么 -> 自动化做什么 -> 输出结果长什么样”'
      },
      {
        stage: '第6页 · 避坑清单',
        duration: '16-22s',
        technique: '建立专业可信度',
        example: '指出新手最容易卡住的权限配置和格式问题'
      },
      {
        stage: '第7页 · 互动钩子 CTA',
        duration: '23-28s',
        technique: '评论区领模板诱饵',
        example: '“整理好了完整配置 JSON，评论区扣【自动化】直接发你”'
      }
    ],
    reusableTitleTemplate: '别再【低效旧习惯】了！这【N】个【低门槛工具】让你【理想结果】',
    reusableTags: ['#职场效率', '#AI工具', '#打工人自救', '#干货分享', '#自动化'],
    ctaScript: '完整安装包和提示词模板我整理成清单了，先点赞收藏防走丢，评论区留言“666”我逐一发你！'
  },
  {
    id: 'vb-2',
    title: '为什么月薪 3 万的人，反而从不把“努力”挂在嘴边？',
    platform: 'wechat',
    format: '深度长文',
    author: '媒界深度观察',
    publishDate: '2026-12-03',
    views: 215000,
    likeRate: 4.8,
    saveRate: 5.4,
    completionRate: 64,
    followRate: 1.9,
    hookFormula: '反常识认知冲突（高收入群体 vs 不强调努力）引发好奇心',
    titleFormula: '为什么[高阶群体]，反而[反直觉行为]？',
    targetPainPoint: '努力工作却陷入低水平勤奋陷阱的职场中坚力量',
    structureSteps: [
      {
        stage: '开篇 · 故事切入',
        duration: '前300字',
        technique: '真实职场切片 + 心理共鸣',
        example: '对比两位同事：一位天天发朋友圈加班到深夜，另一位按时下班却主导核心项目'
      },
      {
        stage: '中段 · 底层逻辑拆解',
        duration: '800-2000字',
        technique: '3个递进分论点 + 认知升级金句',
        example: '1. 区分“执行力”与“杠杆率”；2. 向上管理的关键节点；3. 学会对低价值事务说不'
      },
      {
        stage: '高潮 · 认知反转',
        duration: '2000-2600字',
        technique: '重新定义“真努力”',
        example: '真正的努力不是消耗体力，而是用思考替代重复劳动'
      },
      {
        stage: '结尾 · 价值升华与转发引导',
        duration: '最后200字',
        technique: '金句收尾 + 转发给同频朋友',
        example: '“点个在看，转发给你身边同样在认真生活的朋友。”'
      }
    ],
    reusableTitleTemplate: '为什么【某类高段位人群】，反而从不【大众普遍行为】？',
    reusableTags: ['#职场认知', '#深度思考', '#个人成长', '#底层逻辑'],
    ctaScript: '如果你也有过类似瞬间，欢迎在评论区分享你的故事；觉得有启发，欢迎转发给身边的伙伴。'
  },
  {
    id: 'vb-3',
    title: '30秒看懂：普通人做自媒体最容易亏钱的 3 个误区',
    platform: 'douyin',
    format: '口播短视频',
    author: '科技效率实验室',
    publishDate: '2026-12-08',
    views: 1240000,
    likeRate: 5.1,
    saveRate: 3.9,
    completionRate: 49,
    followRate: 1.6,
    hookFormula: '警告感（「最容易亏钱」）+ 群体锚定（「普通人做自媒体」）',
    titleFormula: '[时长]看懂：[目标人群]最容易[踩坑后果]的[N]个误区',
    targetPainPoint: '想做副业自媒体但担心盲目买设备/买课交智商税的新人',
    structureSteps: [
      {
        stage: '0-3秒 · 黄金吸睛钩子',
        duration: '3s',
        technique: '手势定格 + 反常识一句话',
        example: '“做自媒体第一步千万别买相机，90%的新人都是这么亏掉第一笔钱的！”'
      },
      {
        stage: '4-18秒 · 快节奏三连击',
        duration: '15s',
        technique: '每5秒一个转折，配合花字音效强化',
        example: '误区1：设备党；误区2：全网抄爆款不立人设；误区3：前30天只看播放不看转化'
      },
      {
        stage: '19-28秒 · 正向解法',
        duration: '10s',
        technique: '给出极简替代方案',
        example: '一部手机 + 自然光 + 解决一个细分痛点，今天就可以发第一条'
      }
    ],
    reusableTitleTemplate: '【N】秒看懂：【目标人群】最容易【避坑点】的【3】个真相',
    reusableTags: ['#自媒体干货', '#短视频运营', '#副业避坑', '#口播脚本'],
    ctaScript: '还想听我拆解哪个平台的起号流程？评论区打出平台名字，下期直接安排！'
  },
  {
    id: 'vb-4',
    title: 'Minimalist UI Rules Every Creator Should Know',
    platform: 'instagram',
    format: 'Carousel',
    author: '@wmedia.studio',
    publishDate: '2026-12-05',
    views: 412000,
    likeRate: 7.4,
    saveRate: 11.2,
    completionRate: 82,
    followRate: 3.1,
    hookFormula: '视觉对称对比（Do vs Don’t）+ 极简排版规则',
    titleFormula: '[Adjective] [Topic] Rules Every [Role] Should Know',
    targetPainPoint: 'Creators & designers wanting cleaner, higher-converting visual posts',
    structureSteps: [
      {
        stage: 'Slide 1 · Hero Hook',
        duration: 'Cover',
        technique: 'Bold typography + subtle glassmorphism card',
        example: 'Clean contrast ratio showing "Before vs After" right on slide 1'
      },
      {
        stage: 'Slides 2-6 · Micro Rules',
        duration: 'Body',
        technique: '1 rule per slide with visual diagram',
        example: '8px spacing grid, 60-30-10 color rule, optical alignment'
      },
      {
        stage: 'Slide 7 · Save & Share CTA',
        duration: 'Outro',
        technique: 'Checklist summary + follow prompt',
        example: 'Save this post for your next carousel design & follow @wmedia.studio'
      }
    ],
    reusableTitleTemplate: '【N】 【领域】 Rules Every 【目标角色】 Should Bookmark',
    reusableTags: ['#UIDesign', '#ContentCreator', '#CarouselDesign', '#Minimalism'],
    ctaScript: 'Save this for your next post & share it with a creator friend who needs this!'
  }
]

export const initialPublishHistory: PublishRecord[] = [
  {
    id: 'pub-101',
    title: 'AI Agent 个人工作流自动化实测：1人顶一个团队',
    format: '图文',
    platforms: ['xiaohongshu', 'wechat', 'instagram'],
    status: 'published',
    publishTime: '2026-12-10 12:00',
    views: 184200,
    likes: 12450,
    comments: 682,
    shares: 3420,
    newFollowers: 1890,
    operator: 'Luna'
  },
  {
    id: 'pub-102',
    title: '30秒口播脚本拆解：一条带货视频如何做到 45% 完播率',
    format: '短视频',
    platforms: ['douyin', 'channels', 'youtube'],
    status: 'published',
    publishTime: '2026-12-09 18:30',
    views: 426800,
    likes: 28900,
    comments: 1240,
    shares: 5610,
    newFollowers: 3120,
    operator: '阿杰'
  },
  {
    id: 'pub-103',
    title: '为什么越来越多人开始戒掉“伪自律”打卡？',
    format: '长文',
    platforms: ['wechat'],
    status: 'published',
    publishTime: '2026-12-08 20:00',
    views: 94500,
    likes: 4120,
    comments: 318,
    shares: 2840,
    newFollowers: 920,
    operator: '林深'
  },
  {
    id: 'pub-104',
    title: '年终极简桌面改造：把工位变成效率充电站',
    format: 'Carousel',
    platforms: ['instagram', 'xiaohongshu', 'x'],
    status: 'scheduled',
    publishTime: '2026-12-10 20:00',
    views: 0,
    likes: 0,
    comments: 0,
    shares: 0,
    newFollowers: 0,
    operator: 'Luna'
  },
  {
    id: 'pub-105',
    title: '微信小店新规解读：私域流量如何承接公域推荐',
    format: '短视频',
    platforms: ['channels', 'douyin'],
    status: 'reviewing',
    publishTime: '2026-12-10 19:30',
    views: 0,
    likes: 0,
    comments: 0,
    shares: 0,
    newFollowers: 0,
    operator: '阿杰'
  },
  {
    id: 'pub-106',
    title: '2026 Creator Gear Setup & Wireless Mic Test',
    format: '短视频',
    platforms: ['youtube', 'x'],
    status: 'failed',
    publishTime: '2026-12-07 22:00',
    views: 0,
    likes: 0,
    comments: 0,
    shares: 0,
    newFollowers: 0,
    failReason: 'X 平台 OAuth Token 已过期，需重新授权后重试分发',
    operator: 'Alex'
  }
]

export const initialAccounts: MediaAccount[] = [
  {
    id: 'acc-1',
    platform: 'wechat',
    accountName: '媒界深度观察',
    handle: 'gh_wmedia_obs',
    followers: 342800,
    authStatus: 'authorized',
    expireAt: '2027-06-15',
    operator: '林深',
    dailyQuotaUsed: 1,
    dailyQuotaTotal: 1,
    autoSync: true,
    niche: '商业深度 / 职场观察'
  },
  {
    id: 'acc-2',
    platform: 'xiaohongshu',
    accountName: '产品经理Luna',
    handle: 'xhs_948210',
    followers: 286400,
    authStatus: 'authorized',
    expireAt: '2027-03-20',
    operator: 'Luna',
    dailyQuotaUsed: 2,
    dailyQuotaTotal: 3,
    autoSync: true,
    niche: 'AI 效率 / 职场干货'
  },
  {
    id: 'acc-3',
    platform: 'douyin',
    accountName: '科技效率实验室',
    handle: 'dy_techlab',
    followers: 418900,
    authStatus: 'authorized',
    expireAt: '2027-04-11',
    operator: '阿杰',
    dailyQuotaUsed: 1,
    dailyQuotaTotal: 2,
    autoSync: true,
    niche: '口播干货 / 工具测评'
  },
  {
    id: 'acc-4',
    platform: 'channels',
    accountName: '媒界研究院',
    handle: 'sph_wmedia',
    followers: 112500,
    authStatus: 'authorized',
    expireAt: '2027-05-01',
    operator: '阿杰',
    dailyQuotaUsed: 1,
    dailyQuotaTotal: 2,
    autoSync: true,
    niche: '商业趋势 / 微信生态'
  },
  {
    id: 'acc-5',
    platform: 'instagram',
    accountName: '@wmedia.studio',
    handle: '@wmedia.studio',
    followers: 64200,
    authStatus: 'authorized',
    expireAt: '2027-02-28',
    operator: 'Luna',
    dailyQuotaUsed: 1,
    dailyQuotaTotal: 2,
    autoSync: true,
    niche: 'UI / Creator Lifestyle'
  },
  {
    id: 'acc-6',
    platform: 'youtube',
    accountName: 'WMedia Global',
    handle: '@WMediaGlobal',
    followers: 38600,
    authStatus: 'expiring',
    expireAt: '2026-12-18',
    operator: 'Alex',
    dailyQuotaUsed: 0,
    dailyQuotaTotal: 2,
    autoSync: false,
    niche: 'Tech & Shorts'
  },
  {
    id: 'acc-7',
    platform: 'x',
    accountName: '@wmedia_ai',
    handle: '@wmedia_ai',
    followers: 21250,
    authStatus: 'expired',
    expireAt: '2026-12-05',
    operator: 'Alex',
    dailyQuotaUsed: 0,
    dailyQuotaTotal: 5,
    autoSync: false,
    niche: 'Build in Public / AI'
  }
]
