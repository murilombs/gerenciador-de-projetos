<script setup lang="ts">
import NewProjectBtnComponent from '../newProjectBtn/newProjectBtn.component.vue'
</script>
<template>
  <div class="box">
    <div class="new-project">
      <h1>Nenhum projeto</h1>
      <p>Clique no botão abaixo para criar o primeiro e gerenciá-lo.</p>
      <NewProjectBtnComponent />
    </div>
    <!-- <div>AQUI</div> -->
  </div>
</template>
<style scoped>
.box {
  /* height: calc(100vh - 80px); */
  height: 85vh;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 4px;
  background-color: #ffffff;
}

.new-project {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  h1 {
    color: #1f1283;
    font-weight: 600;
    font-size: 24px;
    margin-bottom: 15px;
  }
  p {
    color: #717171;
    font-weight: 400;
    font-size: 16px;
    margin-bottom: 25px;
  }
}
</style>
