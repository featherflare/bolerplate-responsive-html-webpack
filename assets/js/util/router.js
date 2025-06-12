const routes = {
  '/': 'index.html',
  '/booking': 'screen/booking/booking.html',
  '/booking/confirm': 'screen/booking/booking-confirm.html',
  '/booking/select': 'screen/booking/booking-select.html',
  '/booking/select-coach': 'screen/booking/booking-select-coach.html',
  '/login': 'screen/login/login.html',
  '/register': 'screen/login/register.html',
  '/updateprofile': 'screen/login/updateprofile.html',
  '/payment': 'screen/payment/payment.html',
  '/proclass': 'screen/proclass/proclass.html',
  '/propack': 'screen/propack/propack.html',
  '/topup': 'screen/topup/topup.html',
}

function router() {
  const path = window.location.pathname
  const route = routes[path]
  if (route) {
    fetch(route)
      .then((res) => res.text())
      .then((html) => {
        document.body.innerHTML = html
        // window.history.pushState({}, '', path)
        const scriptName = path.split('/').filter(Boolean).pop() || 'main'
        setTimeout(() => loadPageScript(scriptName), 0)
      })
  } else {
    document.body.innerHTML = `<h1>404 Not Found</h1>`
  }
}
const pages = {
  main: () => import('/src/index.js'),
  booking: () => import('/assets/js/booking/booking.js'),
  'booking-confirm': () => import('/assets/js/booking/confirm.js'),
  'booking-select': () => import('/assets/js/booking/select.js'),
  'booking-select-coach': () => import('/assets/js/booking/select-coach.js'),
  login: () => import('/assets/js/login/login.js'),
  register: () => import('/assets/js/login/register.js'),
  updateprofile: () => import('/assets/js/login/updateprofile.js'),
  payment: () => import('/assets/js/payment/payment.js'),
  proclass: () => import('/assets/js/proclass/proclass.js'),
  propack: () => import('/assets/js/propack/propack.js'),
  topup: () => import('/assets/js/topup/topup.js'),
}

function loadPageScript(scriptName) {
  const loader = pages[scriptName]
  if (loader) {
    loader()
      .then((module) => {
        if (module && typeof module.default === 'function') {
          module.default()
        }
      })
      .catch((error) => {
        console.error(`Failed to load module for ${scriptName}`, error)
      })
  } else {
    console.warn(`No loader found for ${scriptName}`)
  }
}

window.onpopstate = router
window.addEventListener('DOMContentLoaded', router)

function push({ route, event, replace = false }) {
  console.log('push')
  if (event) event.preventDefault()
  const method = replace ? 'replaceState' : 'pushState'
  history[method]({}, '', route)
  window.dispatchEvent(new Event('popstate'))
}

function pop({ steps, event }) {
  console.log('pop')
  if (event) event.preventDefault()
  history.go(-steps)
}

export { router, push, pop }
