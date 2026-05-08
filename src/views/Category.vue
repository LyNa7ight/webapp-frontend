<template>
  <div class="page-container">
    <div class="category-header">
      <h2>{{ categoryName }}</h2>
    </div>

    <div v-loading="newsStore.isLoading" class="news-list-container">
      <NewsCard
        v-for="item in newsStore.newsList"
        :key="item.id"
        :news="item"
      />
    </div>

    <el-empty
      v-if="!newsStore.isLoading && newsStore.newsList.length === 0"
      description="该分类暂无新闻"
    />

    <div class="pagination-container" v-if="newsStore.total > pageSize">
      <el-pagination
        background
        layout="prev, pager, next"
        :total="newsStore.total"
        :page-size="pageSize"
        :current-page="currentPage"
        @current-change="handlePageChange"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import NewsCard from '@/components/NewsCard.vue'
import { useNewsStore } from '@/store'

const route = useRoute()
const newsStore = useNewsStore()

const currentPage = ref(1)
const pageSize = ref(12)
const categoryName = ref('分类')

const fetchCategoryNews = () => {
  const categoryId = route.params.id
  const cat = newsStore.categories.find(c => c.id == categoryId)
  categoryName.value = cat ? cat.name : '分类'
  newsStore.fetchNewsList({
    category: categoryId,
    page: currentPage.value,
    page_size: pageSize.value
  })
}

const handlePageChange = (page) => {
  currentPage.value = page
  fetchCategoryNews()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  if (newsStore.categories.length === 0) {
    newsStore.fetchCategories().then(fetchCategoryNews)
  } else {
    fetchCategoryNews()
  }
})

watch(() => route.params.id, () => {
  currentPage.value = 1
  fetchCategoryNews()
})
</script>

<style scoped>
.category-header {
  margin-bottom: 24px;
}

.category-header h2 {
  font-size: 22px;
  color: #303133;
  margin: 0;
  padding-left: 12px;
  border-left: 4px solid #409eff;
}

.news-list-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 16px;
  min-height: 200px;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}
</style>
