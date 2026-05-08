<template>
  <div class="page-container">
    <div v-if="newsStore.isLoading" style="text-align: center; padding: 60px 0;">
      <el-icon class="is-loading" :size="32" color="#409eff"><Loading /></el-icon>
      <p style="color: #909399; margin-top: 12px;">加载中...</p>
    </div>

    <div v-else-if="newsStore.currentNews" class="news-detail-container">
      <!-- 封面图 -->
      <el-image
        v-if="newsStore.currentNews.cover_image"
        :src="newsStore.currentNews.cover_image"
        fit="cover"
        style="width: 100%; max-height: 400px; border-radius: 8px; margin-bottom: 24px;"
      />

      <!-- 标题 -->
      <h1 class="news-detail-title">{{ newsStore.currentNews.title }}</h1>

      <!-- 元信息 -->
      <div class="news-detail-meta">
        <el-tag
          v-if="newsStore.currentNews.category_name"
          type="primary"
          size="small"
        >
          {{ newsStore.currentNews.category_name }}
        </el-tag>
        <span>
          <el-icon><User /></el-icon>
          {{ newsStore.currentNews.author || '管理员' }}
        </span>
        <span>
          <el-icon><Clock /></el-icon>
          {{ formatDate(newsStore.currentNews.created_at) }}
        </span>
        <span>
          <el-icon><View /></el-icon>
          {{ newsStore.currentNews.view_count || 0 }} 次阅读
        </span>
      </div>

      <!-- 正文内容（后端动态替换的"可配置内容"亮点） -->
      <div class="news-detail-content" v-html="newsStore.currentNews.content"></div>

      <!-- 上一篇/下一篇 -->
      <div class="news-navigation">
        <el-button
          v-if="prevNews"
          text
          @click="goNews(prevNews.id)"
        >
          <el-icon><ArrowLeft /></el-icon>
          上一篇：{{ prevNews.title }}
        </el-button>
        <el-button
          v-if="nextNews"
          text
          @click="goNews(nextNews.id)"
          style="margin-left: auto;"
        >
          下一篇：{{ nextNews.title }}
          <el-icon><ArrowRight /></el-icon>
        </el-button>
      </div>

      <!-- 返回首页 -->
      <div style="text-align: center; margin-top: 32px;">
        <el-button @click="$router.push('/')" type="primary" plain>
          <el-icon><Back /></el-icon>
          返回首页
        </el-button>
      </div>
    </div>

    <el-empty v-else description="新闻不存在" />
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useNewsStore } from '@/store'

const route = useRoute()
const router = useRouter()
const newsStore = useNewsStore()

const prevNews = ref(null)
const nextNews = ref(null)

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

const goNews = (id) => {
  router.push(`/news/${id}`)
}

onMounted(async () => {
  await newsStore.fetchNewsDetail(route.params.id)
})
</script>

<style scoped>
.news-detail-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 24px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.news-detail-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 16px;
  color: #1a1a1a;
}

.news-detail-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  color: #999;
  font-size: 14px;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #eee;
  flex-wrap: wrap;
}

.news-detail-content {
  font-size: 16px;
  line-height: 1.8;
  color: #333;
}

.news-detail-content :deep(img) {
  max-width: 100%;
  border-radius: 4px;
  margin: 16px 0;
}

.news-navigation {
  display: flex;
  justify-content: space-between;
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}
</style>
