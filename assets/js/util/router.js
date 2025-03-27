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
  const path = window.location.pathname
  const route = routes[path]
  if (route) {
    fetch(route)
      .then((res) => res.text())
      .then((html) => {
        document.body.innerHTML = html
        window.history.pushState({}, '', path)
      })
  } else {
    document.body.innerHTML = `<h1>404 Not Found</h1>`
  }
}

window.onpopstate = router
window.addEventListener('DOMContentLoaded', router)

function push({ route, event, replace = false }) {
  if (event) event.preventDefault()
  const method = replace ? 'replaceState' : 'pushState'
  history[method]({}, '', route)
  window.dispatchEvent(new Event('popstate'))
}

function pop({ steps, event }) {
  if (event) event.preventDefault()
  history.go(-steps)
}
