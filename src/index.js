import NetworkAPI from '../assets/js/api/networkapi.js'
import NetworkService from '../assets/js/api/networkservice.js'
import Cookie from '../assets/js/util/cookie.js'
import { push } from '../assets/js/util/router.js'
import Storage from '../assets/js/util/storage.js'

console.log('test')
let selectedLocation
let locationCon

let coachCon

let currentCoachList = []

let homeDocHandlerBound = false
let homeDocHandler = null

async function getprofile() {
  console.log('✅ index.js default function running')
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const response = await service.getMethod({
      api: NetworkAPI.profile,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    Storage.setProfile({
      birthday: response.birthday,
      channel: response.channel,
      currentLocation: response.currentLocation,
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

    setTimeout(() => {}, 0)
  } catch (error) {
    console.error('Login failed:', error)
    push({ route: '/login' })
  }
}

async function getCoachList() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const response = await service.getMethod({
      api: NetworkAPI.getCoachList,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    coachCon = response
    setTimeout(() => {
      initHome()
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    push({ route: '/login' })
  }
}

async function getLocation() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()
  const myLocId = Storage.profileData.currentLocation.locId

  try {
    const response = await service.getMethod({
      api: NetworkAPI.getLocation,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    locationCon = response
    if (locationCon && Array.isArray(locationCon)) {
      const selectedLo = locationCon.find((lo) => lo.locId === myLocId)
      console.log(selectedLo)
      selectedLocation = selectedLo
      renderLocation()
    }
  } catch (error) {
    console.error('Login failed:', error)
    pushToLogin()
  }
}

async function getBookingUnpaid() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const response = await service.postMethod({
      api: NetworkAPI.getBookingUnpaid,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    setTimeout(() => {}, 0)
  } catch (error) {
    console.error('Login failed:', error)
    push({ route: '/login' })
  }
}

async function getData() {
  await getprofile()
  await getLocation()
  await getCoachList()
  await getBookingUnpaid()

  return () => {
    initHome()
  }
}

function renderLocation() {
  const locationBody = document.getElementById('locationBody')
  const dotContainer = document.createElement('div')
  dotContainer.className = 'location-dot-container'

  const locationsPerPage = 4
  const totalPages = Math.ceil(locationCon.length / locationsPerPage)

  const wrapper = document.createElement('div')
  wrapper.className = 'location-slider-wrapper'
  wrapper.style.display = 'flex'
  wrapper.style.width = `${100 * totalPages}%`
  wrapper.style.transition = 'transform 0.3s ease-in-out'
  wrapper.style.willChange = 'transform'

  let currentPage = 0

  for (let i = 0; i < totalPages; i++) {
    const page = document.createElement('div')
    page.className = 'location-page'
    page.style.width = '100%'
    page.style.flexShrink = '0'

    const start = i * locationsPerPage
    const end = start + locationsPerPage
    const pageData = locationCon.slice(start, end)

    page.innerHTML = pageData
      .map(
        (loCon, idx) => `
            <div class="location-box" data-index="${i * locationsPerPage + idx}">
            <div class="location-img"><img src="${loCon.bgImage}"/></div>
            <div class="location-icon"><img src="${loCon.logo}"/></div>
            <div class="location-text location-name">${loCon.name}</div>
            <div class="location-text">${loCon.address ?? ' '}</div>
            </div>`
      )
      .join('')

    wrapper.appendChild(page)

    const dot = document.createElement('span')
    dot.className = 'dot'
    if (i === 0) dot.classList.add('active')
    dot.dataset.page = i
    dot.addEventListener('click', () => setActivePage(i))
    dotContainer.appendChild(dot)
  }

  locationBody.innerHTML = ''
  locationBody.appendChild(wrapper)
  locationBody.appendChild(dotContainer)

  function setActivePage(index) {
    currentPage = index
    const offset = -index * 100
    wrapper.style.transform = `translateX(${offset}%)`
    document.querySelectorAll('.dot').forEach((el, i) => {
      el.classList.toggle('active', i === index)
    })
  }

  // 🖐️ รองรับ swipe / drag
  let startX = 0
  let isDown = false

  wrapper.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX
  })

  wrapper.addEventListener('touchend', (e) => {
    const endX = e.changedTouches[0].clientX
    handleSwipe(endX - startX)
  })

  wrapper.addEventListener('mousedown', (e) => {
    isDown = true
    startX = e.clientX
  })

  wrapper.addEventListener('mouseup', (e) => {
    if (!isDown) return
    isDown = false
    const endX = e.clientX
    handleSwipe(endX - startX)
  })

  function handleSwipe(deltaX) {
    const threshold = 50
    if (deltaX < -threshold && currentPage < totalPages - 1) {
      setActivePage(currentPage + 1)
    } else if (deltaX > threshold && currentPage > 0) {
      setActivePage(currentPage - 1)
    }
  }

  document.getElementById('locationBody').addEventListener('click', (e) => {
    const box = e.target.closest('.location-box')
    if (!box) return

    const index = box.dataset.index
    if (index !== undefined && locationCon?.[index]) {
      selectedLocation = locationCon[parseInt(index)]
      console.log('Selected Location:', selectedLocation)

      // ✅ แสดงผลใน select-location UI
      const dashboardHeader = document.querySelector('.dashboard-header')
      dashboardHeader.innerHTML = `
      <div><span class="location-icon"></span> ${selectedLocation.name}</div>
    `

      changelocation()
      // ✅ ปิด location UI กลับหน้าหลัก
      document.querySelector('.location-container')?.classList.remove('show')
    }
  })
}

function renderCoach(sourceList) {
  const listEl = document.querySelector('.home-select-coach-list')
  const dotContainer =
    document.querySelector('.dot-container') || document.createElement('div')

  if (!listEl) return
  const list = Array.isArray(sourceList) ? sourceList : coachCon || []
  currentCoachList = list

  const coachPerPage = 3
  const totalPages = Math.ceil(list.length / coachPerPage)
  let currentPage = 0

  if (totalPages === 0) {
    listEl.innerHTML = `<div class="coach-empty">ไม่พบโค้ชในทีมนี้</div>`
    dotContainer.innerHTML = ''
    return
  }

  listEl.innerHTML = ''
  if (!dotContainer.classList.contains('dot-container')) {
    dotContainer.className = 'dot-container'
    listEl.parentElement?.appendChild(dotContainer)
  }
  dotContainer.innerHTML = ''

  const wrapper = document.createElement('div')
  wrapper.className = 'coach-slider-wrapper'
  wrapper.style.width = `${100 * totalPages}%`
  wrapper.style.display = 'flex'
  wrapper.style.transition = 'transform 0.3s ease'
  wrapper.style.willChange = 'transform'

  for (let i = 0; i < totalPages; i++) {
    const page = document.createElement('div')
    page.className = 'coach-page'
    page.style.flex = '0 0 100%'
    page.style.width = '100%'

    const start = i * coachPerPage
    const end = start + coachPerPage
    const pageData = list.slice(start, end)

    page.innerHTML = pageData
      .map(
        (c, idx) => `
      <div class="home-select-coach-card" data-index="${start + idx}">
        <div class="home-select-coach-profile">
          <div class="home-select-coach-profile-bg"></div>
          <div class="home-select-coach-profile-team">${c.coachTeam ?? ''}</div>
          <div class="home-select-coach-profile-img" style="background-image:url('${(c.coachImg || '').replace(/"/g, '&quot;')}');"></div>
        </div>
        <div class="home-select-coach-fullname">${c.coachName ?? ''}</div>
        <div class="home-select-coach-nickname">${c.coachNickName ?? ''}</div>
      </div>
    `
      )
      .join('')

    wrapper.appendChild(page)

    const dot = document.createElement('span')
    dot.className = 'dot'
    if (i === 0) dot.classList.add('active')
    dot.addEventListener('click', () => setActivePage(i))
    dotContainer.appendChild(dot)
  }

  listEl.appendChild(wrapper)

  if (!listEl.dataset.boundClick) {
    listEl.addEventListener('click', (e) => {
      const card = e.target.closest('.home-select-coach-card')
      if (!card || !listEl.contains(card)) return

      listEl
        .querySelectorAll('.home-select-coach-card.select')
        .forEach((el) => el.classList.remove('select'))
      card.classList.add('select')

      const idx = Number(card.dataset.index)
      const coach = currentCoachList?.[idx]
      if (!coach) return
      openCoachModal({ coach, cardEl: null, itemEl: card })
    })
    listEl.dataset.boundClick = '1'
  }
  function setActivePage(index) {
    currentPage = index
    const offsetPercent = -(index * 100)
    wrapper.style.transform = `translateX(${offsetPercent}%)`
    ;[...dotContainer.querySelectorAll('.dot')].forEach((el, i) => {
      el.classList.toggle('active', i === index)
    })
  }

  setActivePage(0)

  let startX = 0,
    isDown = false
  wrapper.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX
  })
  wrapper.addEventListener('touchend', (e) =>
    handleSwipe(e.changedTouches[0].clientX - startX)
  )
  wrapper.addEventListener('mousedown', (e) => {
    isDown = true
    startX = e.clientX
  })
  window.addEventListener('mouseup', (e) => {
    if (!isDown) return
    isDown = false
    handleSwipe(e.clientX - startX)
  })

  function handleSwipe(deltaX) {
    const t = 50
    if (deltaX < -t && currentPage < totalPages - 1)
      setActivePage(currentPage + 1)
    else if (deltaX > t && currentPage > 0) setActivePage(currentPage - 1)
  }
}

function bindHomeOutsideCloseOnce() {
  if (homeDocHandlerBound) return

  homeDocHandler = (e) => {
    const dashboardHeader = document.querySelector('.dashboard-header')
    const locationContainer = document.querySelector('.location-container')

    if (!locationContainer?.classList.contains('show')) return

    const inside = e.target.closest('.dashboard-header, .location-container')
    if (inside) return

    if (selectedLocation) {
      dashboardHeader.innerHTML = `<div><span class="location-icon"></span> ${selectedLocation.name}</div>`
    }
    locationContainer.classList.remove('show')
  }

  document.addEventListener('click', homeDocHandler, true)
  homeDocHandlerBound = true
}

const modalState = {
  cardEl: null,
  itemEl: null,
  rates: [],
  activeRateIndex: null,
  selectedType: '',
  currentCoach: null,
}

function setActiveRate(overlay, idx) {
  modalState.activeRateIndex = idx
  overlay.querySelectorAll('.coach-modal-tag-team').forEach((el, i) => {
    el.classList.toggle('active', i === idx)
  })
}

function updateSelectedType() {
  const rate = modalState.rates?.[modalState.activeRateIndex]
  modalState.selectedType = rate?.type || ''
}

function parseTeamType(raw) {
  const s = String(raw).trim().toLowerCase()
  const m = s.match(/\d+/) // ดึงเลขแรกถ้ามี (รองรับ "3", "x5", "5pcs")
  if (m) return { kind: 'count', count: Math.max(0, Number(m[0])) }
  if (s === 'knocker') return { kind: 'knocker' }
  return { kind: 'none' }
}

function renderTeamIcons(container, raw, baseClass) {
  if (!container) return
  container.querySelectorAll(`.${baseClass}`).forEach((el) => el.remove())

  const res = parseTeamType(raw)
  const show = () => {
    container.style.display =
      container.tagName === 'SPAN' ? 'inline-flex' : 'flex'
  }
  const hide = () => {
    container.style.display = 'none'
  }

  if (res.kind === 'count' && res.count > 0) {
    const frag = document.createDocumentFragment()
    for (let i = 0; i < res.count; i++) {
      const ic = document.createElement('div')
      ic.classList.add(baseClass)
      frag.appendChild(ic)
    }
    container.appendChild(frag)
    show()
  } else if (res.kind === 'knocker') {
    const ic = document.createElement('div')
    ic.classList.add(baseClass, 'knocker')
    container.appendChild(ic)
    show()
  } else {
    hide()
  }
}

function openCoachModal({ slot = null, coach, cardEl, itemEl }) {
  const overlay = document.querySelector('.coach-container')
  if (!overlay) return

  modalState.cardEl = cardEl || null
  modalState.itemEl = itemEl || null
  modalState.currentCoach = coach || null

  const teamEl = overlay.querySelector('.coach-modal-profile-team')
  const imgEl = overlay.querySelector('.coach-modal-profile-img')
  const nameEl = overlay.querySelector('.coach-modal-profile-data-name')
  const nickEl = overlay.querySelector('.coach-modal-profile-data-nickname')
  const positionEl = overlay.querySelector('.coach-modal-profile-data-position')
  const team2El = overlay.querySelector('.coach-modal-profile-data-team')
  const amtEl = overlay.querySelector('.coach-modal-profile-amount')
  const tagWrap = overlay.querySelector('.coach-modal-tag')
  const selectBtn = overlay.querySelector('.coach-modal-btn')

  const teamName = coach.coachTeam || ''

  if (teamEl) {
    teamEl.textContent = teamName

    teamEl.setAttribute('id', teamName)
  }
  if (imgEl)
    imgEl.style.backgroundImage = coach.coachImg
      ? `url("${coach.coachImg}")`
      : ''
  if (nameEl) nameEl.textContent = coach.coachName || ''
  if (nickEl) nickEl.textContent = coach.coachNickName || ''
  if (team2El) team2El.textContent = coach.coachTeam || ''
  if (positionEl)
    positionEl.style.display = coach.isHeadCoach ? 'block' : 'none'

  tagWrap && (tagWrap.innerHTML = '')
  const rates = Array.isArray(coach?.coachRate) ? coach.coachRate : []
  modalState.rates = rates
  const defaultIdx = rates.length > 1 ? 1 : 0

  rates.forEach((r, i) => {
    const tag = document.createElement('div')
    tag.className = 'coach-modal-tag-team'
    tag.dataset.rateIndex = String(i)
    tag.dataset.type = r.type || ''

    const team = document.createElement('div')
    team.className = 'coach-modal-team'
    if (typeof renderTeamIcons === 'function') {
      renderTeamIcons(team, r.type, 'coach-modal-team-icon')
    }

    const label = document.createElement('div')
    label.className = 'coach-modal-amount'
    label.textContent = r.type || '' // แสดงชื่อแพ็กแทนจำนวนเงิน

    tag.appendChild(team)
    tag.appendChild(label)
    tagWrap?.appendChild(tag)
  })

  setActiveRate(overlay, defaultIdx)
  updateSelectedType()

  if (!overlay.dataset.boundRateClick) {
    overlay.addEventListener('click', (ev) => {
      const tag = ev.target.closest('.coach-modal-tag-team')
      if (!tag) return
      const idx = Number(tag.dataset.rateIndex)
      setActiveRate(overlay, idx)
      updateSelectedType()
    })
    overlay.dataset.boundRateClick = '1'
  }

  if (!overlay.dataset.boundSelect) {
    const selectBtn = overlay.querySelector('.coach-modal-btn')
    selectBtn?.addEventListener('click', () => {
      const coachId = String(modalState.currentCoach?.coachId || '')
      const type = modalState.selectedType || modalState.rates?.[0]?.type || ''
      if (!coachId) {
        closeCoachModal()
        return
      }

      closeCoachModal()
    })
    overlay.dataset.boundSelect = '1'
  }

  if (!overlay.dataset.boundOutside) {
    const contentSelectors = [
      '.coach-modal-profile',
      '.coach-modal-tag-header',
      '.coach-modal-tag',
      '.coach-modal-btn',
      '.coach-container',
    ].join(',')

    overlay.addEventListener(
      'click',
      (ev) => {
        const isInsideContent = ev.target.closest(contentSelectors)
        if (!isInsideContent) {
          closeCoachModal()
        }
      },
      true
    )

    if (!overlay.dataset.boundEsc) {
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('show')) {
          closeCoachModal()
        }
      })
      overlay.dataset.boundEsc = '1'
    }

    overlay.dataset.boundOutside = '1'
  }

  overlay.classList.add('show')
}

