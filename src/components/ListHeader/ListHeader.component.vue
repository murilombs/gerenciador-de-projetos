<script setup lang="ts">
import { computed } from 'vue'
import NewProjectBtnComponent from '../newProjectBtn/newProjectBtn.component.vue'
import { useCourseStore } from '@/store'
const store = useCourseStore()

const projectsOnStore = computed(() => {
  return store.getListLength != 0
})
</script>

<template>
  <div class="listHeader-container">
    <div class="projects-counter">
      <span>Projetos {{ projectsOnStore ? `(${store.getListLength})` : '' }}</span>
    </div>
    <div class="galery-controlers">
      <input type="checkbox" />
      <span>Apenas Favoritos</span>
      <select>
        <!-- <option disabled value="">Please select one</option> -->
        <option>Ordem Alfabética</option>
        <option>Iniciados mais recentes</option>
        <option>Prazo mais proximo</option>
      </select>
      <NewProjectBtnComponent />
    </div>
  </div>
</template>

<style scoped>
.listHeader-container {
  height: 40px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

.projects-counter {
  font-weight: 600;
  font-size: 24px;
  color: #1f1283;
}

.projects-counter.p {
  font-weight: 400;
  font-size: 17px;
  color: #695ccd;
}

.galery-controlers {
  display: flex;
  flex-direction: row;
}
</style>
