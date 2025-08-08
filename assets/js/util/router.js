const routes = {
  '/': 'index.html',
  '/booking': 'screen/booking/booking.html',
  '/booking/history': 'screen/booking/booking-history.html',
  '/booking/coach': 'screen/booking/booking-with-coach.html',
  '/coach/booking': 'screen/coach/coach-booking.html',
  '/coach/check-in': 'screen/coach/coach-check-in.html',
  '/coach/review': 'screen/coach/coach-review.html',
  '/login': 'screen/login/login.html',
  '/register': 'screen/login/register.html',
  '/updateprofile': 'screen/login/updateprofile.html',
  '/payment': 'screen/payment/payment.html',
  '/payment/history': 'screen/payment/payment-history.html',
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
  'booking-history': () => import('/assets/js/booking/booking-history.js'),
  'booking-with-coach': () =>
    import('/assets/js/booking/booking-with-coach.js'),
  'coach-booking': () => import('/assets/js/coach/coach-booking.js'),
  'coach-check-in': () => import('/assets/js/coach/coach-check-in.js'),
  'coach-review': () => import('/assets/js/coach/coach-review.js'),
  login: () => import('/assets/js/login/login.js'),
  register: () => import('/assets/js/login/register.js'),
  updateprofile: () => import('/assets/js/login/updateprofile.js'),
  payment: () => import('/assets/js/payment/payment.js'),
  'payment-history': () => import('/assets/js/payment/payment-history.js'),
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