function closeCoachModal() {
  document.querySelector('.coach-container')?.classList.remove('show')
}

function normalizeTeamName(txt) {
  const s = String(txt || '')
    .trim()
    .toUpperCase()

  if (s === 'ALL') return 'ALL'
  if (s.replace(/\s+/g, '') === 'SMASHIT') return 'SMASH IT'
  if (s === 'CRYSTAL') return 'CRYSTAL'
  if (s === 'TTA') return 'TTA'

  return s
}

function applyCoachFilter(teamLabel) {
  const key = normalizeTeamName(teamLabel)
  const list =
    key === 'ALL'
      ? coachCon || []
      : (coachCon || []).filter(
          (c) => (c.coachTeam || '').trim().toUpperCase() === key
        )
  renderCoach(list)
}

function bindSelectTeamFilter() {
  const container = document.querySelector('.select-team')
  if (!container || container.dataset.bound === '1') return

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.coach-team')
    if (!btn) return
    container
      .querySelectorAll('.coach-team')
      .forEach((el) => el.classList.remove('active'))
    btn.classList.add('active')
    applyCoachFilter(btn.textContent)
  })

  const active =
    container.querySelector('.coach-team.active') ||
    container.querySelector('.coach-team')
  if (active) {
    container
      .querySelectorAll('.coach-team')
      .forEach((el) => el.classList.remove('active'))
    active.classList.add('active')
    applyCoachFilter(active.textContent)
  }

  container.dataset.bound = '1'
}

