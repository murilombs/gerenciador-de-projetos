<script setup lang="ts">
import { useCourseStore } from '@/store'
import DisplayCardComponent from '../DisplayCard/DisplayCard.component.vue'
import ListHeaderComponent from '../ListHeader/ListHeader.component.vue'
import { computed, ref } from 'vue'
import type { ICourse } from '@/interfaces/course'
import DeleteModalComponent from '../DeleteModal/DeleteModal.component.vue'

const store = useCourseStore()

const showModal = ref(false)
const projectToDelete = ref<ICourse | null>(null)

function openDeleteModal(project: ICourse) {
  projectToDelete.value = project
  showModal.value = true
}

function handleFavorite(project: ICourse) {
  if (project.id) {
    store.likeOrDisplike(project.id)
  }
}

function handleConfirmDelete() {
  if (projectToDelete.value && projectToDelete.value.id != null) {
    store.deleteProject(projectToDelete.value.id)
    projectToDelete.value = null
    showModal.value = false
  }
}

const showFavoritesOnly = ref(false)
const activeSort = ref('alfabetica')

const list = computed(() => {
  let projects = [...store.getProjectsByName]

  if (showFavoritesOnly.value) {
    projects = projects.filter((p) => p.favorite)
  }

  const now = Date.now()

  return projects.sort((a, b) => {
    if (activeSort.value === 'alfabetica') {
      return a.name.localeCompare(b.name)
    }

    if (activeSort.value === 'recentes') {
      const difA = Math.abs(new Date(a.start_date).getTime() - now)
      const difB = Math.abs(new Date(b.start_date).getTime() - now)
      return difA - difB
    }

    if (activeSort.value === 'prazo') {
      const difA = Math.abs(new Date(a.end_date).getTime() - now)
      const difB = Math.abs(new Date(b.end_date).getTime() - now)
      return difA - difB
    }
    return 0
  })
})
</script>

<template>
  <div class="page">
    <ListHeaderComponent v-model:only-favorites="showFavoritesOnly" v-model:sort-by="activeSort" />
    <section class="cards-grid">
      <DisplayCardComponent
        v-for="(project, index) in list"
        :key="index"
        :item="project"
        @remove="openDeleteModal"
        @toggle-favorite="handleFavorite"
      />
      <DeleteModalComponent
        v-model:modal-value="showModal"
        :project-name="projectToDelete?.name"
        @confirm="handleConfirmDelete"
      />
    </section>
  </div>
</template>

<style scoped>
.cards-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr); /* max 5 */
  gap: 16px;
  margin-top: 24px;
}
</style>
