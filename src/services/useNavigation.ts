import { useRouter } from 'vue-router'

export function useNavigation() {
  const router = useRouter()

  function toHome() {
    router.replace('/')
  }

  function toProjectForm() {
    router.push('/course')
  }

  return {
    toHome,
    toProjectForm,
  }
}
