<script setup lang="ts">
import { RouterView } from 'vue-router'
import GeneralHeader from './components/GeneralHeader/GeneralHeader.vue'
</script>

<template>
  <div class="app-layout">
    <header class="app-header">
      <GeneralHeader />
    </header>

    <main class="app-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  height: 80px;
  width: 100%;
  z-index: 1000;
}

.app-content {
  flex: 1;
  background-color: #f4f2ff;
  padding: 24px;
}
</style>
