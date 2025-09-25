// src/pages/coach-check-in.js
import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import { push } from '../util/router.js'
import Cookie from '../util/cookie.js'
import Storage from '../util/storage.js'

const GEO_OK = 'coach_geo_ok'
const GEO_LAT = 'coach_geo_lat'
const GEO_LNG = 'coach_geo_lng'
let geoState = { ok: false, lat: null, lng: null }

function setBackBtn() {
  const backBtn = document.querySelector('.appbar-back')
  if (backBtn) backBtn.onclick = pushToHome
}

function initCoachCheckIn() {
  setBackBtn()
  ensureGeoPermission()
  loadProfile()
}

function createEl(tag, className, text) {
  const el = document.createElement(tag)
  if (className) el.className = className
  if (text != null) el.textContent = text
  return el
}

function parseBookingDate(str) {
  if (!str) return null
  const iso = new Date(str)
  if (!Number.isNaN(iso.getTime())) return iso
  const [datePart] = String(str).split(' ')
  const seg = datePart?.split('/')
  if (seg?.length === 3) {
    let d = parseInt(seg[0], 10)
    let m = parseInt(seg[1], 10)
    let y = parseInt(seg[2], 10)
    if (y < 100) y += 2000
    const dt = new Date(y, m - 1, d)
    if (!Number.isNaN(dt.getTime())) return dt
  }
  return null
}

function formatDateDD_MMM_YY(d) {
  if (!d) return ''
  const day = d.getDate()
  const year2 = String(d.getFullYear()).slice(-2)
  const month = d.toLocaleString('en-GB', { month: 'short' })
  return `${day} ${month} ${year2}`
}

function renderCheckInList(data) {
  const root = document.querySelector('.coach-check-in-income-list')
  if (!root) return
  root.innerHTML = ''

  const on = Array.isArray(data?.onschedule) ? data.onschedule : []
  const incoming = Array.isArray(data?.incoming) ? data.incoming : []

  if (on.length) {
    const wrap = createEl('div', 'coach-check-in-coming-checkin')
    on.forEach((item) => {
      wrap.appendChild(makeCard(item, { variant: 'onschedule' }))
    })
    root.appendChild(wrap)
  }

  if (incoming.length) {
    const hdr = createEl('div', 'coach-check-in-income-header', 'Incoming List')
    root.appendChild(hdr)
    incoming.forEach((item) => {
      root.appendChild(makeCard(item, { variant: 'incoming' }))
    })
  }

  bindListEvents()
}

function makeCard(item, { variant }) {
  const court = item.courtName || ''
  const nick = item.coachNickName || ''
  const date = formatDateDD_MMM_YY(parseBookingDate(item.bookingDate))
  const time = item.timeName || ''
  const amt = Number(item.totalAmount || 0)

  const card = createEl(
    'div',
    variant === 'incoming' ? 'book-card-2-row select' : 'book-card-2-row'
  )
  card.dataset.transref = item.transRef || ''
  card.dataset.coachid = item.coachId || ''

  const rowHeader = createEl('div', 'book-card-2-row-row header', 'Court : ')
  const span = document.createElement('span')
  span.textContent = `${court} & ${nick}`
  rowHeader.appendChild(span)

  const rowBody = createEl('div', 'book-card-2-row-row')
  const dtWrap = createEl('div', 'book-card-2-row-date-time')
  dtWrap.appendChild(createEl('div', 'book-card-2-row-date', date))
  dtWrap.appendChild(createEl('div', 'book-card-2-row-divider', '|'))
  dtWrap.appendChild(createEl('div', 'book-card-2-row-time', time))
  const amount = createEl('div', 'book-card-2-row-amount', String(amt))
  rowBody.appendChild(dtWrap)
  rowBody.appendChild(amount)

  card.appendChild(rowHeader)
  card.appendChild(rowBody)

  if (variant === 'onschedule') {
    const btn = createEl('div', 'coach-check-in-coming-checkin-btn', 'Check in')
    card.appendChild(btn)
  }

  card.appendChild(createEl('div', 'book-card-2-row-close'))
  return card
}
function bindListEvents() {
  const root = document.querySelector('.coach-check-in-income-list')
  if (!root || root.__bound) return
  root.__bound = true

  root.addEventListener('click', async (ev) => {
    const target = ev.target
    const checkBtn = target.closest('.coach-check-in-coming-checkin-btn')
    const closeBtn = target.closest('.book-card-2-row-close')

    if (!(checkBtn || closeBtn) || !root.contains(target)) return

    const card = target.closest('.book-card-2-row')
    if (!card) return

    const transRef = card.dataset.transref || ''
    const coachId = card.dataset.coachid || Storage?.profileData?.coachId || ''
    const isCheck = !!checkBtn // true เมื่อกด Check in, false เมื่อกด close

    if (!geoState.ok) await ensureGeoPermission(true)
    const { lat, lng } = geoState.ok
      ? { lat: geoState.lat, lng: geoState.lng }
      : { lat: null, lng: null }

    card.style.pointerEvents = 'none'

    const ok = await coachCheckIn({
      coachId,
      transRef,
      isCheck,
      latitude: lat,
      longitude: lng,
    })

    if (ok) {
      card.style.display = 'none'
    } else {
      await loadCheckInList()
    }
  })
}

