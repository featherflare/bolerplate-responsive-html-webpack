import Cookie from './cookie.js'
import { push } from './router.js'

export function goToHome() {
  window.scrollTo(0, 0)
  push({ route: '/' })
}

export function goToLogin() {
  Cookie.setCookie({ key: 'accessToken', value: null })
  push({ route: '/login' })
}
