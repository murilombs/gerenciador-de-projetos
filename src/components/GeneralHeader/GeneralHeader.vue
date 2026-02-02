<script setup lang="ts">
import { useNavigation } from '@/services/useNavigation'

const { toHome } = useNavigation()
// import { useRouter } from 'vue-router'
// const router = useRouter()
// function changeRoute() {
//   router.replace('/')
// }
</script>

<template>
  <div class="header">
    <img
      alt="Logo"
      class="logo"
      src="@/assets/logo.svg"
      width="193"
      height="72"
      @click.prevent="toHome"
    />
  </div>
</template>

<style scoped>
.header {
  height: 80px;
  width: 100%;
  background-color: #1c1930;
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  /* top: 0; */
  /* left: 0; */
  /* padding: 5px 0px; */
}

.logo {
  cursor: pointer;
}
</style>
