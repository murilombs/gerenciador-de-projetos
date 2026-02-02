import type { ICourse } from '@/interfaces/course'
import { defineStore } from 'pinia'

export const useCourseStore = defineStore('project', {
  state: () => ({
    projectList: [] as Array<ICourse>,
  }),
  getters: {
    getProjectsList(state) {
      return state.projectList
    },
    getListLength(): number {
      return this.projectList.length
    },
  },
  actions: {
    addNewProject(item: ICourse) {
      this.projectList.push(item)
    },
  },
})
