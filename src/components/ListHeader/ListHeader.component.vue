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
        density="compact"
      ></v-switch>

      <v-select
        class="custom-select"
        v-model="sortBy"
        :items="sortOptions"
        item-title="title"
        item-value="value"
        variant="outlined"
        hide-details
        density="compact"
        menu-icon="mdi-chevron-down"
      ></v-select>

      <NewProjectBtnComponent />
    </div>
  </div>
</template>

<style scoped>
.listHeader-container {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  min-height: 40px;
}

.projects-counter {
  font-weight: 600;
  font-size: 24px;
  color: #1f1283;
  display: flex;
  align-items: center;
}

.galery-controlers {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 16px;
}

:deep(.custom-switch) {
  margin-top: 0;
}

:deep(.custom-select) {
  min-width: 220px;
}

:deep(.v-input__control) {
  display: flex;
  align-items: center;
}

:deep(.custom-select .v-field__input) {
  min-height: 40px !important;
  padding-top: 0;
  padding-bottom: 0;
  display: flex;
  align-items: center;
}

:deep(.custom-switch .v-selection-control) {
  min-height: 40px;
}
</style>