async function loadProfile() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const response = await service.getMethod({
      api: NetworkAPI.profile,
      header: { Authorization: `bearer ${accessToken}` },
    })

    Storage.setProfile({
      birthday: response.birthday,
      channel: response.channel,
      currentLocation: response.currentLocation,
      coachId: response.coachId,
      email: response.email,
      gender: response.gender,
      lineId: response.lineId,
      lineuuid: response.lineuuid,
      maxBookdate: response.maxBookdate,
      memberId: response.memberId,
      memberNo: response.memberNo,
      memberTypeId: response.memberTypeId,
      mobile: response.mobile,
      name: response.name,
      nickName: response.nickName,
      occupations: response.occupations,
      role: response.role,
      surname: response.surname,
      topupDays: response.topupDays,
      totalbooking: response.totalbooking,
      totalcoach: response.totalcoach,
      totalcourse: response.totalcourse,
      totalcourt: response.totalcourt,
      walletBalance: response.walletBalance,
      zipcode: response.zipcode,
    })
    await loadCheckInList()
  } catch (error) {
    pushToLogin()
  }
}

async function loadCheckInList() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const param = NetworkAPI.queryStringFromJson({
      coachid: Storage.profileData.coachId,
    })

    const response = await service.getMethod({
      api: NetworkAPI.fetchCoachCheckIn + param,
      header: { Authorization: `bearer ${accessToken}` },
    })

    renderCheckInList(response || {})
  } catch (error) {
    pushToLogin()
  }
}

async function coachCheckIn({
  coachId,
  transRef,
  isCheck,
  latitude,
  longitude,
}) {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  const body = {
    coachId,
    transRef,
    isCheck,
    location: { latitude, longitude },
  }

  try {
    const api = NetworkAPI.coachCheckIn ?? NetworkAPI.fetchCoachCheckIn
    await service.postMethod({
      api,
      header: { Authorization: `bearer ${accessToken}` },
      body,
    })
    return true
  } catch {
    return false
  }
}

function loadGeoFromStorage() {
  const ok = localStorage.getItem(GEO_OK) === '1'
  const lat = localStorage.getItem(GEO_LAT)
  const lng = localStorage.getItem(GEO_LNG)
  geoState.ok = ok
  geoState.lat = lat ? Number(lat) : null
  geoState.lng = lng ? Number(lng) : null
}

function saveGeoToStorage(ok, lat, lng) {
  if (ok) {
    localStorage.setItem(GEO_OK, '1')
    if (typeof lat === 'number') localStorage.setItem(GEO_LAT, String(lat))
    if (typeof lng === 'number') localStorage.setItem(GEO_LNG, String(lng))
  } else {
    localStorage.removeItem(GEO_OK)
    localStorage.removeItem(GEO_LAT)
    localStorage.removeItem(GEO_LNG)
  }
  geoState.ok = ok
  geoState.lat = ok ? lat : null
  geoState.lng = ok ? lng : null
}

async function ensureGeoPermission(forceAsk = false) {
  loadGeoFromStorage()
  if (geoState.ok && !forceAsk) return

  if (!('geolocation' in navigator)) {
    saveGeoToStorage(false)
    return
  }

  try {
    const pos = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      })
    })
    const lat = pos?.coords?.latitude
    const lng = pos?.coords?.longitude
    if (typeof lat === 'number' && typeof lng === 'number') {
      saveGeoToStorage(true, lat, lng)
    } else {
      saveGeoToStorage(false)
    }
  } catch {
    saveGeoToStorage(false)
  }
}

function pushToLogin() {
  saveGeoToStorage(false)
  push({ route: '/login' })
}

function pushToHome() {
  window.scrollTo(0, 0)
  push({ route: '/' })
}

window.addEventListener('DOMContentLoaded', () => {})
export default initCoachCheckIn
