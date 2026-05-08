<template>
  <el-footer class="app-footer">
    <div class="footer-inner">
      <p>© {{ year }} {{ configStore.siteTitle }} — 版权所有</p>
      <p class="footer-power">Powered by Vue.js + FastAPI</p>
    </div>
  </el-footer>
</template>

<script setup>
import { useConfigStore } from '@/store'

const configStore = useConfigStore()
const year = new Date().getFullYear()
</script>

<style scoped>
.app-footer {
  background: #304156;
  color: #bfcbd9;
  text-align: center;
  padding: 24px 20px;
  height: auto !important;
  margin-top: 40px;
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
}

.footer-inner p {
  margin: 4px 0;
  font-size: 14px;
}

.footer-power {
  font-size: 12px;
  opacity: 0.6;
}
</style>
