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
  <!-- <header>
    <GeneralHeader />
  </header>
  <div class="layout">
    <div class="background-base">
      <div class="content">
        <RouterView />
      </div>
    </div>
  </div> -->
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

/* header {
  width: 100%;
}

.layout {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.background-base {
  flex: 1;
  width: 100%;
  height: calc(100vh - 80px);
  background-color: #f4f2ff;
  display: flex;
  justify-content: center;
}

.content {
  width: 100%;
  padding: 24px;
} */
</style>
