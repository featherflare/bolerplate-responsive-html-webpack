import initLogin from '../assets/js/login/login.js'
import { pop, push } from '../assets/js/util/router.js'

console.log('test')

function init() {
  push({ route: '/login' })
}

init()
