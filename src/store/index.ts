import type { ICourse } from '@/interfaces/course'
import { defineStore } from 'pinia'

export const useCourseStore = defineStore('project', {
  state: () => ({
    projectList: [] as Array<ICourse>,
    searchQuery: '',
  }),
  getters: {
    getProjectsList(state) {
      return state.projectList
    },
    getListLength(): number {
      return this.projectList.length
    },
    getProjectById(state) {
      return (id: number) => state.projectList.find((project) => project.id === id)
    },
    getProjectsByName(state) {
      const searchName = state.searchQuery.trim().toLowerCase()
      if (!searchName) return state.projectList
      return state.projectList.filter((project) => project.name.toLowerCase().includes(searchName))
    },
  },
  actions: {
    addNewProject(item: ICourse) {
      const nextId =
        this.projectList.length > 0 ? Math.max(...this.projectList.map((p) => p.id ?? 0)) + 1 : 1
      this.projectList.push({ ...item, id: nextId })
    },
    updateProject(item: ICourse, id: number) {
      const index = this.projectList.findIndex((project) => project.id === id)
      if (index === -1) return
      this.projectList.splice(index, 1, { ...this.projectList[index], ...item, id })
    },
    deleteProject(id: number) {
      const index = this.projectList.findIndex((project) => project.id === id)
      if (index === -1) return
      this.projectList.splice(index, 1)
    },
    likeOrDisplike(id: number) {
      const index = this.projectList.findIndex((project) => project.id === id)
      if (index === -1) return

      const project = this.projectList[index]
      if (!project) return

      this.projectList.splice(index, 1, { ...project, favorite: !project.favorite })
    },
    setSearchQuery(term: string) {
      this.searchQuery = term
    },
  },
})
