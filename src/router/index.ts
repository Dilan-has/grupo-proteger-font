import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '@/modules/pages/principal/Home.vue'

export const router = createRouter({
  history: createWebHashHistory(import.meta.url),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
      // Login público, no requiere auth
    },
    {
      path: '/affiliates',
      name: 'affiliates',
      component: () => import('@/modules/pages/principal/Search_affiliate.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/clients',
      name: 'clients',
      component: () => import('@/modules/pages/principal/Search_client.vue'),
      meta: { requiresAuth: true }
    }
  ]
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const requiresAuth = to.meta.requiresAuth

  if (requiresAuth && !token) {
    return next({ name: 'home' }) 
  }

  next()
})
