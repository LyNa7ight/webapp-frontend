<template>
  <div class="page-container">
    <el-card class="admin-card">
      <template #header>
        <div class="admin-header">
          <h2>后台管理</h2>
          <div v-if="isLoggedIn">
            <el-button type="danger" plain @click="logout">
              <el-icon><SwitchButton /></el-icon>
              退出登录
            </el-button>
          </div>
        </div>
      </template>

      <!-- 登录表单 -->
      <div v-if="!isLoggedIn" class="login-form">
        <el-form :model="loginForm" label-width="80px" @keyup.enter="handleLogin">
          <el-form-item label="用户名">
            <el-input v-model="loginForm.username" placeholder="请输入管理员用户名" />
          </el-form-item>
          <el-form-item label="密码">
            <el-input
              v-model="loginForm.password"
              type="password"
              show-password
              placeholder="请输入密码"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleLogin" :loading="isLogging">
              登录
            </el-button>
          </el-form-item>
        </el-form>
      </div>

      <!-- 管理面板 -->
      <div v-else>
        <el-tabs v-model="activeTab">
          <!-- 新闻管理 -->
          <el-tab-pane label="新闻管理" name="news">
            <div style="margin-bottom: 16px;">
              <el-button type="primary" @click="showCreateDialog = true">
                <el-icon><Plus /></el-icon>
                发布新闻
              </el-button>
            </div>

            <el-table :data="newsStore.newsList" stripe style="width: 100%">
              <el-table-column prop="id" label="ID" width="60" />
              <el-table-column prop="title" label="标题" min-width="200" show-overflow-tooltip />
              <el-table-column prop="category_name" label="分类" width="100" />
              <el-table-column prop="created_at" label="发布时间" width="170">
                <template #default="{ row }">
                  {{ formatDate(row.created_at) }}
                </template>
              </el-table-column>
              <el-table-column prop="view_count" label="阅读" width="70" />
              <el-table-column label="操作" width="150" fixed="right">
                <template #default="{ row }">
                  <el-button size="small" @click="editNews(row)">编辑</el-button>
                  <el-button size="small" type="danger" @click="deleteNews(row.id)">
                    删除
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>

          <!-- 系统配置（核心：后端动态配置前端内容） -->
          <el-tab-pane label="系统配置" name="config">
            <p class="config-tip">
              <el-icon><InfoFilled /></el-icon>
              <strong>系统亮点：</strong>修改以下配置后，前端页面内容会自动更新。
            </p>
            <el-form :model="configForm" label-width="120px">
              <el-form-item label="站点标题">
                <el-input v-model="configForm.site_title" placeholder="例如：校园新闻网" />
              </el-form-item>
              <el-form-item label="站点标语">
                <el-input v-model="configForm.slogan" placeholder="例如：传递校园最新动态" />
              </el-form-item>
              <el-form-item label="轮播配置">
                <div
                  v-for="(banner, index) in configForm.banners"
                  :key="index"
                  class="banner-editor"
                >
                  <el-card shadow="never" class="banner-card">
                    <div style="display: flex; gap: 12px; align-items: flex-start;">
                      <el-image
                        v-if="banner.image_url"
                        :src="banner.image_url"
                        fit="cover"
                        style="width: 120px; height: 70px; border-radius: 4px; flex-shrink: 0;"
                      />
                      <div style="flex: 1;">
                        <el-input v-model="banner.title" placeholder="轮播标题" style="margin-bottom: 8px;" />
                        <el-input v-model="banner.description" placeholder="轮播描述" style="margin-bottom: 8px;" />
                        <el-input v-model="banner.image_url" placeholder="图片链接 (输入URL)" />
                      </div>
                      <el-button
                        type="danger"
                        :icon="Delete"
                        circle
                        size="small"
                        @click="removeBanner(index)"
                      />
                    </div>
                  </el-card>
                </div>
                <el-button type="primary" plain @click="addBanner">
                  <el-icon><Plus /></el-icon>
                  添加轮播项
                </el-button>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="saveConfig" :loading="isSaving">
                  保存配置
                </el-button>
              </el-form-item>
            </el-form>
          </el-tab-pane>
        </el-tabs>
      </div>
    </el-card>

    <!-- 创建/编辑新闻对话框 -->
    <el-dialog
      v-model="showCreateDialog"
      :title="isEditing ? '编辑新闻' : '发布新闻'"
      width="660px"
    >
      <el-form :model="newsForm" label-width="80px">
        <el-form-item label="标题">
          <el-input v-model="newsForm.title" placeholder="请输入新闻标题" />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="newsForm.category" placeholder="选择分类">
            <el-option
              v-for="cat in newsStore.categories"
              :key="cat.id"
              :label="cat.name"
              :value="cat.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="封面图">
          <el-input v-model="newsForm.cover_image" placeholder="封面图片URL（可选）" />
        </el-form-item>
        <el-form-item label="摘要">
          <el-input v-model="newsForm.summary" type="textarea" :rows="3" placeholder="摘要（可选）" />
        </el-form-item>
        <el-form-item label="正文">
          <el-input
            v-model="newsForm.content"
            type="textarea"
            :rows="10"
            placeholder="输入正文内容，支持 HTML 格式"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showCreateDialog = false">取消</el-button>
        <el-button type="primary" @click="submitNews" :loading="isSubmitting">
          {{ isEditing ? '保存修改' : '发布' }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useNewsStore } from '@/store'
