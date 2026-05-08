<template>
  <el-header class="app-header">
    <div class="header-inner">
      <div class="header-left">
        <router-link to="/" class="site-title">
          <el-icon :size="24" color="#409eff"><School /></el-icon>
          <span>{{ configStore.siteTitle }}</span>
        </router-link>
      </div>
      <div class="header-center">
        <el-menu
          :default-active="activeMenu"
          mode="horizontal"
          router
          class="nav-menu"
        >
          <el-menu-item index="/">
            <el-icon><HomeFilled /></el-icon>
            首页
          </el-menu-item>
          <el-sub-menu index="categories">
            <template #title>
              <el-icon><FolderOpened /></el-icon>
              分类
            </template>
            <el-menu-item
              v-for="cat in newsStore.categories"
              :key="cat.id"
              :index="`/category/${cat.id}`"
            >
              {{ cat.name }}
            </el-menu-item>
          </el-sub-menu>
          <el-menu-item index="/admin">
            <el-icon><Setting /></el-icon>
            管理后台
          </el-menu-item>
        </el-menu>
      </div>
      <div class="header-right">
        <span class="slogan">{{ configStore.slogan }}</span>
      </div>
    </div>
  </el-header>
</template>

<script setup>
import { useConfigStore } from '@/store'
import { useNewsStore } from '@/store'
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const configStore = useConfigStore()
const newsStore = useNewsStore()
const route = useRoute()

const activeMenu = computed(() => route.path)

onMounted(() => {
  newsStore.fetchCategories()
})
</script>

<style scoped>
.app-header {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  padding: 0;
  height: 60px;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 20px;
}

.header-left {
  flex-shrink: 0;
}

.site-title {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  font-size: 18px;
  font-weight: 700;
  color: #303133;
  white-space: nowrap;
}

.header-center {
  flex: 1;
  display: flex;
  justify-content: center;
}

.nav-menu {
  border-bottom: none !important;
}

.header-right {
  flex-shrink: 0;
  color: #909399;
  font-size: 14px;
  white-space: nowrap;
}
</style>