function initHome() {
  console.log('in')
  routingPage()

  const locationContainer = document.querySelector('.location-container')
  const dashboardHeader = document.querySelector('.dashboard-header')
  if (
    Storage.profileData.currentLocation.locId != null &&
    Storage.profileData.currentLocation.locId != ''
  ) {
    dashboardHeader.innerHTML = `<div><span class="location-icon"></span>  ${Storage.profileData.currentLocation.name}</div>`
  }

  dashboardHeader.addEventListener('click', () => {
    locationContainer.classList.add('show')
  })

  bindHomeOutsideCloseOnce()

  renderCoach()
  bindSelectTeamFilter()
  bindCoachOutsideCloseOnce()
}

let coachDocHandlerBound = false
let coachDocHandler = null

function bindCoachOutsideCloseOnce() {
  if (coachDocHandlerBound) return

  coachDocHandler = (e) => {
    const overlay = document.querySelector('.coach-container')
    if (!overlay?.classList.contains('show')) return

    const inside = e.target.closest(
      '.coach-container .coach-modal-profile, ' +
        '.coach-container .coach-modal-tag, ' +
        '.coach-container .coach-modal-btn'
    )
    if (!inside) closeCoachModal()
  }

  document.addEventListener('click', coachDocHandler, true)
  coachDocHandlerBound = true
}

