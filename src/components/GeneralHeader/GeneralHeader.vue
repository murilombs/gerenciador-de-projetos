<script setup lang="ts">
import { useNavigation } from '@/services/useNavigation'
import { useCourseStore } from '@/store'
import { ref, nextTick } from 'vue'

const { toHome } = useNavigation()
const store = useCourseStore()

const isExpanded = ref(false)

async function expandSearch() {
  isExpanded.value = true
  await nextTick()

  const el = document.querySelector('.search-field input') as HTMLInputElement
  el?.focus()
}

function collapseSearch() {
  isExpanded.value = false
  store.searchQuery = ''
}
</script>

<template>
  <div class="header">
    <v-fade-transition>
      <div v-if="!isExpanded" class="logo-wrapper" @click.prevent="toHome">
        <img alt="Logo" src="@/assets/logo.svg" width="193" height="72" />
      </div>
    </v-fade-transition>

    <div class="header-side-spacer" v-if="!isExpanded"></div>

    <div :class="['search-wrapper', { 'is-active': isExpanded }]">
      <v-btn v-if="!isExpanded" icon variant="text" color="primary" @click="expandSearch">
        <img src="@/assets/Search.svg" alt="Pesquisar" width="24" />
      </v-btn>

      <v-fade-transition>
        <v-text-field
          v-if="isExpanded"
          v-model="store.searchQuery"
          placeholder="Pesquisar projetos..."
          variant="solo"
          hide-details
          rounded
          density="comfortable"
          class="search-field"
          @click:append-inner="collapseSearch"
        >
          <template #prepend-inner>
            <img src="@/assets/Search.svg" width="20" />
          </template>
          <template #append-inner>
            <v-btn icon variant="text" size="small" @click="collapseSearch">
              <v-icon>mdi-close</v-icon>
            </v-btn>
          </template>
        </v-text-field>
      </v-fade-transition>
    </div>
  </div>
</template>

<style scoped>
.header {
  height: 80px;
  width: 100%;
  position: fixed;
  display: flex;
  align-items: center;
  padding: 0 24px;
  background-color: #1c1930;
  overflow: hidden;
}

.logo-wrapper {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  cursor: pointer;
  z-index: 1;
}

.header-side-spacer {
  flex: 1;
}

.search-wrapper {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  &.is-active {
    position: absolute;
    left: 20px;
    right: 20px;
    width: calc(100% - 40px);
    z-index: 10;
  }
}

.search-field {
  width: 100%;
  animation: grow 0.3s ease-out;
}

@keyframes grow {
  from {
    transform: scaleX(0.9);
    opacity: 0;
  }
  to {
    transform: scaleX(1);
    opacity: 1;
  }
}
</style>
