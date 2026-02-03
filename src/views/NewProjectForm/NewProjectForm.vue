<script setup lang="ts">
import InputComponent from '@/components/InputComponent/InputComponent.component.vue'
import { computed, onMounted, ref } from 'vue'
import { useCourseStore } from '@/store'
import type { ICourse } from '@/interfaces/course'
import ImageUploadComponent from '@/components/ImageUpload/ImageUpload.component.vue'
import {
  isProperProjectName,
  isValidClientName,
  isValidStartDate,
  isValidEndDate,
} from '@/services/validations'
import { useNavigation } from '@/services/useNavigation'
import { useRoute } from 'vue-router'
const store = useCourseStore()
const route = useRoute()
const { toHome } = useNavigation()

const isEdit = computed(() => !!route.params.id)
const hasID = computed(() => route.params.id as number | undefined)

const project = ref<ICourse>({
  name: '',
  client: '',
  start_date: '',
  end_date: '',
  thumbnail: null,
  favorite: false,
})

const errors = ref({
  name: '',
  client: '',
  start_date: '',
  end_date: '',
})

function validateForm(): boolean {
  errors.value = {
    name: '',
    client: '',
    start_date: '',
    end_date: '',
  }

  if (!isProperProjectName(project.value.name)) {
    errors.value.name = 'Por favor, digite ao menos duas palavras'
  }
  if (!isValidClientName(project.value.client)) {
    errors.value.client = 'Por favor, digite ao menos uma palavra'
  }
  if (!isValidStartDate(project.value.start_date)) {
    errors.value.start_date = 'Selecione uma data válida'
  }
  if (!isValidEndDate(project.value.end_date, project.value.start_date)) {
    errors.value.end_date = 'Selecione uma data válida'
  }

  return !Object.values(errors.value).some(Boolean)
}

function saveProject(project: ICourse) {
  const isValid = validateForm()
  if (!isValid) return
  isEdit.value ? store.updateProject(project, Number(hasID.value)) : store.addNewProject(project)
}

const isFormValid = computed(() => {
  return (
    isProperProjectName(project.value.name) &&
    isValidClientName(project.value.client) &&
    isValidStartDate(project.value.start_date) &&
    isValidEndDate(project.value.end_date, project.value.start_date)
  )
})

function fillToEdit() {
  if (!hasID.value) return
  const projectID = Number(hasID.value)
  const projectFromStore = store.getProjectById(projectID)
  if (!projectFromStore) return
  project.value = {
    ...projectFromStore,
  }
}

onMounted(fillToEdit)
</script>

<template>
  <div class="navigation-area">
    <div class="back-arrow" @click.prevent="toHome">
      <img src="@/assets/arrow-left.svg" alt="voltar" height="16" width="16" />
      <span> Voltar </span>
    </div>
    <span class="titile">{{ isEdit ? 'Editar projeto' : 'Novo projeto' }}</span>
  </div>

  <div class="form-box">
    <form class="form-container">
      <InputComponent
        titulo="Nome do Projeto"
        v-model="project.name"
        required
        input-type="text"
        :error="errors.name"
      />
      <InputComponent
        titulo="Cliente"
        v-model="project.client"
        required
        input-type="text"
        :error="errors.client"
      />

      <div class="dates-input">
        <InputComponent
          titulo="Data de Início"
          v-model="project.start_date"
          required
          input-type="date"
          :error="errors.start_date"
        />
        <InputComponent
          titulo="Data Final"
          v-model="project.end_date"
          required
          input-type="date"
          :error="errors.end_date"
        />
      </div>
      <ImageUploadComponent v-model="project.thumbnail" />
      <button
        class="new-project-btn"
        :class="{ valid: isFormValid }"
        @click.prevent="saveProject(project)"
      >
        Salvar Projeto
      </button>
    </form>
  </div>
</template>

<style scoped>
.navigation-area {
  display: flex;
  flex-direction: column;
  align-self: center;
}

.back-arrow {
  font-weight: 400;
  font-size: 16px;
  color: #695ccd;
  cursor: pointer;
}

.titile {
  font-weight: 600;
  font-size: 24px;
  color: #1f1283;
}

.form-box {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 85vh;
  /* margin: 70px 24px; */
  background-color: transparent;
  border-style: solid;
  border-color: #dcdcdc;
  border-width: 1px;
  border-radius: 4px;
}

.form-container {
  width: 700px;
}

.dates-input {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

.new-project-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #b2a8ff;
  height: 52px;
  width: 700px;
  font-weight: 400;
  font-size: 20px;
  line-height: 22px;
  color: #ffffff;
  border-color: #ffffff;
  border-radius: 26px;
}

.new-project-btn.valid {
  cursor: pointer;
  background-color: #695ccd;
}
.new-project-btn:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}
</style>
