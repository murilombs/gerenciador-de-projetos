<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  modalValue: boolean
  projectName?: string
}>()

const emit = defineEmits<{
  (e: 'update:modalValue', value: boolean): void
  (e: 'confirm'): void
}>()

const isOpen = computed({
  get: () => props.modalValue,
  set: (value) => emit('update:modalValue', value),
})

function close() {
  isOpen.value = false
}

function confirm() {
  emit('confirm')
  close()
}
</script>

<template>
  <v-dialog v-model="isOpen" max-width="450" class="modal-position-fix">
    <div style="position: relative">
      <div class="floating-delete-icon elevation-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="3 6 5 6 21 6"></polyline>
          <path
            d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
          ></path>
        </svg>
      </div>

      <v-card class="pt-8 pb-4 px-4 rounded-xl overflow-visible">
        <v-card-title class="text-h6 text-center font-weight-bold custom-purple-text pt-6">
          Remover projeto
        </v-card-title>

        <v-divider class="my-4"></v-divider>

        <v-card-text class="text-center text-grey-darken-1 pb-6">
          <p class="mb-4">Essa ação removerá definitivamente o projeto:</p>
          <h3 class="text-h5 font-weight-bold text-high-emphasis">
            {{ projectName || 'Nome do projeto' }}
          </h3>
        </v-card-text>

        <v-card-actions class="justify-space-between px-6 pb-4">
          <v-btn
            class="text-capitalize rounded-pill px-8 custom-purple-btn-outline"
            variant="outlined"
            height="48"
            @click="close"
          >
            Cancelar
          </v-btn>

          <v-btn
            class="text-capitalize rounded-pill px-8 custom-purple-btn-fill"
            variant="flat"
            height="48"
            @click="confirm"
          >
            Confirmar
          </v-btn>
        </v-card-actions>
      </v-card>
    </div>
  </v-dialog>
</template>

<style scoped lang="scss">
$custom-purple: #6a5acd;

.custom-purple-text {
  color: #3a3a8f !important;
}

.floating-delete-icon {
  position: absolute;
  top: -28px;
  left: 50%;
  transform: translateX(-50%);
  background-color: $custom-purple;
  border-radius: 50%;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.overflow-visible {
  overflow: visible !important;
}

.custom-purple-btn-outline {
  color: $custom-purple !important;
  border-color: $custom-purple !important;
  font-weight: 400;
  letter-spacing: 0;
}

.custom-purple-btn-fill {
  background-color: $custom-purple !important;
  color: white !important;
  font-weight: 400;
  letter-spacing: 0;
}
</style>
