<script setup lang="ts">
import { computed } from 'vue'
import NewProjectBtnComponent from '../newProjectBtn/newProjectBtn.component.vue'
import { useCourseStore } from '@/store'
const store = useCourseStore()

const onlyFavorites = defineModel<boolean>('onlyFavorites')
const sortBy = defineModel<string>('sortBy')

const sortOptions = [
  { title: 'Ordem Alfabética', value: 'alfabetica' },
  { title: 'Iniciados mais recentes', value: 'recentes' },
  { title: 'Prazo mais próximo', value: 'prazo' },
]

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
      <v-switch
        class="custom-switch"
        v-model="onlyFavorites"
        label="Apenas Favoritos"
        inset
        hide-details
      ></v-switch>
      <v-select
        class="custom-select"
        v-model="sortBy"
        :items="sortOptions"
        item-title="title"
        item-value="value"
        variant="outlined"
      >
      </v-select>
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
  align-items: center;
  gap: 16px;
  width: 45%;
}

:deep(.custom-switch .v-switch__track) {
  background-color: #53525d;
}

:deep(.custom-switch .v-selection-control--dirty .v-switch__track) {
  background-color: #ffb23d;
}

:deep(.custom-select .v-field) {
  height: 40px;
  border-radius: 8px;
}
</style>
