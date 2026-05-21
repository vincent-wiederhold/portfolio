import { createRouter, createWebHistory } from 'vue-router'
import indexview from '@/views/indexview.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'index',
      component: indexview,
    },
  ],
})

export default router
