import { useRouter } from 'vue-router'

export function useNavigation() {
  const router = useRouter()

  function toHome() {
    router.replace('/')
  }

  function toProjectForm() {
    router.push('/course')
  }

  function toEditProject(id: number) {
    router.push(`/course/${id}`)
  }

  return {
    toHome,
    toProjectForm,
    toEditProject,
  }
}
