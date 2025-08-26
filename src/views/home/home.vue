<script setup lang="ts">
// 导入所需资源
import { ref } from 'vue';

// 模拟博客文章数据
const blogPosts = [
  {
    id: 1,
    title: "cesium的点，线，面基础",
    date: "2024-09-29",
    category: "3D",
    excerpt: "Cesium 是一个开源的 JavaScript 库，专门用于创建世界级的三维地球和地图可视化应用。它提供了强大的工具和功能，使开发者能够轻松地在浏览器中展示高分辨率的地形、影像以及三维模型...",
    image: "https://picsum.photos/400/200?random=1", // 图片路径留空
    shares: 7
  },
  {
    id: 1,
    title: "cesium的点，线，面基础",
    date: "2024-09-29",
    category: "3D",
    excerpt: "Cesium 是一个开源的 JavaScript 库，专门用于创建世界级的三维地球和地图可视化应用。它提供了强大的工具和功能，使开发者能够轻松地在浏览器中展示高分辨率的地形、影像以及三维模型...",
    image: "https://picsum.photos/400/200?random=1", // 图片路径留空
    shares: 7
  },
  {
    id: 1,
    title: "cesium的点，线，面基础",
    date: "2024-09-29",
    category: "3D",
    excerpt: "Cesium 是一个开源的 JavaScript 库，专门用于创建世界级的三维地球和地图可视化应用。它提供了强大的工具和功能，使开发者能够轻松地在浏览器中展示高分辨率的地形、影像以及三维模型...",
    image: "https://picsum.photos/400/200?random=1", // 图片路径留空
    shares: 7
  }
];
</script>

<template>
  <div class="blog-container">
    <!-- 左侧导航栏 -->
    <nav class="sidebar">
      <div class="logo">
        <div class="logo-icon">驰</div>
      </div>
      <ul class="nav-links">
        <li><a href="#" class="active">活动</a></li>
        <li><a href="#">技术</a></li>
        <li><a href="#">论坛</a></li>
        <li><a href="#">生活分享</a></li>
        <li><a href="#">ai小说</a></li>
      </ul>
    </nav>

    <!-- 主内容区 -->
    <main class="content">
      <!-- 大图展示区 -->
      <div class="featured-image">
        <img :src="'https://picsum.photos/400/200?random=2'" alt="Featured content" class="placeholder-image">
        <div class="featured-overlay">
          <div class="featured-text">cesium的基础知识讲解</div>
        </div>
      </div>

      <!-- 博客文章网格 -->
      <div class="blog-grid">
        <div class="blog-posts">
          <div v-for="post in blogPosts" :key="post.id" class="blog-post">
            <div class="blog-post-left">
                <div class="post-image">
                    <img :src="post.image" alt="Post thumbnail" class="placeholder-image">
                </div>
                <div class="post-content">
                    <div class="post-date">{{ post.date }}</div>
                    <h2 class="post-title">{{ post.title }}</h2>
                    <p class="post-excerpt">{{ post.excerpt }}</p>
                    <button class="view-post-btn">VIEW POST</button>
                </div>
            </div>
            <div class="blog-post-right">
                <button class="info-btn">相关标签</button>
                <div class="bind-link-label">
                    <span class="el-tag el-tag--primary">JavaScript</span>
                    <span class="el-tag el-tag--success">Vue 3</span>
                    <span class="el-tag el-tag--info">TypeScript</span>
                    <span class="el-tag el-tag--warning">Vite</span>
                    <span class="el-tag el-tag--danger">前端开发</span>
                    <span class="el-tag">Cesium</span>
                    <span class="el-tag">3D可视化</span>
                </div>
                <button class="info-btn">VIEW POST</button>
                <div class="info-footer">
                    <span class="info-category">poured by: Mammoth</span>
                    <span class="info-tag">类别: {{ post.category }}</span>
                    <span class="info-tag">观看数: 4</span>
                    <div class="share-buttons">
                        <span>分享:</span>
                        <span class="share-count">{{ post.shares }}</span>
                        <span class="share-icon">+</span>
                    </div>
                </div>
                <button class="info-btn">相关文章</button>
                <div class="airticle-list-link">
                     <div class="hot-news-list">
                        <div class="hot-news-item">
                            <span class="hot-news-rank">1</span>
                            <span class="hot-news-title">习近平会见俄罗斯国家杜马主席</span>
                            <span class="hot-news-tag">热</span>
                        </div>
                        <div class="hot-news-item">
                            <span class="hot-news-rank">2</span>
                            <span class="hot-news-title">中方回应日本呼吁"不参加九三阅兵"</span>
                            <span class="hot-news-tag">热</span>
                        </div>
                        <div class="hot-news-item">
                            <span class="hot-news-rank">3</span>
                            <span class="hot-news-title">美国退款没到账？全民开始"查账"</span>
                            <span class="hot-news-tag">热</span>
                        </div>
                        <div class="hot-news-item">
                            <span class="hot-news-rank">4</span>
                            <span class="hot-news-title">托举大国重器的火箭军来了</span>
                        </div>
                        <div class="hot-news-item">
                            <span class="hot-news-rank">5</span>
                            <span class="hot-news-title">中方回应美威胁对华征收200%关税</span>
                        </div>
                        <div class="hot-news-item">
                            <span class="hot-news-rank">6</span>
                            <span class="hot-news-title">浙江一酒店内现千年古墓</span>
                            <span class="hot-news-tag">热</span>
                        </div>
                        <div class="hot-news-item">
                            <span class="hot-news-rank">7</span>
                            <span class="hot-news-title">独居女生深夜开锁被索要2410元</span>
                        </div>
                        <div class="hot-news-item">
                            <span class="hot-news-rank">8</span>
                            <span class="hot-news-title">中方回应"特朗普希望尽快访华"</span>
                        </div>
                     </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- 页脚 -->
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-left">
          <p></p>
        </div>
        <div class="footer-right">
          <ul class="social-links">
            <li><a href="#">VIDEO</a></li>
            <li><a href="#">FACEBOOK</a></li>
            <li><a href="#">INSTAGRAM</a></li>
            <li><a href="#">YOUTUBE</a></li>
            <li><a href="#">TWITTER</a></li>
          </ul>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* 全局样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 容器样式 */