function routingPage() {
  const headerProfile = document.querySelector('.header-profile')
  const walletTotalBtn = document.querySelector('.wallet-total-btn')
  const bookingCourt = document.querySelector('.booking-court')
  const coachSelectHeader = document.querySelector('.coach-select-header')
  const pending = document.querySelector('.booking-history-btn.pending')
  const unpaid = document.querySelector('.booking-history-btn.unpaid')

  headerProfile.onclick = () => safePush({ route: '/updateprofile' })
  walletTotalBtn.onclick = () => safePush({ route: '/topup' })
  bookingCourt.onclick = () => safePush({ route: '/booking' })
  pending.onclick = () => safePush({ route: '/booking/history?tap=2' })
  unpaid.onclick = () => safePush({ route: '/booking/history?tap=1' })
  coachSelectHeader.onclick = () => safePush({ route: '/booking/coach' })
}

let navigating = false
function safePush(route) {
  if (navigating) return
  navigating = true
  push(route)
  setTimeout(() => {
    navigating = false
  }, 400)
}

function clearAllEventListeners() {
  const location = document.getElementById('locationBody')
  const headerProfile = document.querySelector('.header-profile')
  const walletTotalBtn = document.querySelector('.wallet-total-btn')
  const bookingCourt = document.querySelector('.booking-court')

  location?.replaceWith(location.cloneNode(true))
  headerProfile?.replaceWith(headerProfile.cloneNode(true))
  walletTotalBtn?.replaceWith(walletTotalBtn.cloneNode(true))
  bookingCourt?.replaceWith(bookingCourt.cloneNode(true))
}

async function changelocation() {
  clearAllEventListeners()
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const param = NetworkAPI.queryStringFromJson({
      locId: selectedLocation.locId,
    })
    const response = await service.postMethod({
      api: NetworkAPI.changelocation + param,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    setTimeout(async () => {
      getData()
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    pushToLogin()
  }
}

function pushToLogin() {
  push({ route: '/login' })
}

window.addEventListener('DOMContentLoaded', async () => {})

export default getData
