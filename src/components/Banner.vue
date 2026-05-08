<template>
  <el-carousel
    v-if="configStore.bannerItems.length > 0"
    class="banner-container"
    :interval="4000"
    type="card"
    height="380px"
    indicator-position="outside"
  >
    <el-carousel-item
      v-for="(banner, index) in configStore.bannerItems"
      :key="index"
    >
      <div
        class="banner-slide"
        :style="{ backgroundImage: `url(${banner.image_url})` }"
      >
        <div class="banner-overlay">
          <h2>{{ banner.title }}</h2>
          <p>{{ banner.description }}</p>
        </div>
      </div>
    </el-carousel-item>
  </el-carousel>
</template>

<script setup>
import { useConfigStore } from '@/store'

const configStore = useConfigStore()
</script>

<style scoped>
.banner-container {
  margin-bottom: 24px;
  border-radius: 8px;
  overflow: hidden;
}

.el-carousel__item {
  height: 380px;
}

.banner-slide {
  position: relative;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;
}

.banner-overlay {
  width: 100%;
  padding: 24px 32px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
  color: #fff;
}

.banner-overlay h2 {
  margin: 0 0 8px;
  font-size: 24px;
}

.banner-overlay p {
  margin: 0;
  font-size: 14px;
  opacity: 0.9;
}
</style>