.blog-container {
  display: flex;
  min-height: 100vh;
  overflow: hidden;
}

/* 左侧导航样式 */
.sidebar {
  width: 250px;
  background-color: #333;
  color: white;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: fixed;
  height: 100vh;
  box-sizing: border-box;
}

.logo {
  margin-bottom: 50px;
}

.logo-icon {
  width: 80px;
  height: 80px;
  background-color: white;
  color: #333;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  font-weight: bold;
}

.nav-links {
  list-style: none;
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 100%;
  box-sizing: border-box;
  padding-left: 20px;
}

.nav-links li {
  margin-bottom: 20px;
}

.nav-links a {
  color: #aaa;
  text-decoration: none;
  font-size: 14px;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: color 0.3s;
}

.nav-links a:hover,
.nav-links a.active {
  color: white;
}

/* 主内容区样式 */
.content {
    padding-left: 250px;
    width: 100vw;
    overflow-y: scroll;
    overflow-x: hidden;
    height: calc(100vh - 64px);
    background-color: #f4e04d;
}

.featured-image {
  position: relative;
  height: 400px;
  overflow: hidden;
}

.placeholder-image {
  width: 100%;
  height: 100%;
  background-color: #222;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
}

.featured-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 40px;
  background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
}

.featured-text {
  color: white;
  font-size: 48px;
  font-weight: bold;
  text-transform: uppercase;
}

/* 博客网格布局 */
.blog-grid {
  display: flex;
  gap: 20px;
  padding: 20px;
  align-items: stretch;
}

