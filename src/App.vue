<script setup lang="ts">
import Navbar from '@/components/Navbar.vue'
import { computed } from 'vue'

const isLoggedIn = computed(() => !!localStorage.getItem('token'))
</script>

<template>
  <div class="app-layout" :class="{ 'has-sidebar': isLoggedIn }">
    <Navbar />
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style>
/* Reset basic margin */
body {
  margin: 0;
  padding: 0;
}

.app-layout {
  display: flex;
  min-height: 100vh;
  width: 100%;
}

.main-content {
  flex: 1;
  width: 100%;
}

.has-sidebar .main-content {
  margin-left: 72px; /* collapsed sidebar width */
  width: calc(100% - 72px);
  transition: margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

@media (max-width: 768px) {
  .has-sidebar .main-content {
    margin-left: 0;
    width: 100%;
  }
}
</style>