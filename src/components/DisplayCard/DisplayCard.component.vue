<script setup lang="ts">
import type { ICourse } from '@/interfaces/course'
import defaultImg from '@/assets/default-img.png'
import { useNavigation } from '@/services/useNavigation'
import { onMounted } from 'vue'
const { item } = defineProps<{ item: ICourse }>()
const { toEditProject } = useNavigation()

const emit = defineEmits(['remove', 'toggleFavorite'])

function remove() {
  emit('remove', item)
}

function formatDates(date: string) {
  const value = new Date(date)
  return value.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })
}

function toProjectPage(item: ICourse) {
  return item.id && toEditProject(item.id)
}

function favoriteControl() {
  emit('toggleFavorite', item)
}

function displayImage() {
  return item.thumbnail ? (item.thumbnail as string) : defaultImg
}

onMounted(() => {
  console.log(item.thumbnail)
})
</script>

<template>
  <v-card class="custom-card">
    <v-img height="230" :src="displayImage()" cover>
      <div class="card-actions">
        <v-btn icon variant="text" size="small" @click="favoriteControl()">
          <img
            v-if="item.favorite"
            src="@/assets/Favorite-fill.svg"
            alt="Favoritar"
            height="24"
            width="24"
          />
          <img v-else src="@/assets/Favorite.svg" alt="Favoritar" height="24" width="24" />
        </v-btn>

        <v-menu location="bottom end">
          <template #activator="{ props }">
            <v-btn v-bind="props" icon variant="text" size="small">
              <img src="@/assets/Menu.svg" alt="Menu" height="24" width="24" />
            </v-btn>
          </template>

          <v-list>
            <v-list-item @click.prevent="toProjectPage(item)">
              <template #prepend>
                <img src="@/assets/edit.svg" alt="start" height="24" width="24" />
              </template>
              <v-list-item-title style="margin-right: 5px">Editar</v-list-item-title>
            </v-list-item>
            <v-divider />
            <v-list-item @click="remove()">
              <template #prepend>
                <img src="@/assets/trash.svg" alt="start" height="24" width="24" />
              </template>
              <v-list-item-title style="margin-right: 5px">Remover</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </div>
    </v-img>
    <v-card-title @click.prevent="toProjectPage(item)"> {{ item.name }} </v-card-title>
    <v-card-subtitle> <span>Cliente:</span> {{ item.client }} </v-card-subtitle>
    <v-divider style="margin: 10px 18px"></v-divider>
    <v-card-text>
      <div class="card-dates">
        <img src="@/assets/calendar-day-light.svg" alt="start" height="24" width="24" />
        <span>{{ formatDates(item.start_date) }}</span>
      </div>
      <div class="card-dates">
        <img src="@/assets/calendar-check-light.svg" alt="deadline" height="24" width="24" />
        <span>{{ formatDates(item.end_date) }}</span>
      </div>
    </v-card-text>
  </v-card>
</template>

<style scoped>
:deep(.custom-card) {
  border-radius: 16px;
}

:deep(.v-card-title) {
  color: #1f1283;
  font-weight: 700;
  font-size: 20px;
  cursor: pointer;
}

:deep(.v-card-subtitle) {
  color: #717171;
  font-weight: 400;
  font-size: 16px;
}

:deep(.v-card-subtitle span) {
  color: #717171;
  font-weight: 700;
  font-size: 16px;
}

.card-actions {
  position: absolute;
  top: 185px;
  right: 12px;
}

:deep(.v-card-text .card-dates) {
  display: flex;
  flex-direction: row;
  align-items: start;
  gap: 9px;
  color: #717171;
  font-weight: 400;
  font-size: 16px;
  margin: 10px 0px;
}
</style>
