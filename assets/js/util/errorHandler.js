import Cookie from './cookie.js'
import { goToHome, goToLogin } from './navigation.js'
import Alert from './alert.js'

export function handleApiError(error, { message = 'API Error' } = {}) {
  console.error(message, error)
  const accessToken = Cookie.getCookie({ key: 'accessToken' })

  if (accessToken) {
    new Alert().setError({
      header: 'เกิดข้อผิดพลาด',
      desc: 'การเชื่อมต่อล้มเหลว กรุณาลองใหม่อีกครั้ง',
    })
    goToHome()
  } else {
    goToLogin()
  }
}
