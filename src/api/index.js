import axios from 'axios'

const USE_MOCK = false

// const api = axios.create({
//   baseURL: '/api',
//   timeout: 10000
// })

// 从环境变量获取后端地址，未设置时使用相对路径 /api（开发环境代理）
const baseURL = import.meta.env.VITE_API_BASE_URL 
  ? `${import.meta.env.VITE_API_BASE_URL}/api` 
  : '/api'

const api = axios.create({
  baseURL,
  timeout: 10000
})

api.interceptors.request.use(config => {
  const token = localStorage.getItem('admin_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  response => response.data,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('admin_token')
      window.location.href = '/admin/login'
    }
    return Promise.reject(error)
  }
)

const mockCategories = [
  { id: 1, name: '校园新闻', description: '学校最新动态' },
  { id: 2, name: '通知公告', description: '官方通知和公告' },
  { id: 3, name: '学术活动', description: '讲座、研讨会信息' },
  { id: 4, name: '校园生活', description: '社团活动、赛事' }
]

const mockNewsItems = (() => {
  const titles = [
    '2026年春季田径运动会圆满落幕 — 多项校纪录被打破',
    '人工智能学院正式揭牌成立，首批招收200名本科生',
    '图书馆新馆即将开放，新增24小时自习区和智慧阅览室',
    '我校博士生团队在国际顶级期刊发表重要研究成果',
    '2026年暑期社会实践项目申报通知',
    '校园歌手大赛决赛门票今日开抢！',
    '计算机学院举办人工智能前沿技术讲座',
    '关于2026届毕业生毕业典礼安排的通知',
    '我校男篮夺得省大学生篮球联赛冠军！',
    '研究生学术论坛征稿启事',
    '校园一卡通系统升级维护通知',
    '创新创业大赛校内选拔赛报名开启',
    '本周学术讲座汇总（4月20日-4月26日）',
    '学生食堂三楼装修升级，新增特色窗口',
    '关于五一劳动节放假安排的通知',
    '英语四六级考试报名通知',
    '我校与华为签署战略合作协议',
    '春季校园招聘会参展企业名单公布',
    '校园马拉松开始报名，等你来跑！',
    '优秀毕业生事迹展播：他们从这里出发'
  ]
  const contents = [
    '<h2>精彩开幕</h2><p>4月15日上午，2026年春季田径运动会在主校区体育场隆重开幕。校党委书记出席并宣布运动会开幕，校长致开幕词。</p><p>本届运动会共有来自26个学院的2000余名运动员参赛，设置了田赛、径赛等50余个项目。</p><h3>破纪录时刻</h3><p>在男子100米决赛中，来自体育学院的张明同学以10.35秒的成绩打破校纪录。女子跳高项目中，王丽同学以1.85米的成绩刷新了保持了8年的校纪录。</p><p>运动会为期三天，将于4月17日闭幕。期间还将举行教职工趣味运动会和学生团体项目。</p>',
    '<h2>新学院成立</h2><p>经教育部批准，我校正式成立人工智能学院。学院将整合计算机科学、数学、统计学等优势学科资源，打造国内领先的AI人才培养基地。</p><p>人工智能学院首批招收200名本科生，开设人工智能、数据科学、智能机器人等方向。学院计划在未来三年内引进20名海内外优秀学者。</p><h3>校企合作</h3><p>学院已与华为、百度、字节跳动等企业签署了产教融合合作协议，为学生提供实习和科研实践平台。</p>',
    '<h2>新馆概况</h2><p>经过两年的建设，图书馆新馆已完成竣工验收，将于6月1日正式开放。新馆建筑面积达3.5万平方米，是旧馆的2倍。</p><p>新馆最大的亮点是增设了24小时开放的自习区，可容纳800人同时学习。智慧阅览室配备了电子墨水屏阅读器和智能检索系统。</p><h3>特色功能区</h3><p>新馆还设有学术报告厅、创客空间、文化展厅等特色功能区，提供多元化的学习和交流空间。</p>',
    '<h2>论文发表</h2><p>我校计算机学院博士生李华所在的研究团队近日在国际顶级期刊《Nature Communications》上发表了题为"面向大规模图数据的高效深度学习算法"的研究论文。</p><p>该研究提出了一种全新的图神经网络训练框架，在多个标准数据集上取得了最优性能，同时训练速度提升了3倍。</p><p>这是我校计算机学科首次在该期刊发表论文，标志着我校在人工智能基础理论研究方面迈上了新台阶。</p>',
    '<h2>项目通知</h2><p>为深入学习贯彻党的二十大精神，引导广大青年学生在实践中受教育、长才干、作贡献，学校决定开展2026年暑期社会实践活动。</p><p>项目申报时间为5月10日至5月30日，请各学院积极组织学生团队申报。</p><p>详情请关注校团委官方网站或前往学生活动中心咨询。</p><h3>申报要求</h3><p>每个团队人数不少于5人，需配备1名指导教师。项目分为社会调研类和志愿服务类，申报时需提交项目计划书。</p>'
  ]
  const summaries = [
    '4月15日上午，2026年春季田径运动会在主校区体育场隆重开幕...',
    '经教育部批准，我校正式成立人工智能学院，首批招收200名本科生...',
    '经过两年建设，图书馆新馆完成竣工验收，将于6月1日正式开放...',
    '我校博士生团队在国际顶级期刊发表重要研究成果...',
    '2026年暑期社会实践活动开始申报，项目申报时间为5月10日至5月30日...'
  ]

  return titles.map((title, i) => ({
    id: i + 1,
    title,
    summary: summaries[i % summaries.length],
    content: contents[i % contents.length],
    cover_image: `https://picsum.photos/seed/news${i+1}/400/280`,
    category: (i % 4) + 1,
    category_name: mockCategories[i % 4].name,
    author: ['管理员', '校团委', '教务处', '宣传部'][i % 4],
    created_at: new Date(2026, 2, 15 + i, 8, 30 + i * 2).toISOString(),
    view_count: Math.floor(Math.random() * 5000) + 100
  }))
})()

