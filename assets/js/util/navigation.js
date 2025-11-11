import { push } from './router.js'

export function goToHome() {
  window.scrollTo(0, 0)
  push({ route: '/' })
}

export function goToLogin() {
  push({ route: '/login' })
}
