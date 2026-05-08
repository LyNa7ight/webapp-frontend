# 校园新闻管理系统 - 前端

基于 **Vue 3 + Pinia + Element Plus + Vite** 的校园新闻管理平台前端。

## 功能特性

- **首页**：轮播图展示 + 新闻列表 + 分类筛选
- **新闻详情**：完整新闻内容阅读
- **分类浏览**：按分类查看新闻
- **后台管理**：新闻 CRUD + 系统配置管理
- **核心亮点**：管理员后台修改配置（站点标题、标语、轮播图），前端自动更新

## 快速启动

```bash
# 安装依赖
npm install

# 启动开发服务器（默认端口 3000，自动代理 /api 到后端 8000）
npm run dev

# 构建生产版本
npm run build
```

## 技术栈

| 技术 | 用途 |
|------|------|
| Vue 3 (Composition API) | 前端框架 |
| Vue Router 4 | 前端路由 |
| Pinia | 状态管理 |
| Element Plus | UI 组件库 |
| Axios | HTTP 请求 |
| Vite | 构建工具 |

## 项目结构

```
src/
├── api/          # API 接口封装
├── assets/       # 样式文件
├── components/   # 公共组件 (Header, Banner, Footer, NewsCard)
├── views/        # 页面 (Home, NewsDetail, Category, Admin)
├── router/       # 路由配置
├── store/        # Pinia 状态管理
├── App.vue       # 根组件
└── main.js       # 入口文件
```

## 部署

```bash
npm run build
```

将 `dist/` 目录部署到 GitHub Pages / Vercel / Netlify（记得配置 API 代理）。
