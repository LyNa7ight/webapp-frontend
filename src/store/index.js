import { defineStore } from 'pinia'
import { getConfig, getNewsList, getNewsDetail, getCategories } from '@/api'

export const useConfigStore = defineStore('config', {
  state: () => ({
    siteTitle: '校园新闻管理系统',
    slogan: '传递校园最新动态',
    bannerItems: [],
    isLoading: false
  }),
  actions: {
    async fetchConfig() {
      try {
        const res = await getConfig()
        this.siteTitle = res.site_title || '校园新闻管理系统'
        this.slogan = res.slogan || '传递校园最新动态'
        this.bannerItems = res.banners || []
      } catch (e) {
        console.warn('获取配置失败，使用默认值')
      }
    }
  }
})

export const useNewsStore = defineStore('news', {
  state: () => ({
    newsList: [],
    currentNews: null,
    categories: [],
    total: 0,
    isLoading: false
  }),
  actions: {
    async fetchNewsList(params = {}) {
      this.isLoading = true
      try {
        const res = await getNewsList(params)
        this.newsList = res.results || []
        this.total = res.count || 0
      } catch (e) {
        console.error('获取新闻列表失败', e)
      } finally {
        this.isLoading = false
      }
    },
    async fetchNewsDetail(id) {
      this.isLoading = true
      try {
        this.currentNews = await getNewsDetail(id)
      } catch (e) {
        console.error('获取新闻详情失败', e)
      } finally {
        this.isLoading = false
      }
    },
    async fetchCategories() {
      try {
        this.categories = await getCategories()
      } catch (e) {
        console.error('获取分类失败', e)
      }
    }
  }
})
