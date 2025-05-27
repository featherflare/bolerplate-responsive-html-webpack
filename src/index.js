import NetworkAPI from '../assets/js/api/networkapi.js'
import NetworkService from '../assets/js/api/networkservice.js'
import Cookie from '../assets/js/util/cookie.js'
import { pop, push } from '../assets/js/util/router.js'

console.log('test')

async function init() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  // try {
  //   const response = await service.getMethod({
  //     api: NetworkAPI.profile,
  //     header: { Authorization: `bearer ${accessToken}` },
  //   })
  //   console.log('Response:', response)
  // } catch (error) {
  //   console.error('Login failed:', error)
  //   push({ route: '/login' })
  // }
  push({ route: '/login' })
}

init()
