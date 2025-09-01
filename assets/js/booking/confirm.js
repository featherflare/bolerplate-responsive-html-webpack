import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Storage from '../util/storage.js'
import { push } from '../util/router.js'
import Cookie from '../util/cookie.js'
import { format } from 'date-fns'
import { th, enUS } from 'date-fns/locale'

const localeMap = { th, en: enUS }

const confirmBookingList = []

function setBackHome() {
  console.log('in2')
  const bookingSelectFilter = document.querySelector('.booking-select-filter')
  const bookingRecommended = document.querySelector('.booking-recommended')
  const bookingSelectCoach = document.querySelector('.booking-select-coach')
  const bookingSummary = document.querySelector('.booking-summary')
  const bGImg = document.querySelector('.BG-img')

  bookingSelectFilter.style.display = 'none'
  bookingRecommended.style.display = 'none'
  bookingSelectCoach.style.display = 'none'
  bookingSummary.style.display = 'flex'
  bGImg.style.display = 'block'

  const oldBtn = document.querySelector('.appbar-back')
  const newBtn = oldBtn.cloneNode(true)
  oldBtn.replaceWith(newBtn)

  newBtn.onclick = pushToHome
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
  const bottom = document.querySelector('.booking-summary-bottom')
  if (!bottom) return

  const selectedCards = getSelectedCards()
  let total = 0
  selectedCards.forEach((card) => {
    total += intFrom(card.dataset.totalAmount)
  })

  const amountEl = bottom.querySelector('.booking-summary-amount')
  if (amountEl) amountEl.textContent = fmtNumber(total)

  const texts = bottom.querySelectorAll('.booking-summary-text')

  if (texts[0]) texts[0].textContent = `${selectedCards.length} bookings`

  const selBtn = document.querySelector('.booking-summary-select-all')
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
  const idx = confirmBookingList.findIndex(
    (s) => String(s.transRef) === String(slotKey)
  )
  if (idx > -1) {
    confirmBookingList.splice(idx, 1)
    return true
  }
  return false
}

function getSelectedCards() {
  return Array.from(
    document.querySelectorAll('.booking-summary-card .book-card-2-row.select')
  )
    .map((row) => row.closest('.booking-summary-card'))
    .filter(Boolean)
}

function removeCoachBoxAndUpdate(card) {
  const coachBox = card.querySelector('.booking-summary-select-list')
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

    card.classList.add('booking-summary-card')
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

      coachBox.classList.add('booking-summary-select-list')
      coachHeader.classList.add('booking-summary-coach-header')
      coachHeader.textContent = 'Your Coach'
      coachRow.classList.add('booking-summary-coach-row')
      coachGap.classList.add('booking-summary-coach-gap')
      coachName.classList.add('booking-summary-coach-name')
      coachClose.classList.add('booking-summary-coach-close')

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
      const card = ev.target.closest('.booking-summary-card')
      if (!card) return

      if (ev.target.closest('.book-card-2-row-close')) {
        const transRef = card.dataset.transRef
        await sendAPIToRemoveItem({ transRef, bookingCode: 'COURT' })
        removeSlotByKey(transRef)
        card.remove()
        updateSummary()
        return
      }

      if (ev.target.closest('.booking-summary-coach-close')) {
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
    '.booking-summary-card .book-card-2-row'
  )
  const selected = document.querySelectorAll(
    '.booking-summary-card .book-card-2-row.select'
  )
  return rows.length > 0 && selected.length === rows.length
}

function wireSelectAll() {
  const btn = document.querySelector('.booking-summary-select-all')
  if (!btn || btn.dataset.boundClick) return

  btn.addEventListener(
    'click',
    () => {
      const rows = document.querySelectorAll(
        '.booking-summary-card .book-card-2-row'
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
  const bottom = document.querySelector('.booking-summary-bottom')
  if (!bottom || bottom.dataset.boundClick) return

  const btnLater = bottom.querySelector('.booking-summary-btn.later')
  const btnProceed = bottom.querySelector('.booking-summary-btn:not(.later)')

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

function initSearchBooking() {
  console.log('in')
  setBackHome()

  const list = document.querySelector('.booking-summary-list')
  renderSlotsToListWithCoach(list, confirmBookingList)

  wireSummaryButtons()
  wireSelectAll()
  updateSummary()
}

async function confirmBooking(payload) {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const response = await service.postMethod({
      api: NetworkAPI.getBooking,
      header: { Authorization: `bearer ${accessToken}` },
      body: payload,
    })
    console.log('Response:', response)

    const items = Array.isArray(response.data) ? response.data : [response.data]
    confirmBookingList.length = 0
    confirmBookingList.push(...items)

    initSearchBooking()
  } catch (error) {
    console.error('Login failed:', error)
    pushToLogin()
  }
}

function pushToHome() {
  window.scrollTo(0, 0)
  push({ route: '/' })
}

function pushToLogin() {
  push({ route: '/login' })
}

export { confirmBooking }

// const refs = Array.isArray(response?.data)
//   ? response.data.map((x) => x?.transRef).filter(Boolean)
//   : response?.data?.transRef
//     ? [response.data.transRef]
//     : []

// const uniqueRefs = [...new Set(refs)]
// if (uniqueRefs.length === 0) {
//   console.warn('No transRef found in response')
//   return
// }

// const query = uniqueRefs
//   .map((r) => `transaction=${encodeURIComponent(r)}`)
//   .join('&')

// push({ route: `/payment?${query}` })
