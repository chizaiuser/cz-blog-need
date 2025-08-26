<template>
  <div class="container">
    <!-- 左侧导航 -->
    <aside class="sidebar">
      <div class="logo">
        <img src="https://dummyimage.com/60x60/000/fff&text=MM" alt="logo" />
      </div>
      <nav>
        <ul>
          <li><a href="#">HOME</a></li>
          <li><a href="#">WORK</a></li>
          <li><a href="#">ABOUT</a></li>
          <li><a href="#">BLOG</a></li>
          <li><a href="#">CONTACT</a></li>
        </ul>
      </nav>
      <footer>
        <p>MAMMOTH MEDIA<br>123 SOME ST, NY, USA</p>
        <p>info@mammoth.com</p>
        <p>PH: 818.408.6532</p>
        <p class="copy">COPYRIGHT 2015 MAMMOTH MEDIA</p>
      </footer>
    </aside>

    <!-- 右侧内容 -->
    <main class="content">
      <div
        v-for="(post, index) in posts"
        :key="index"
        class="post"
      >
        <!-- 图片 -->
        <div class="post-image">
          <img :src="post.image" :alt="post.title" />
        </div>

        <!-- 文字 -->
        <div class="post-text">
          <div class="date">
            <span>{{ post.date }}</span>
          </div>
          <h2>{{ post.title }}</h2>
          <p>{{ post.description }}</p>
          <a href="#" class="view-post">VIEW POST</a>
        </div>

        <!-- 侧边信息 -->
        <div class="post-meta">
          <p><strong>posted by:</strong> {{ post.author }}</p>
          <p><strong>categories:</strong> {{ post.category }}</p>
          <p><strong>share:</strong>
            <a href="#">F</a> <a href="#">T</a>
          </p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
interface Post {
  date: string
  title: string
  description: string
  image: string
  author: string
  category: string
}

const posts: Post[] = [
  {
    date: "July 23, 2015",
    title: "Midnight Skitchin’",
    description: "Just one more random night... But this time it got late and we started itchin’ to skitch the lake...",
    image: "https://picsum.photos/400/200?random=1",
    author: "Mammoth",
    category: "Film"
  },
  {
    date: "July 7, 2015",
    title: "Five Years Of Mammoth Reel",
    description: "Mammoth turned five this year! And what a five years it’s been. To celebrate, here’s our brand new demo...",
    image: "https://picsum.photos/400/200?random=2",
    author: "Mammoth",
    category: "Film"
  },
  {
    date: "May 4, 2015",
    title: "Boulevard As Midnight",
    description: "Another late-night ride, with streets lit by the neon glow. Check out the new clip from our latest shoot.",
    image: "https://picsum.photos/400/200?random=3",
    author: "Mammoth",
    category: "Film"
  }
]
</script>

<style scoped>
.container {
  display: flex;
  min-height: 100vh;
  font-family: Arial, sans-serif;
}

/* 左边栏 */
.sidebar {
  width: 250px;
  background: #1c1c1c;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
}
.sidebar .logo img {
  width: 60px;
  margin-bottom: 20px;
}
.sidebar nav ul {
  list-style: none;
  padding: 0;
}
.sidebar nav ul li {
  margin: 15px 0;
}
.sidebar nav ul li a {
  color: white;
  text-decoration: none;
  font-weight: bold;
}
.sidebar footer {
  font-size: 12px;
  line-height: 1.5;
  margin-top: auto;
}
.sidebar footer .copy {
  margin-top: 10px;
  font-size: 10px;
  color: #aaa;
}

/* 内容区 */
.content {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.post {
  display: grid;
  grid-template-columns: 1fr 1fr 200px;
  border-bottom: 1px solid #ddd;
}
.post-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.post-text {
  padding: 20px;
}
.post-text h2 {
  margin: 10px 0;
  font-size: 20px;
}
.post-text p {
  font-size: 14px;
  color: #333;
}
.post-text .view-post {
  display: inline-block;
  margin-top: 10px;
  color: black;
  font-weight: bold;
  text-decoration: none;
}

/* 右侧meta */
.post-meta {
  background: #f4e04d;
  padding: 20px;
  font-size: 14px;
}
.post-meta a {
  margin-right: 8px;
  text-decoration: none;
  font-weight: bold;
  color: black;
}
</style>