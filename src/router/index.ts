import { createRouter, createWebHistory } from 'vue-router'
import MainPage from '../views/Main/MainPage.vue'
import NewProjectForm from '../views/NewProjectForm/NewProjectForm.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: MainPage,
    },
    {
      path: '/course',
      name: 'Novo Projeto',
      component: NewProjectForm,
    },
    {
      path: '/course/:id',
      name: 'Editar Projeto',
      component: NewProjectForm,
    },
    // route level code-splitting
    // this generates a separate chunk (About.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    // component: () => import('../views/AboutView.vue'),
  ],
})

export default router
