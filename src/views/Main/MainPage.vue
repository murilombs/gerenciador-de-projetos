<script setup lang="ts">
import NoneCourse from '@/components/NoneCourse/NoneCourse.vue'
import ProjectGaleryComponent from '@/components/ProjectGalery/ProjectGalery.component.vue'
import { useCourseStore } from '@/store'
const store = useCourseStore()
</script>

<template>
  <main>
    <NoneCourse v-if="store.getListLength == 0" />
    <ProjectGaleryComponent v-else />
  </main>
</template>
