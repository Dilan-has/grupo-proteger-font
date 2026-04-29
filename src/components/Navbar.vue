<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { computed } from 'vue'

const router = useRouter()
const route = useRoute()

function logout() {
  localStorage.removeItem('token')
  router.push({ name: 'home' })
}

const isLoggedIn = computed(() => !!localStorage.getItem('token'))
</script>

<template>
  <aside v-if="isLoggedIn" class="sidebar">
    <div class="sidebar-header">
      <div class="brand-icon">GP</div>
      <span class="brand-text">Grupo Proteger</span>
    </div>
    
    <nav class="sidebar-nav">
      <RouterLink to="/" class="nav-item" :class="{ active: route.name === 'home' }">
        <i class="bi bi-grid-1x2-fill nav-icon"></i>
        <span class="nav-text">Dashboard</span>
      </RouterLink>
      
      <RouterLink to="/affiliates" class="nav-item" :class="{ active: route.name === 'affiliates' }">
        <i class="bi bi-person-badge-fill nav-icon"></i>
        <span class="nav-text">Afiliados</span>
      </RouterLink>
      
      <RouterLink to="/clients" class="nav-item" :class="{ active: route.name === 'clients' }">
        <i class="bi bi-building-fill nav-icon"></i>
        <span class="nav-text">Clientes</span>
      </RouterLink>
    </nav>

    <div class="sidebar-footer">
      <button class="nav-item logout-btn" @click="logout">
        <i class="bi bi-box-arrow-right nav-icon"></i>
        <span class="nav-text">Cerrar Sesión</span>
      </button>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 72px;
  background-color: #ffffff;
  border-right: 1px solid #e1e2e4;
  display: flex;
  flex-direction: column;
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  z-index: 1000;
  font-family: 'Inter', sans-serif;
}

.sidebar:hover {
  width: 240px;
  box-shadow: 4px 0 16px rgba(0, 82, 204, 0.08);
}

.sidebar-header {
  height: 72px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-bottom: 1px solid #f3f4f6;
  white-space: nowrap;
}

.brand-icon {
  width: 40px;
  min-width: 40px;
  height: 40px;
  background-color: #0c56d0;
  color: white;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 16px;
  margin-right: 16px;
}

.brand-text {
  font-weight: 700;
  font-size: 16px;
  color: #191c1e;
  opacity: 0;
  transition: opacity 0.2s;
}

.sidebar:hover .brand-text {
  opacity: 1;
}

.sidebar-nav {
  flex: 1;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-item {
  display: flex;
  align-items: center;
  height: 48px;
  padding: 0 24px;
  color: #434654;
  text-decoration: none;
  white-space: nowrap;
  position: relative;
  transition: background-color 0.2s, color 0.2s;
  background: transparent;
  border: none;
  width: 100%;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
}

.nav-item:hover {
  background-color: #f3f4f6;
  color: #191c1e;
}

.nav-item.active {
  color: #0052cc;
  background-color: #e8f0fe;
  font-weight: 500;
}

.nav-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 8px;
  bottom: 8px;
  width: 4px;
  background-color: #0052cc;
  border-radius: 0 4px 4px 0;
}

.nav-icon {
  font-size: 20px;
  min-width: 24px;
  margin-right: 20px;
  display: flex;
  justify-content: center;
}

.nav-text {
  font-size: 14px;
  opacity: 0;
  transition: opacity 0.2s;
}

.sidebar:hover .nav-text {
  opacity: 1;
}

.sidebar-footer {
  padding: 16px 0;
  border-top: 1px solid #f3f4f6;
}

.logout-btn {
  color: #ba1a1a;
}
.logout-btn:hover {
  background-color: #fce8e6;
  color: #93000a;
}

/* Responsive Hide for Mobile */
@media (max-width: 768px) {
  .sidebar {
    width: 0;
    transform: translateX(-100%);
  }
}
</style>
