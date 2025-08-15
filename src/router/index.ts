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
    },
    {
      path: '/edit_affiliate/:id',
      name: 'edit_affiliate',
      component: () => import('@/modules/pages/form/Edit_affiliate.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/edit_client/:id',
      name: 'edit_client',
      component: () => import('@/modules/pages/form/Edit_client.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/edit_credential/:id',
      name: 'edit_credential',
      component: () => import('@/modules/pages/form/Edit_credential.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/create_client',
      name: 'create_client',
      component: () => import('@/modules/pages/form/Create_client.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/create_affiliate',
      name: 'create_affiliate',
      component: () => import('@/modules/pages/form/Create_affiliate.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/create_credential/:id',
      name: 'create_credential',
      component: () => import('@/modules/pages/form/Create_credential.vue'),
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
