import Cookie from './cookie.js'
import { goToHome, goToLogin } from './navigation.js'
import Alert from './alert.js'

export function handleApiError(
  error,
  { message = 'การเชื่อมต่อล้มเหลว กรุณาลองใหม่อีกครั้ง' } = {}
) {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })

  if (accessToken) {
    new Alert().setError({
      header: 'เกิดข้อผิดพลาด',
      desc: message,
      closeFunction: goToHome(),
    })
  } else {
    goToLogin()
  }
}