const mockConfig = {
  site_title: '西柚新闻网',
  slogan: '传递校园最新动态 • 服务全体师生',
  banners: [
    { title: '2026年春季运动会圆满落幕', description: '全校师生积极参与，打破多项校纪录', image_url: 'https://picsum.photos/seed/banner1/1200/400' },
    { title: '人工智能学院正式揭牌成立', description: '打造国内领先的AI人才培养基地', image_url: 'https://picsum.photos/seed/banner2/1200/400' },
    { title: '图书馆新馆即将开放', description: '新增24小时自习区和智慧阅览室', image_url: 'https://picsum.photos/seed/banner3/1200/400' }
  ]
}

const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms))

async function mockResponse(data) {
  await delay(200 + Math.random() * 300)
  return data
}

const realGetConfig = () => api.get('/config')
const realUpdateConfig = (data) => api.put('/config', data)
const realGetNewsList = (params) => api.get('/news', { params })
const realGetNewsDetail = (id) => api.get(`/news/${id}`)
const realCreateNews = (data) => api.post('/news', data)
const realUpdateNews = (id, data) => api.put(`/news/${id}`, data)
const realDeleteNews = (id) => api.delete(`/news/${id}`)
const realGetCategories = () => api.get('/categories')
const realAdminLogin = (data) => api.post('/admin/login', data)
const realUploadImage = (formData) => api.post('/upload', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
})

export const getConfig = async () => {
  if (USE_MOCK) {
    return mockResponse(mockConfig)
  }
  return realGetConfig()
}

export const adminUpdateConfig = async (data) => {
  if (USE_MOCK) {
    mockConfig.site_title = data.site_title || mockConfig.site_title
    mockConfig.slogan = data.slogan || mockConfig.slogan
    if (data.banners) mockConfig.banners = data.banners
    return mockResponse({ success: true })
  }
  return realUpdateConfig(data)
}

export const getNewsList = async (params = {}) => {
  if (USE_MOCK) {
    await delay()
    const page = params.page || 1
    const pageSize = params.page_size || 12
    let filtered = [...mockNewsItems]
    if (params.category) {
      filtered = filtered.filter(n => n.category == params.category)
    }
    const start = (page - 1) * pageSize
    return {
      count: filtered.length,
      results: filtered.slice(start, start + pageSize)
    }
  }
  return realGetNewsList(params)
}

export const getNewsDetail = async (id) => {
  if (USE_MOCK) {
    await delay()
    return mockNewsItems.find(n => n.id == id) || null
  }
  return realGetNewsDetail(id)
}

export const adminCreateNews = async (data) => {
  if (USE_MOCK) {
    await delay()
    const newNews = {
      id: mockNewsItems.length + 1,
      ...data,
      created_at: new Date().toISOString(),
      view_count: 0
    }
    mockNewsItems.push(newNews)
    return newNews
  }
  return realCreateNews(data)
}

export const adminUpdateNews = async (id, data) => {
  if (USE_MOCK) {
    await delay()
    const index = mockNewsItems.findIndex(n => n.id == id)
    if (index !== -1) {
      mockNewsItems[index] = { ...mockNewsItems[index], ...data }
      return mockNewsItems[index]
    }
    throw new Error('新闻不存在')
  }
  return realUpdateNews(id, data)
}

export const adminDeleteNews = async (id) => {
  if (USE_MOCK) {
    await delay()
    const index = mockNewsItems.findIndex(n => n.id == id)
    if (index !== -1) {
      mockNewsItems.splice(index, 1)
      return { success: true }
    }
    throw new Error('新闻不存在')
  }
  return realDeleteNews(id)
}

export const getCategories = async () => {
  if (USE_MOCK) {
    return mockResponse(mockCategories)
  }
  return realGetCategories()
}

export const adminLogin = async (data) => {
  if (USE_MOCK) {
    await delay()
    if (data.username && data.password) {
      const token = 'mock_token_' + Date.now()
      localStorage.setItem('admin_token', token)
      return { token, user: { username: data.username, role: 'admin' } }
    }
    throw new Error('用户名或密码错误')
  }
  const result = await realAdminLogin(data)
  if (result?.token) {
    localStorage.setItem('admin_token', result.token)
  }
  return result
}

export const adminUploadImage = async (formData) => {
  if (USE_MOCK) {
    await delay()
    return { url: `https://picsum.photos/seed/upload_${Date.now()}/800/500` }
  }
  return realUploadImage(formData)
}

export const isMockMode = () => USE_MOCK