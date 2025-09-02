import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Storage from '../util/storage.js'
import { push } from '../util/router.js'
import Cookie from '../util/cookie.js'
import { format } from 'date-fns'
import { enUS } from 'date-fns/locale'

let hasInited = false
let currentTap = null

const bookingUnpaidList = []

async function getBookingUnpaid() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()
  try {
    const response = await service.postMethod({
      api: NetworkAPI.getBookingUnpaid,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Unpaid:', response)
    bookingUnpaidList.length = 0
    bookingUnpaidList.push(...response)

    const listEl = document.querySelector('.booking-history-group-list')

    renderSlotsToListWithCoach(listEl, bookingUnpaidList)
  } catch (error) {
    console.error('Unpaid failed:', error)
    pushToLogin()
  }
}

async function getBookingPending() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()
  try {
    const response = await service.postMethod({
      api: NetworkAPI.getBookingPending,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Pending:', response)

    const listEl = document.querySelector('.booking-history-group-list')

    renderSlotsToListWithCoach(listEl, response)
  } catch (error) {
    console.error('Pending failed:', error)
    pushToLogin()
  }
}

async function getBookingHistory() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()
  try {
    const response = await service.postMethod({
      api: NetworkAPI.getBookingHistory,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('History:', response)

    const listEl = document.querySelector('.booking-history-group-list')

    renderSlotsToListWithCoach(listEl, response)
  } catch (error) {
    console.error('History failed:', error)
    pushToLogin()
  }
}

function intFrom(val) {
  if (val == null) return 0
  const s = String(val).trim()
  if (!s) return 0
  // ตัดทุกอย่างหลังจุด
  const head = s.split('.')[0].replace(/[^\d]/g, '')
  return head ? parseInt(head, 10) : 0
}

function fmtNumber(n) {
  try {
    return new Intl.NumberFormat('en-US').format(Number(n) || 0)
  } catch {
    return String(n)
  }
}

function updateSummary() {
  const bottom = document.querySelector('.booking-history-bottom')
  if (!bottom) return

  const selectedCards = getSelectedCards()
  let total = 0
  selectedCards.forEach((card) => {
    total += intFrom(card.dataset.totalAmount)
  })

  const amountEl = bottom.querySelector('.booking-history-amount')
  if (amountEl) amountEl.textContent = fmtNumber(total)

  const texts = bottom.querySelectorAll('.booking-history-text')

  if (texts[0]) texts[0].textContent = `${selectedCards.length} bookings`

  const selBtn = document.querySelector('.booking-history-select-all')
  if (selBtn) {
    selBtn.textContent = areAllSelected() ? 'Unselect all' : 'Select all'
  }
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

function parseTeamType(raw) {
  const s = String(raw).trim().toLowerCase()
  const m = s.match(/\d+/) // ดึงเลขแรกถ้ามี (รองรับ "3", "x5", "5pcs")
  if (m) return { kind: 'count', count: Math.max(0, Number(m[0])) }
  if (s === 'knocker') return { kind: 'knocker' }
  return { kind: 'none' }
}

function removeSlotByKey(slotKey) {
  const idx = bookingUnpaidList.findIndex(
    (s) => String(s.transRef) === String(slotKey)
  )
  if (idx > -1) {
    bookingUnpaidList.splice(idx, 1)
    return true
  }
  return false
}

function getSelectedCards() {
  return Array.from(
    document.querySelectorAll('.booking-history-card .book-card-2-row.select')
  )
    .map((row) => row.closest('.booking-history-card'))
    .filter(Boolean)
}

function removeCoachBoxAndUpdate(card) {
  const coachBox = card.querySelector('.booking-history-select-list')
  if (coachBox) coachBox.remove()

  const teamSpan = card.querySelector('.team')
  if (teamSpan) teamSpan.style.display = 'none'
  const coachSpan = card.querySelector('.coach')
  if (coachSpan) coachSpan.textContent = ''

  const currentTotal = intFrom(card.dataset.totalAmount)
  const coachAmt = intFrom(card.dataset.coachAmount)
  let newTotal = currentTotal

  if (coachAmt > 0) {
    newTotal = Math.max(0, currentTotal - coachAmt)
  } else {
    const courtAmt = intFrom(card.dataset.courtAmount)
    if (courtAmt > 0) newTotal = courtAmt
  }

  card.dataset.totalAmount = String(newTotal)

  const amountEl = card.querySelector('.book-card-2-row-amount')
  if (amountEl) amountEl.textContent = fmtNumber(newTotal)

  updateSummary()
}

function renderSlotsToListWithCoach(listEl, slots) {
  listEl.innerHTML = ''

  function stripCoachPrefix(name = '') {
    return String(name)
      .replace(/^\s*(coach|โค้ช)\s*\.?\s*/i, '')
      .trim()
  }

  slots.forEach((s, slotIdx) => {
    const card = document.createElement('div')
    const row = document.createElement('div')
    const location = document.createElement('div')
    const header = document.createElement('div')
    const courtSpan = document.createElement('span')
    const coachSpan = document.createElement('span')
    const teamSpan = document.createElement('span')

    const detail = document.createElement('div')
    const timeWrap = document.createElement('div')
    const dateEl = document.createElement('div')
    const div1 = document.createElement('div')
    const timeEl = document.createElement('div')
    const amount = document.createElement('div')
    const close = document.createElement('div')

    card.classList.add('booking-history-card')
    row.classList.add('book-card-2-row')
    location.classList.add('book-card-2-row-row', 'location')
    header.classList.add('book-card-2-row-row', 'header')
    courtSpan.classList.add('court')
    coachSpan.classList.add('coach')
    teamSpan.classList.add('team')
    detail.classList.add('book-card-2-row-row')
    timeWrap.classList.add('book-card-2-row-date-time')
    dateEl.classList.add('book-card-2-row-date')
    div1.classList.add('book-card-2-row-divider')
    timeEl.classList.add('book-card-2-row-time')
    amount.classList.add('book-card-2-row-amount')
    close.classList.add('book-card-2-row-close')

    teamSpan.style.display = 'none'

    card.dataset.slotKey = String(s.transRef || '')
    card.dataset.totalAmount = String(intFrom(s.totalAmount))
    card.dataset.transRef = String(s.transRef || '')

    card.dataset.courtAmount = String(intFrom(s.courtAmount))
    card.dataset.coachAmount = String(intFrom(s.coachAmount))

    location.textContent = s.locName || ''
    row.appendChild(location)

    header.append('Court : ')
    courtSpan.textContent = s.courtName || ''
    row.appendChild(header)

    try {
      dateEl.textContent = format(parseApiDate(s.bookingDate), 'dd MMM yy', {
        locale: enUS,
      })
    } catch {
      dateEl.textContent = s.bookingDate || ''
    }
    div1.textContent = '|'
    timeEl.textContent = s.timeName || ''

    timeWrap.appendChild(dateEl)
    timeWrap.appendChild(div1)
    timeWrap.appendChild(timeEl)
    detail.appendChild(timeWrap)

    amount.textContent = fmtNumber(intFrom(s.totalAmount))
    detail.appendChild(amount)

    row.appendChild(detail)
    row.appendChild(close)
    card.appendChild(row)

    if (s.coachName || s.coachNickName || s.coachType) {
      const coachBox = document.createElement('div')
      const coachHeader = document.createElement('div')
      const coachRow = document.createElement('div')
      const coachGap = document.createElement('div')
      const coachName = document.createElement('div')
      const coachClose = document.createElement('div')

      coachBox.classList.add('booking-history-select-list')
      coachHeader.classList.add('booking-history-coach-header')
      coachHeader.textContent = 'Your Coach'
      coachRow.classList.add('booking-history-coach-row')
      coachGap.classList.add('booking-history-coach-gap')
      coachName.classList.add('booking-history-coach-name')
      coachClose.classList.add('booking-history-coach-close')

      coachName.textContent = s.coachNickName || ''
      coachRow.appendChild(coachGap)
      coachRow.appendChild(coachName)
      coachRow.appendChild(coachClose)

      coachBox.appendChild(coachHeader)
      coachBox.appendChild(coachRow)

      coachSpan.textContent = ` & ${s.coachNickName}`
      renderTeamIcons(teamSpan, s.coachType, 'team-icon')
      teamSpan.style.display = 'inline-flex'

      header.appendChild(courtSpan)
      header.appendChild(teamSpan)

      card.appendChild(coachBox)
    }

    listEl.appendChild(card)
  })

  if (!listEl.dataset.boundClick) {
    listEl.addEventListener('click', async (ev) => {
      const card = ev.target.closest('.booking-history-card')
      if (!card) return

      if (ev.target.closest('.book-card-2-row-close')) {
        const transRef = card.dataset.transRef
        await sendAPIToRemoveItem({ transRef, bookingCode: 'COURT' })
        removeSlotByKey(transRef)
        card.remove()
        updateSummary()
        return
      }

      if (ev.target.closest('.booking-history-coach-close')) {
        const transRef = card.dataset.transRef
        await sendAPIToRemoveItem({ transRef, bookingCode: 'COACH' })
        removeCoachBoxAndUpdate(card)
        return
      }

      const rowEl = ev.target.closest('.book-card-2-row')
      if (rowEl) {
        rowEl.classList.toggle('select')
        updateSummary()
      }
    })
    listEl.dataset.boundClick = '1'
  }

  updateSummary()
}
function areAllSelected() {
  const rows = document.querySelectorAll(
    '.booking-history-card .book-card-2-row'
  )
  const selected = document.querySelectorAll(
    '.booking-history-card .book-card-2-row.select'
  )
  return rows.length > 0 && selected.length === rows.length
}

function wireSelectAll() {
  const btn = document.querySelector('.booking-history-select-all')
  if (!btn || btn.dataset.boundClick) return

  btn.addEventListener(
    'click',
    () => {
      const rows = document.querySelectorAll(
        '.booking-history-card .book-card-2-row'
      )
      if (!rows.length) return

      const allSel = areAllSelected()
      rows.forEach((row) => row.classList.toggle('select', !allSel))

      updateSummary()
    },
    { passive: true }
  )

  btn.dataset.boundClick = '1'
}

function wireSummaryButtons() {
  const bottom = document.querySelector('.booking-history-bottom')
  if (!bottom || bottom.dataset.boundClick) return

  const btnLater = bottom.querySelector('.booking-history-btn.later')
  const btnProceed = bottom.querySelector('.booking-history-btn:not(.later)')

  if (btnLater) {
    btnLater.addEventListener(
      'click',
      () => {
        pushToHome()
      },
      { passive: true }
    )
  }

  if (btnProceed) {
    btnProceed.addEventListener('click', () => {
      const selectedCards = getSelectedCards()
      const refs = selectedCards.map((c) => c.dataset.transRef).filter(Boolean)
      const uniqueRefs = [...new Set(refs)]
      if (uniqueRefs.length === 0) return

      const query = uniqueRefs
        .map((r) => `transaction=${encodeURIComponent(r)}`)
        .join('&')

      push({ route: `/payment?${query}` })
    })
  }

  bottom.dataset.boundClick = '1'
}

async function sendAPIToRemoveItem({ transRef, bookingCode }) {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  let param
  param = NetworkAPI.queryStringFromJson({
    transRef: transRef,
    bookingCode: bookingCode,
  })

  try {
    const response = await service.postMethod({
      api: NetworkAPI.sendCancelBooking + param,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)
  } catch (error) {
    console.error('Login failed:', error)
    pushToLogin()
  }
}

function initBookingHistory() {
  const btn = document.querySelector('.appbar-back')
  btn.onclick = pushToHome

  if (hasInited) return
  hasInited = true
  bindTopTabs()
  loadData()

  if (!new URLSearchParams(location.search).has('tap')) tapSelected('1')

  wireSummaryButtons()
  wireSelectAll()
  updateSummary()
}

function bindTopTabs() {
  const unpaid = document.querySelector('.booking-history-top-type-text.unpaid')
  const pending = document.querySelector(
    '.booking-history-top-type-text.pending'
  )
  const success = document.querySelector(
    '.booking-history-top-type-text.success'
  )

  if (unpaid && !unpaid.dataset.bound) {
    unpaid.addEventListener('click', () => tapSelected('1'))
    unpaid.dataset.bound = '1'
  }
  if (pending && !pending.dataset.bound) {
    pending.addEventListener('click', () => tapSelected('2'))
    pending.dataset.bound = '1'
  }
  if (success && !success.dataset.bound) {
    success.addEventListener('click', () => tapSelected('3'))
    success.dataset.bound = '1'
  }
}

function tapSelected(tap) {
  if (tap === currentTap) return
  currentTap = tap

  const allText = document.querySelectorAll('.booking-history-top-type-text')
  const unpaid = document.querySelector('.booking-history-top-type-text.unpaid')
  const pending = document.querySelector(
    '.booking-history-top-type-text.pending'
  )
  const success = document.querySelector(
    '.booking-history-top-type-text.success'
  )
  const box = document.querySelector('.booking-history-top-type-box')

  const allGroup = document.querySelectorAll('.booking-history-group')
  const unpaidGroup = document.querySelector('.booking-history-group.unpaid')
  const pendingGroup = document.querySelector('.booking-history-group.pending')
  const successGroup = document.querySelector('.booking-history-group.success')
  const hisList = document.querySelector('.booking-history-list')

  allText.forEach((el) => {
    el.classList.remove('select')
  })

  allGroup.forEach((el) => {
    el.style.display = 'none'
  })

  if (tap === '1') {
    hisList.classList.remove('nobottom')
    unpaid?.classList.add('select')
    unpaidGroup.style.display = 'block'
    if (box) box.style.left = 'calc(0.75 * var(--perwidth))'
    getBookingUnpaid()
  } else if (tap === '2') {
    hisList.classList.add('nobottom')
    pending?.classList.add('select')
    pendingGroup.style.display = 'block'
    if (box) box.style.left = 'calc(29.5 * var(--perwidth))'
    getBookingPending()
  } else {
    hisList.classList.add('nobottom')
    success?.classList.add('select')
    successGroup.style.display = 'block'
    if (box) box.style.left = 'calc(58.25 * var(--perwidth))'
    getBookingHistory()
  }
}

function loadData() {
  const params = new URLSearchParams(location.search)
  if (params.has('tap')) {
    const tap = params.get('tap')
    tapSelected(tap)
    params.delete('tap')
    const q = params.toString()
    const newUrl = q ? `${location.pathname}?${q}` : location.pathname
    history.replaceState(history.state, document.title, newUrl)
  }
}

function pushToHome() {
  window.scrollTo(0, 0)
  push({ route: '/' })
}

function pushToLogin() {
  push({ route: '/login' })
}

export default initBookingHistory
