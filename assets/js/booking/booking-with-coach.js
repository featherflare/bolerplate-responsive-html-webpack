import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Storage from '../util/storage.js'
import { push } from '../util/router.js'
import { format } from 'date-fns'
import { enUS } from 'date-fns/locale'
import { openCoachModal } from '../util/modal/coach-modal.js'
import { goToHome } from '../util/navigation.js'
import { createBookingCard } from '../util/bookingCard.js'
import { cancelBookingItem } from '../util/cancleBooking.js'
import { intFrom, formatNumber } from '../util/formatters.js'
import Cookie from '../util/cookie.js'
import { handleApiError } from '../util/errorHandler.js'

//--------------------------- Coach Select Section ------------------------------//
let coachCon
let currentCoachList = []
let coachDocHandlerBound = false
let coachDocHandler = null

async function getCoachList() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  const startedFromPrefetch = maybeStartWithPrefetch()

  try {
    const response = await service.getMethod({
      api: NetworkAPI.getCoachList,
      header: { Authorization: `bearer ${accessToken}` },
    })
    coachCon = response
    if (!startedFromPrefetch) {
      initBookingWithCoach()
    }
  } catch (error) {
    console.error('Login failed:', error)
    handleApiError(error, { message: 'Send topup failed' })
  }
}

const modalState = {
  currentCoach: null,
}

function maybeStartWithPrefetch() {
  try {
    const raw = sessionStorage.getItem('prefetchCoach')
    if (!raw) return false
    sessionStorage.removeItem('prefetchCoach')

    const pre = JSON.parse(raw) || {}
    const coachId = String(pre.coachId || '')
    if (!coachId) return false

    const meta = pre.coachMeta || {}
    const coachType = String(pre.coachType || '')

    selectedCoachMeta = {
      coachId,
      coachName: meta.coachName || '',
      coachNickName: meta.coachNickName || '',
      coachTeam: meta.coachTeam || '',
      coachImg: meta.coachImg || '',
      isHeadCoach: !!meta.isHeadCoach,
      coachType,
    }

    const found = (coachCon || []).find((c) => String(c.coachId) === coachId)
    modalState.currentCoach = found || {
      coachId,
      coachName: meta.coachName || '',
      coachNickName: meta.coachNickName || '',
      coachTeam: meta.coachTeam || '',
      coachImg: meta.coachImg || '',
      isHeadCoach: !!meta.isHeadCoach,
    }

    searchByCoach(coachId)
    return true
  } catch (e) {
    console.warn('prefetchCoach parse failed', e)
    return false
  }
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
  const container = document.querySelector(
    '.booking-with-coach-select-coach-tag'
  )
  if (!container || container.dataset.bound === '1') return

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.booking-with-coach-select-coach-tag-team')
    if (!btn) return
    container
      .querySelectorAll('.booking-with-coach-select-coach-tag-team')
      .forEach((el) => el.classList.remove('active'))
    btn.classList.add('active')
    applyCoachFilter(btn.textContent)
  })

  const active =
    container.querySelector(
      '.booking-with-coach-select-coach-tag-team.active'
    ) || container.querySelector('.booking-with-coach-select-coach-tag-team')
  if (active) {
    container
      .querySelectorAll('.booking-with-coach-select-coach-tag-team')
      .forEach((el) => el.classList.remove('active'))
    active.classList.add('active')
    applyCoachFilter(active.textContent)
  }

  container.dataset.bound = '1'
}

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
    if (!inside) overlay.classList.remove('show') // central modal ก็ปิดเองได้ แต่กันซ้ำ ๆ
  }
  document.addEventListener('click', coachDocHandler, true)
  coachDocHandlerBound = true
}

let selectedCoachMeta = null
let coachSearchData = []
let lastSearchParams = { limit: 20 }

const pagesByCoachId = {}
const lastPageByCoachId = {}
const seenSlotsByCoachId = {}
const slotMapByCoachId = {}
const coachMetaById = {}
const selectedSlots = []
const selectedSlotKeysByCoachId = {}
let summaryRowEl = null
let summaryRefs = null

