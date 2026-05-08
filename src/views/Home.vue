<template>
  <div class="page-container">
    <!-- 轮播图（后端可配置） -->
    <Banner />

    <!-- 分类快捷导航 -->
    <div class="category-nav" v-if="newsStore.categories.length > 0">
      <el-button
        :type="activeCategory === null ? 'primary' : 'default'"
        @click="filterByCategory(null)"
        round
        size="small"
      >
        全部
      </el-button>
      <el-button
        v-for="cat in newsStore.categories"
        :key="cat.id"
        :type="activeCategory === cat.id ? 'primary' : 'default'"
        @click="filterByCategory(cat.id)"
        round
        size="small"
      >
        {{ cat.name }}
      </el-button>
    </div>

    <!-- 新闻列表 -->
    <div v-loading="newsStore.isLoading" class="news-list-container">
      <NewsCard
        v-for="item in newsStore.newsList"
        :key="item.id"
        :news="item"
      />
    </div>

    <!-- 空状态 -->
    <el-empty
      v-if="!newsStore.isLoading && newsStore.newsList.length === 0"
      description="暂无新闻"
    />

    <!-- 分页 -->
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
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import Banner from '@/components/Banner.vue'
import NewsCard from '@/components/NewsCard.vue'
import { useNewsStore } from '@/store'

const newsStore = useNewsStore()
const route = useRoute()

const currentPage = ref(1)
const pageSize = ref(12)
const activeCategory = ref(null)

const fetchNews = () => {
  const params = {
    page: currentPage.value,
    page_size: pageSize.value
  }
  if (activeCategory.value) {
    params.category = activeCategory.value
  }
  newsStore.fetchNewsList(params)
}

const filterByCategory = (categoryId) => {
  activeCategory.value = categoryId
  currentPage.value = 1
  fetchNews()
}

const handlePageChange = (page) => {
  currentPage.value = page
  fetchNews()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  newsStore.fetchCategories()
  fetchNews()
})
</script>

<style scoped>
.category-nav {
  margin-bottom: 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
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
