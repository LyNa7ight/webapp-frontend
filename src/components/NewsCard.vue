<template>
  <el-card class="news-card" shadow="hover" @click="goDetail">
    <div class="card-content">
      <div class="card-image" v-if="news.cover_image">
        <el-image
          :src="news.cover_image"
          fit="cover"
          style="width: 200px; height: 140px; border-radius: 4px;"
        />
      </div>
      <div class="card-text" :class="{ 'no-image': !news.cover_image }">
        <h3 class="card-title">{{ news.title }}</h3>
        <p class="card-summary">{{ news.summary || truncate(news.content, 120) }}</p>
        <div class="card-meta">
          <span class="card-category" v-if="news.category_name">
            <el-tag size="small" type="primary">{{ news.category_name }}</el-tag>
          </span>
          <span class="card-date">
            <el-icon><Clock /></el-icon>
            {{ formatDate(news.created_at) }}
          </span>
          <span class="card-views">
            <el-icon><View /></el-icon>
            {{ news.view_count || 0 }}
          </span>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  news: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const goDetail = () => {
  router.push(`/news/${props.news.id}`)
}

const truncate = (text, maxLen) => {
  if (!text) return ''
  return text.length > maxLen ? text.substring(0, maxLen) + '...' : text
}

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
</script>

<style scoped>
.news-card {
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
  margin-bottom: 16px;
}

.news-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.card-content {
  display: flex;
  gap: 16px;
}

.card-image {
  flex-shrink: 0;
}

.card-text {
  flex: 1;
  min-width: 0;
}

.card-text.no-image {
  width: 100%;
}

.card-title {
  margin: 0 0 8px;
  font-size: 18px;
  color: #303133;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-summary {
  margin: 0 0 12px;
  font-size: 14px;
  color: #606266;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: #909399;
}

.card-meta .el-icon {
  margin-right: 2px;
  vertical-align: middle;
}
</style>