function pageFrom(res) {
  if (Array.isArray(res)) return res[0] || {}
  return res || {}
}

async function searchByCoach(coachId, page = 1, limit = 20) {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  if (page === 1) {
    Object.keys(pagesByCoachId).forEach((k) => delete pagesByCoachId[k])
    Object.keys(lastPageByCoachId).forEach((k) => delete lastPageByCoachId[k])
    Object.keys(seenSlotsByCoachId).forEach((k) => delete seenSlotsByCoachId[k])
    clearAllSelections()
  }

  lastSearchParams = { limit }

  try {
    const response = await service.postMethod({
      api: NetworkAPI.getBookingSearchbycoach,
      header: { Authorization: `bearer ${accessToken}` },
      body: { page, limit, coachId },
    })
    const pageObj = pageFrom(response)
    coachSearchData = [pageObj]
    pagesByCoachId[coachId] = Number.isFinite(pageObj.currentPage)
      ? pageObj.currentPage
      : 1
    lastPageByCoachId[coachId] = !!pageObj.lastPage
    setTimeout(() => {
      initSelectDate()
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    handleApiError(error, { message: 'Send topup failed' })
  }
}

function renderSelectedCoachHeader(meta) {
  if (!meta) return
  const root = document.querySelector(
    '.booking-with-coach-select-time-coach-profile'
  )
  if (!root) return
  const imgEl = root.querySelector(
    '.booking-with-coach-select-time-coach-profile-img'
  )
  const nameEl = root.querySelector(
    '.booking-with-coach-select-time-coach-profile-name'
  )
  const nickEl = root.querySelector(
    '.booking-with-coach-select-time-coach-profile-nickname'
  )
  const posEl = root.querySelector(
    '.booking-with-coach-select-time-coach-profile-position'
  )
  const teamEl = root.querySelector(
    '.booking-with-coach-select-time-coach-profile-team'
  )

  if (imgEl) {
    const url = meta.coachImg
      ? String(meta.coachImg).replace(/"/g, '&quot;')
      : ''
    imgEl.style.backgroundImage = url ? `url("${url}")` : ''
  }
  if (nameEl) nameEl.textContent = meta.coachName || ''
  if (nickEl) nickEl.textContent = meta.coachNickName || ''
  if (posEl) {
    posEl.style.display = meta.isHeadCoach ? 'block' : 'none'
    posEl.textContent = meta.isHeadCoach ? 'H' : ''
  }
  if (teamEl) {
    const teamName = meta.coachTeam
      ? `@${normalizeTeamName(meta.coachTeam)}`
      : ''
    teamEl.textContent = teamName
  }
}

async function fetchBookingPageForCoach(coachId, page) {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()
  const { limit } = lastSearchParams
  const res = await service.postMethod({
    api: NetworkAPI.getBookingSearchbycoach,
    header: { Authorization: `bearer ${accessToken}` },
    body: { page, limit, coachId },
  })
  const pageObj = pageFrom(res)
  return pageObj || {}
}

function buildSummaryRowHTML(slot) {
  const dt = new Date(slot.date)
  const dayLabel = format(dt, '(eee)', { locale: enUS })
  const dateLabel = format(dt, 'dd MMM.', { locale: enUS })
  const key = slot.__slotKey || slotKey(slot)

  return `
    <div class="book-card-single-row summary" 
         data-coach-id="${slot.__coachId || slot.coachId || ''}" 
         data-slot-key-displayed="${key}">
      <div class="book-card-single-row-left">
        <div class="book-card-single-row-text summary-date">${dateLabel}<span>${dayLabel}</span></div>
        <div class="book-card-single-row-divider">|</div>
        <div class="book-card-single-row-text summary-time">${slot.timeName}</div>
        <div class="book-card-single-row-divider">|</div>
        <div class="book-card-single-row-text summary-court">${slot.courtName}</div>
      </div>
      <div class="book-card-single-row-text medium summary-amount">${slot.courtAmount}</div>
    </div>
  `
}

function ensureSummaryShown() {
  const bottom = document.querySelector(
    '.booking-with-coach-select-time-coach-bottom'
  )
  const listWrap = document.querySelector(
    '.booking-with-coach-select-time-coach-list'
  )
  const selectBtn = document.querySelector(
    '.booking-with-coach-select-time-coach-bottom-btn'
  )

  if (selectedSlots.length === 0) {
    bottom.style.display = 'none'
    listWrap.style.height = 'calc(-58 * var(--perwidth) + 100dvh)'
    if (summaryRowEl) {
      summaryRowEl.remove()
      summaryRowEl = null
    }
    return
  }

  bottom.style.display = 'block'
  listWrap.style.height = 'calc(-102 * var(--perwidth) + 100dvh)'

  const first = selectedSlots[0]
  const newKey = first.__slotKey || slotKey(first)

  const newSummaryHTML = buildSummaryRowHTML(first)
  if (!summaryRowEl) {
    bottom.insertAdjacentHTML('afterbegin', newSummaryHTML)
    summaryRowEl = bottom.firstElementChild
  } else {
    const tempDiv = document.createElement('div')
    tempDiv.innerHTML = newSummaryHTML
    const newSummaryRow = tempDiv.firstElementChild
    summaryRowEl.replaceWith(newSummaryRow)
    summaryRowEl = newSummaryRow
  }

  summaryRowEl.setAttribute('data-count-select', String(selectedSlots.length))
  if (selectedSlots.length > 1) summaryRowEl.classList.add('multi')
  else summaryRowEl.classList.remove('multi')
}

function ensureCoachState(coachId) {
  if (!pagesByCoachId[coachId]) pagesByCoachId[coachId] = 1
  if (!(coachId in lastPageByCoachId)) lastPageByCoachId[coachId] = false
  if (!seenSlotsByCoachId[coachId]) seenSlotsByCoachId[coachId] = new Set()
  if (!slotMapByCoachId[coachId]) slotMapByCoachId[coachId] = new Map()
  if (!selectedSlotKeysByCoachId[coachId])
    selectedSlotKeysByCoachId[coachId] = new Set()
}

function slotKey(book) {
  return `${book.date}|${book.timeId || book.timeName}|${book.courtId || book.courtName}`
}

function createSelectableSlotRowHTML(book, coachId, isSelected) {
  const key = slotKey(book)
  const dt = new Date(book.date)
  const dayLabel = format(dt, '(eee)', { locale: enUS })
  const dateLabel = format(dt, 'dd MMM.', { locale: enUS })

  return `
    <div class="book-card-single-row ${isSelected ? 'select' : ''}" data-coach-id="${coachId}" data-slot-key="${key}" tabindex="0" role="button">
      <div class="book-card-single-row-left">
        <div class="book-card-single-row-text">${dateLabel}<span>${dayLabel}</span></div>
        <div class="book-card-single-row-divider">|</div>
        <div class="book-card-single-row-text">${book.timeName}</div>
        <div class="book-card-single-row-divider">|</div>
        <div class="book-card-single-row-text">${book.courtName}</div>
      </div>
      <div class="book-card-single-row-text medium">${book.courtAmount}</div>
    </div>
  `
}

function appendSlotsToList(listEl, slots, coachId) {
  const seen = seenSlotsByCoachId[coachId]
  const slotMap = slotMapByCoachId[coachId]
  const selectedSet = selectedSlotKeysByCoachId[coachId]

  let newHTML = ''
  slots.forEach((book) => {
    const key = slotKey(book)
    if (seen.has(key)) return
    seen.add(key)
    slotMap.set(key, book)
    const isSelected = selectedSet.has(key)
    newHTML += createSelectableSlotRowHTML(book, coachId, isSelected)
  })

  const loadingEl = listEl.querySelector(
    '.booking-with-coach-select-time-coach-group-list-loading'
  )
  if (loadingEl) {
    loadingEl.insertAdjacentHTML('beforebegin', newHTML)
  } else {
    listEl.innerHTML += newHTML
  }
}

function initSelectDate() {
  setBackBtn(2)
  renderSelectedCoachHeader(selectedCoachMeta)

  const group = document.querySelector(
    '.booking-with-coach-select-time-coach-group'
  )
  const header = document.querySelector(
    '.booking-with-coach-select-time-coach-group-header'
  )

  const coach = coachSearchData[0]
  const coachId = coach.coachId || modalState.currentCoach?.coachId
  if (!coachId) {
    console.warn('No coachId found')
    return
  }

  ensureCoachState(coachId)
  coachMetaById[coachId] = {
    coachId,
    coachName: coach.coachName || modalState.currentCoach?.coachName,
    coachNickName:
      coach.coachNickName || modalState.currentCoach?.coachNickName,
    coachTeam: coach.coachTeam || modalState.currentCoach?.coachTeam,
    coachType: selectedCoachMeta?.coachType || '',
  }

  const list = document.createElement('div')
  list.classList.add('booking-with-coach-select-time-coach-group-list')

  header.innerHTML = `<div class="icon"></div>${coach.locName} <span class="place">${coach.locAddress}</span>`
  appendSlotsToList(list, coach.slots || [], coachId)

  const loadMore = document.createElement('div')
  loadMore.classList.add(
    'booking-with-coach-select-time-coach-group-list-loading'
  )
  loadMore.setAttribute('data-coach-id', coachId)
  loadMore.innerHTML = '[Tap Load more]'
  list.appendChild(loadMore)

  pagesByCoachId[coachId] = Number.isFinite(coach.currentPage)
    ? coach.currentPage
    : 1
  lastPageByCoachId[coachId] = !!coach.lastPage
  if (lastPageByCoachId[coachId]) loadMore.style.display = 'none'

  group.appendChild(list)

  const bottom = document.querySelector(
    '.booking-with-coach-select-time-coach-bottom'
  )
  const listWrap = document.querySelector(
    '.booking-with-coach-select-time-coach-list'
  )
  bottom.style.display = 'none'
  listWrap.style.height = 'calc(-58 * var(--perwidth) + 100dvh)'

  group.addEventListener('click', async (ev) => {
    const clickedRow = ev.target.closest?.('.book-card-single-row')
    if (clickedRow) {
      const coachId = clickedRow.dataset.coachId
      const key = clickedRow.dataset.slotKey
      if (!coachId || !key) return
      ensureCoachState(coachId)

      const selectedSet = selectedSlotKeysByCoachId[coachId]
      const slot = slotMapByCoachId[coachId]?.get(key)
      const coachMeta = coachMetaById[coachId] || { coachId }
      const chosenType =
        coachMeta?.coachType || selectedCoachMeta?.coachType || ''

      if (clickedRow.classList.contains('select')) {
        clickedRow.classList.remove('select')
        selectedSet.delete(key)
        const idx = selectedSlots.findIndex(
          (s) => s.__coachId === coachId && s.__slotKey === key
        )
        if (idx !== -1) selectedSlots.splice(idx, 1)
      } else {
        clickedRow.classList.add('select')
        selectedSet.add(key)
        selectedSlots.push({
          ...slot,
          ...coachMeta,
          coachType: chosenType,
          __coachId: coachId,
          __slotKey: key,
        })
      }

      ensureSummaryShown()
      return
    }

    const btn = ev.target.closest?.(
      '.booking-with-coach-select-time-coach-group-list-loading'
    )
    if (!btn) return
    const coachId = btn.getAttribute('data-coach-id')
    if (!coachId) return
    ensureCoachState(coachId)
    if (lastPageByCoachId[coachId]) return

    const listEl = btn.parentElement
    btn.classList.add('loading')
    const originalText = btn.innerHTML
    btn.innerHTML = 'Loading...'

    try {
      const prev = Number.isFinite(pagesByCoachId[coachId])
        ? pagesByCoachId[coachId]
        : 1
      const nextPage = prev + 1
      const pageObj = await fetchBookingPageForCoach(coachId, nextPage)
      if (!pageObj || !Array.isArray(pageObj.slots)) {
        btn.innerHTML = originalText
        btn.classList.remove('loading')
        return
      }
      appendSlotsToList(listEl, pageObj.slots, coachId)
      const reported = Number.isFinite(pageObj.currentPage)
        ? pageObj.currentPage
        : nextPage
      pagesByCoachId[coachId] = Math.max(prev, reported, nextPage)
      if (pageObj.lastPage) {
        lastPageByCoachId[coachId] = true
        btn.style.display = 'none'
      } else {
        btn.innerHTML = originalText
        btn.classList.remove('loading')
      }
    } catch (e) {
      console.error('Load more failed:', e)
      btn.innerHTML = originalText
      btn.classList.remove('loading')
    }
  })

  bottom.addEventListener('click', async (ev) => {
    const sendindBtn = ev.target.closest?.(
      '.booking-with-coach-select-time-coach-bottom-btn'
    )
    if (sendindBtn) {
      sessionStorage.setItem('selectCoachFrom', 'select')
      const payload = buildBookingPayload()
      confirmBooking(payload)
    }
  })
}

function buildBookingPayload() {
  const mobile = Storage?.profileData?.mobile
  const payload = []
  selectedSlots.forEach((slot) => {
    const obj = {}
    const add = (k, v) => {
      const s = (v ?? '').toString().trim()
      if (s) obj[k] = s
    }
    add('mobileNo', mobile)
    add('bookingDate', slot.date)
    add('locId', slot.locId)
    add('courtId', slot.courtId)
    add('timeId', slot.timeId)
    add('coachId', slot.coachId)
    add('coachType', slot.coachType)
    payload.push(obj)
  })
  return payload
}

function clearAllSelections() {
  selectedSlots.length = 0
  Object.keys(selectedSlotKeysByCoachId).forEach((k) =>
    selectedSlotKeysByCoachId[k].clear?.()
  )
  document
    .querySelectorAll(
      '.booking-with-coach-select-time-coach-group .book-card-single-row.select'
    )
    .forEach((el) => el.classList.remove('select'))

  const bottom = document.querySelector(
    '.booking-with-coach-select-time-coach-bottom'
  )
  const listWrap = document.querySelector(
    '.booking-with-coach-select-time-coach-list'
  )
  if (bottom && listWrap) {
    bottom.style.display = 'none'
    listWrap.style.height = 'calc(-58 * var(--perwidth) + 100dvh)'
  }
  if (summaryRowEl) {
    summaryRowEl.remove()
    summaryRowEl = null
    summaryRefs = null
  }
}

//--------------------------- Confirm Section ------------------------------//

const confirmBookingList = []

function updateSummary() {
  const bottom = document.querySelector('.booking-with-coach-confirm-bottom')
  if (!bottom) return

  const selectedCards = getSelectedCards()
  let total = 0
  selectedCards.forEach((card) => {
    total += intFrom(card.dataset.totalAmount)
  })

  const amountEl = bottom.querySelector('.booking-with-coach-confirm-amount')
  if (amountEl) amountEl.textContent = formatNumber(total)

  const texts = bottom.querySelectorAll('.booking-with-coach-confirm-text')

  if (texts[0]) texts[0].textContent = `${selectedCards.length} bookings`

  const selBtn = document.querySelector(
    '.booking-with-coach-confirm-select-all'
  )
  if (selBtn) {
    selBtn.textContent = areAllSelected() ? 'Unselect all' : 'Select all'
  }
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
    document.querySelectorAll(
      '.booking-with-coach-confirm-card .book-card-2-row.select'
    )
  )
    .map((row) => row.closest('.booking-with-coach-confirm-card'))
    .filter(Boolean)
}

function removeCoachBoxAndUpdate(card) {
  const coachBox = card.querySelector('.booking-with-coach-confirm-select-list')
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
  if (amountEl) amountEl.textContent = formatNumber(newTotal)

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
    const card = createBookingCard(s, {
      classPrefix: 'booking-with-coach-confirm',
    })

    listEl.appendChild(card)
  })

  if (!listEl.dataset.boundClick) {
    listEl.addEventListener('click', async (ev) => {
      const card = ev.target.closest('.booking-with-coach-confirm-card')
      if (!card) return

      const rowEl = ev.target.closest('.book-card-2-row')
      if (rowEl && rowEl.classList.contains('disable')) {
        return
      }

      if (ev.target.closest('.book-card-2-row-close')) {
        const transRef = card.dataset.transRef
        await cancelBookingItem({ transRef, bookingCode: 'COURT' })
        removeSlotByKey(transRef)
        card.remove()
        updateSummary()
        return
      }

      if (ev.target.closest('.booking-with-coach-confirm-coach-close')) {
        const transRef = card.dataset.transRef
        await cancelBookingItem({ transRef, bookingCode: 'COACH' })
        removeCoachBoxAndUpdate(card)
        return
      }

      if (rowEl && !rowEl.classList.contains('disable')) {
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
    '.booking-with-coach-confirm-card .book-card-2-row:not(.disable)'
  )
  const selected = document.querySelectorAll(
    '.booking-with-coach-confirm-card .book-card-2-row.select'
  )
  return rows.length > 0 && selected.length === rows.length
}

function wireSelectAll() {
  const btn = document.querySelector('.booking-with-coach-confirm-select-all')
  if (!btn || btn.dataset.boundClick) return

  btn.addEventListener(
    'click',
    () => {
      const rows = document.querySelectorAll(
        '.booking-with-coach-confirm-card .book-card-2-row:not(.disable)'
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
  const bottom = document.querySelector('.booking-with-coach-confirm-bottom')
  if (!bottom || bottom.dataset.boundClick) return

  const btnLater = bottom.querySelector('.booking-with-coach-confirm-btn.later')
  const btnProceed = bottom.querySelector(
    '.booking-with-coach-confirm-btn:not(.later)'
  )

  if (btnLater) {
    btnLater.addEventListener(
      'click',
      () => {
        goToHome()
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

function initConfirmBookingWithCoach() {
  setBackBtn(3)

  const list = document.querySelector('.booking-with-coach-confirm-list')
  renderSlotsToListWithCoach(list, confirmBookingList)

  document
    .querySelectorAll(
      '.booking-with-coach-confirm-card .book-card-2-row:not(.disable)'
    )
    .forEach((row) => row.classList.add('select'))

  updateSummary()
  wireSummaryButtons()
  wireSelectAll()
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

    initConfirmBookingWithCoach()
  } catch (error) {
    console.error('Login failed:', error)
    handleApiError(error, { message: 'Send topup failed' })
  }
}

//--------------------------- Default Section ------------------------------//

function showStep(step) {
  const bookingWithCoachSelectCoach = document.querySelector(
    '.booking-with-coach-select-coach'
  )
  const bookingWithCoachSelectTime = document.querySelector(
    '.booking-with-coach-select-time'
  )
  const bookingWithCoachConfirm = document.querySelector(
    '.booking-with-coach-confirm'
  )
  const backBtn = document.querySelector('.appbar-back')

  if (step === 1) {
    bookingWithCoachSelectCoach.style.display = 'block'
    bookingWithCoachSelectTime.style.display = 'none'
    bookingWithCoachConfirm.style.display = 'none'
    backBtn.onclick = goToHome
  } else if (step === 2) {
    bookingWithCoachSelectCoach.style.display = 'none'
    bookingWithCoachSelectTime.style.display = 'block'
    bookingWithCoachConfirm.style.display = 'none'
    backBtn.onclick = () => setBackBtn(1)
  } else {
    bookingWithCoachSelectCoach.style.display = 'none'
    bookingWithCoachSelectTime.style.display = 'none'
    bookingWithCoachConfirm.style.display = 'block'
    backBtn.onclick = goToHome
  }
}

function clearCoachState() {
  selectedCoachMeta = null
  modalState.currentCoach = null
  coachSearchData = []
  pagesByCoachId = {}
  lastPageByCoachId = {}
  seenSlotsByCoachId = {}
  slotMapByCoachId = {}
  coachMetaById = {}
  selectedSlotKeysByCoachId = {}
  selectedSlots.length = 0

  const bottom = document.querySelector(
    '.booking-with-coach-select-time-coach-bottom'
  )
  const listWrap = document.querySelector(
    '.booking-with-coach-select-time-coach-list'
  )
  if (bottom) bottom.style.display = 'none'
  if (listWrap) listWrap.style.height = 'calc(-58 * var(--perwidth) + 100dvh)'
  if (summaryRowEl) {
    summaryRowEl.remove()
    summaryRowEl = null
    summaryRefs = null
  }

  const coachListEl = document.querySelector(
    '.booking-with-coach-select-coach-list'
  )
  if (coachListEl) {
    const fresh = coachListEl.cloneNode(false)
    coachListEl.parentNode.replaceChild(fresh, coachListEl)
  }

  const tagBar = document.querySelector('.booking-with-coach-select-coach-tag')
  if (tagBar) {
    const freshTag = tagBar.cloneNode(true)
    tagBar.parentNode.replaceChild(freshTag, tagBar)
  }

  document
    .querySelectorAll('.booking-with-coach-select-coach-card.select')
    .forEach((el) => el.classList.remove('select'))

  sessionStorage.removeItem('prefetchCoach')
}

function setBackBtn(step) {
  if (step === 1) {
    clearCoachState()
    showStep(1)
    getCoachList()
  } else if (step === 2) {
    showStep(2)
  } else {
    showStep(3)
  }
}

function renderCoach(sourceList) {
  const listEl = document.querySelector('.booking-with-coach-select-coach-list')
  if (!listEl) return
  const list = Array.isArray(sourceList) ? sourceList : coachCon || []
  currentCoachList = list
  listEl.innerHTML = ''
  if (list.length === 0) {
    listEl.innerHTML = `<div class="coach-empty">ไม่พบโค้ชในทีมนี้</div>`
  } else {
    const frag = document.createDocumentFragment()
    list.forEach((c, i) => {
      const card = document.createElement('div')
      card.className = 'booking-with-coach-select-coach-card'
      card.dataset.index = String(i)
      const imgUrl = (c.coachImg || '').replace(/"/g, '&quot;')
      card.innerHTML = `
        <div class="booking-with-coach-select-coach-profile">
          <div class="booking-with-coach-select-coach-profile-bg"></div>
          <div class="booking-with-coach-select-coach-profile-team">${c.coachTeam ?? ''}</div>
          <div class="booking-with-coach-select-coach-profile-img" style="background-image:url('${imgUrl}');"></div>
        </div>
        <div class="booking-with-coach-select-coach-fullname">${c.coachName ?? ''}</div>
        <div class="booking-with-coach-select-coach-nickname">${c.coachNickName ?? ''}</div>
      `
      frag.appendChild(card)
    })
    listEl.appendChild(frag)
  }

  listEl.addEventListener('click', (e) => {
    const card = e.target.closest('.booking-with-coach-select-coach-card')
    if (!card || !listEl.contains(card)) return

    listEl
      .querySelectorAll('.booking-with-coach-select-coach-card.select')
      .forEach((el) => el.classList.remove('select'))
    card.classList.add('select')

    const idx = Number(card.dataset.index)
    const coach = currentCoachList?.[idx]
    if (!coach) return
    modalState.currentCoach = coach

    const defaultIdx =
      Array.isArray(coach.coachRate) && coach.coachRate.length > 1 ? 1 : 0

    console.log(coach.coachRate)
    console.log(defaultIdx)

    openCoachModal({ coach, defaultIndex: defaultIdx, showAmount: true })
      .then(({ coachId, type, coachMeta }) => {
        selectedCoachMeta = {
          coachId,
          coachName: coachMeta.coachName,
          coachNickName: coachMeta.coachNickName,
          coachTeam: coachMeta.coachTeam,
          coachImg: coachMeta.coachImg,
          isHeadCoach: coachMeta.isHeadCoach,
          coachType: type,
        }
        return searchByCoach(coachId)
      })
      .catch(() => {})
  })
}

function initBookingWithCoach() {
  showStep(1)
  renderCoach()
  bindSelectTeamFilter()
  bindCoachOutsideCloseOnce()
}

window.addEventListener('DOMContentLoaded', () => {})

export default getCoachList
