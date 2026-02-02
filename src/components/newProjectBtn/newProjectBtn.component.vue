<script setup lang="ts">
import { useNavigation } from '@/services/useNavigation'

const { toProjectForm } = useNavigation()
</script>

<template>
  <button class="add-project" @click.prevent="toProjectForm()">
    <img src="@/assets/plus-circle.svg" alt="Novo Projeto" height="24" width="24" />
    Novo projeto
  </button>
</template>

<style scoped>
.add-project {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #695ccd;
  border-radius: 26px;
  height: 52px;
  width: 230px;
  font-weight: 400;
  font-size: 20px;
  line-height: 22px;
  cursor: pointer;
  color: #ffffff;
  border-color: #ffffff;
}
</style>