.blog-posts {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.blog-post {
  margin-bottom: 20px;
  overflow: hidden;
  display: flex;
}
.blog-post-left{
    flex: 1;
    background-color: white;
  box-shadow: 0 0 10px rgba(0,0,0,0.1);
}
.blog-post:last-child{
    margin-bottom: 0px !important;
}
.post-image {
  height: 300px;
  overflow: hidden;
}

.post-content {
  padding: 20px;
}

.post-date {
  color: #888;
  font-size: 12px;
  margin-bottom: 10px;
}

.post-title {
  font-size: 24px;
  margin-bottom: 10px;
}

.post-excerpt {
  color: #666;
  margin-bottom: 20px;
  line-height: 1.6;
}

.view-post-btn {
  background: none;
  border: 1px solid #333;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
}

.view-post-btn:hover {
  background-color: #333;
  color: white;
}

/* 右侧信息栏 */
.sidebar-info {
  width: 300px;
}
.blog-post-right{
    width: 300px;
    margin-left: 20px;  
    background-color: #fff;
    padding: 20px;
    box-shadow: 0 0 10px rgba(0,0,0,0.1);
}
.info-card {
  background-color: white;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 0 10px rgba(0,0,0,0.1);
}

.info-header {
  margin-bottom: 10px;
}

.info-date {
  color: #888;
  font-size: 12px;
}

.info-title {
  font-size: 18px;
  margin-bottom: 10px;
}

.info-excerpt {
  color: #666;
  font-size: 14px;
  margin-bottom: 15px;
  line-height: 1.5;
}

.info-btn {
  background: none;
  border: none;
  color: #0077FF;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  padding: 0;
  margin-bottom: 15px;
}

.info-footer {
  font-size: 12px;
  color: #888;
  margin-bottom: 20px;
}

.info-category,
.info-tag {
  display: block;
  margin-bottom: 5px;
}

.share-buttons {
  display: flex;
  align-items: center;
  gap: 10px;
}

.share-count {
  font-weight: bold;
}

.share-icon {
  background-color: #333;
  color: white;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

/* 页脚样式 */
.footer {
  background-color: #333;
  color: white;
  padding: 20px 40px;
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;

}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer-left {
  font-size: 12px;
}

.social-links {
  list-style: none;
  display: flex;
  gap: 20px;
}

.social-links a {
  color: white;
  text-decoration: none;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .blog-container {
    flex-direction: column;
  }
  
  .sidebar {
    width: 100%;
    height: auto;
    position: relative;
    padding: 20px;
  }
  
  .content,
  .footer {
    margin-left: 0;
    width: 100%;
    
  }
  
  .blog-grid {
    flex-direction: column;
    padding: 20px;
  }
  
  .sidebar-info {
    width: 100%;
    display: flex; /* 添加这行使右侧信息栏占满高度 */
    flex-direction: column; /* 垂直排列信息卡片 */
  }
}

/* 百度热榜样式 */
.airticle-list-link {
    border-top: 1px solid #f0f0f0;
    padding-top: 10px;
}

.hot-news-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.hot-news-item {
    display: flex;
    align-items: center;
    padding: 5px 0;
    cursor: pointer;
    transition: background-color 0.2s;
}

.hot-news-item:hover {
    background-color: #f5f5f5;
}

.hot-news-rank {
    width: 20px;
    height: 20px;
    background-color: #eee;
    color: #666;
    border-radius: 3px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: bold;
    margin-right: 10px;
    flex-shrink: 0;
}

.hot-news-item:nth-child(1) .hot-news-rank,
.hot-news-item:nth-child(2) .hot-news-rank,
.hot-news-item:nth-child(3) .hot-news-rank {
    background-color: #e74c3c;
    color: white;
}

.hot-news-title {
    flex: 1;
    font-size: 13px;
    color: #333;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.hot-news-tag {
    background-color: #ff6b6b;
    color: white;
    font-size: 10px;
    padding: 2px 4px;
    border-radius: 2px;
    margin-left: 5px;
    flex-shrink: 0;
}


.bind-link-label {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 10px 0;
}

.el-tag {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 24px;
    padding: 0 10px;
    font-size: 12px;
    line-height: 1;
    border-radius: 4px;
    background-color: #f4f4f5;
    color: #606266;
    transition: all 0.3s;
    cursor: pointer;
}

.el-tag:hover {
    opacity: 0.8;
}

/* 不同类型标签的颜色 */
.el-tag--primary {
    background-color: #409eff;
    color: white;
}

.el-tag--success {
    background-color: #67c23a;
    color: white;
}

.el-tag--warning {
    background-color: #e6a23c;
    color: white;
}

.el-tag--danger {
    background-color: #f56c6c;
    color: white;
}

.el-tag--info {
    background-color: #909399;
    color: white;
}
</style>