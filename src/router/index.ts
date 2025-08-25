import { createRouter, createWebHistory,  } from 'vue-router';
import Welcome from '@/views/welcome/welcome.vue';

const routes: any[] = [
  {
    path: '/',
    name: 'welcome',
    component: Welcome
  },
  
  // 这里可以继续添加其他页面路由
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

