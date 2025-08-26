import { createRouter, createWebHistory,  } from 'vue-router';
import Welcome from '@/views/welcome/welcome.vue';
import Home from '@/views/home/home.vue';
const routes: any[] = [
  {
    path: '/',
    name: 'welcome',
    component: Welcome
  },
  {
    path: '/layout',
    name: 'layout',
    component: Home
  }
  
  // 这里可以继续添加其他页面路由
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