import { useConfigStore } from '@/store'
import {
  adminLogin,
  adminCreateNews,
  adminUpdateNews,
  adminDeleteNews,
  adminUpdateConfig
} from '@/api'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()
const newsStore = useNewsStore()
const configStore = useConfigStore()

const isLoggedIn = ref(false)
const isLogging = ref(false)
const isSubmitting = ref(false)
const isSaving = ref(false)
const isEditing = ref(false)
const editingId = ref(null)
const showCreateDialog = ref(false)
const activeTab = ref('news')

const loginForm = reactive({
  username: '',
  password: ''
})

const newsForm = reactive({
  title: '',
  category: null,
  cover_image: '',
  summary: '',
  content: ''
})

const configForm = reactive({
  site_title: '',
  slogan: '',
  banners: []
})

const handleLogin = async () => {
  if (!loginForm.username || !loginForm.password) {
    ElMessage.warning('请输入用户名和密码')
    return
  }
  isLogging.value = true
  try {
    const res = await adminLogin(loginForm)
    localStorage.setItem('token', res.token || 'logged_in')
    isLoggedIn.value = true
    ElMessage.success('登录成功')
    initAdmin()
  } catch (e) {
    ElMessage.error('登录失败，用户名或密码错误')
  } finally {
    isLogging.value = false
  }
}

const logout = () => {
  localStorage.removeItem('token')
  isLoggedIn.value = false
  ElMessage.success('已退出登录')
}

const initAdmin = async () => {
  newsStore.fetchNewsList({ page_size: 100 })
  newsStore.fetchCategories()
  initConfigForm()
}

const initConfigForm = () => {
  configForm.site_title = configStore.siteTitle
  configForm.slogan = configStore.slogan
  configForm.banners = configStore.bannerItems.length > 0
    ? configStore.bannerItems.map(b => ({ ...b }))
    : []
}

const addBanner = () => {
  configForm.banners.push({
    title: '',
    description: '',
    image_url: 'https://picsum.photos/1200/400?random=' + Date.now()
  })
}

const removeBanner = (index) => {
  configForm.banners.splice(index, 1)
}

const saveConfig = async () => {
  isSaving.value = true
  try {
    await adminUpdateConfig(configForm)
    await configStore.fetchConfig()
    ElMessage.success('配置保存成功！前端页面已自动更新 ✅')
  } catch (e) {
    ElMessage.error('保存失败')
  } finally {
    isSaving.value = false
  }
}

const editNews = (row) => {
  isEditing.value = true
  editingId.value = row.id
  Object.assign(newsForm, {
    title: row.title,
    category: row.category || null,
    cover_image: row.cover_image || '',
    summary: row.summary || '',
    content: row.content || ''
  })
  showCreateDialog.value = true
}

const submitNews = async () => {
  if (!newsForm.title) {
    ElMessage.warning('请输入标题')
    return
  }
  isSubmitting.value = true
  try {
    if (isEditing.value) {
      await adminUpdateNews(editingId.value, newsForm)
      ElMessage.success('编辑成功')
    } else {
      await adminCreateNews(newsForm)
      ElMessage.success('发布成功')
    }
    showCreateDialog.value = false
    resetNewsForm()
    newsStore.fetchNewsList({ page_size: 100 })
  } catch (e) {
    ElMessage.error(isEditing.value ? '编辑失败' : '发布失败')
  } finally {
    isSubmitting.value = false
  }
}

const deleteNews = async (id) => {
  try {
    await ElMessageBox.confirm('确定删除该新闻吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await adminDeleteNews(id)
    ElMessage.success('删除成功')
    newsStore.fetchNewsList({ page_size: 100 })
  } catch (e) {
    // 取消删除不做操作
  }
}

const resetNewsForm = () => {
  isEditing.value = false
  editingId.value = null
  newsForm.title = ''
  newsForm.category = null
  newsForm.cover_image = ''
  newsForm.summary = ''
  newsForm.content = ''
}

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

onMounted(() => {
  const token = localStorage.getItem('token')
  if (token) {
    isLoggedIn.value = true
    initAdmin()
  }
})
</script>

<style scoped>
.admin-card {
  max-width: 1000px;
  margin: 0 auto;
}

.login-form {
  max-width: 400px;
  margin: 0 auto;
  padding: 20px 0;
}

.config-tip {
  background: #ecf5ff;
  padding: 12px 16px;
  border-radius: 6px;
  color: #409eff;
  font-size: 14px;
  margin-bottom: 20px;
}

.banner-editor {
  margin-bottom: 12px;
}

.banner-card {
  border: 1px solid #dcdfe6;
}
</style>
