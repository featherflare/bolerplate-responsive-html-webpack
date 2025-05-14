const routes = {
  '/': 'index.html',
  '/booking': 'screen/booking/booking.html',
  '/booking/confirm': 'booking-confirm.html',
  '/booking/select': 'booking-select.html',
  '/booking/select-coach': 'booking-select-coach.html',
  '/login': 'screen/login/login.html',
  '/register': 'screen/login/register.html',
  '/payment': 'screen/payment/payment.html',
  '/proclass': 'screen/proclass/proclass.html',
  '/propack': 'screen/propack/propack.html',
  '/topup': 'screen/topup/topup.html',
}

function router() {
  const path = location.hash.replace('#', '') || '/'
  const route = routes[path]
  if (route) {
    fetch(route)
      .then((res) => res.text())
      .then((html) => {
        document.body.innerHTML = html
      })
  } else {
    document.body.innerHTML = `<h1>404 Not Found</h1>`
  }
}

window.addEventListener('hashchange', router)
window.addEventListener('DOMContentLoaded', router)

function push({ route, event }) {
  if (event) event.preventDefault()
  location.hash = route
}

function pop({ steps, event }) {
  if (event) event.preventDefault()
  history.go(-steps)
}

export { router, push, pop }
