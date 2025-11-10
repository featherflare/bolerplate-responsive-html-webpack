import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Storage from '../util/storage.js'
import { push } from '../util/router.js'
import Cookie from '../util/cookie.js'
import { initBooking } from './booking.js'
import { format } from 'date-fns'
import { enUS } from 'date-fns/locale'
import { getCoachDetail } from './select-coach.js'

let searchData
let lastSearchParams = { date: null, courtId: null, timeId: null, limit: 20 }

const pagesByLocId = {}
const lastPageByLocId = {}
const seenSlotsByLocId = {}

const slotMapByLocId = {}
const locMetaById = {}
const selectedSlots = []
const selectedSlotKeysByLocId = {}
// let recommendData

let summaryRowEl = null
let summaryRefs = null

function buildSummaryRowFrom(slot) {
  // สร้าง row ครั้งเดียวจาก slot ตัวแรกที่ถูกเลือก
  const summaryRow = document.createElement('div')
  const left = document.createElement('div')
  const t1 = document.createElement('div')
  const t2 = document.createElement('div')
  const t3 = document.createElement('div')
  const t4 = document.createElement('div')
  const d1 = document.createElement('div')
  const d2 = document.createElement('div')

  summaryRow.classList.add('book-card-single-row', 'summary')
  left.classList.add('book-card-single-row-left')
  t1.classList.add('book-card-single-row-text', 'summary-date')
  t2.classList.add('book-card-single-row-text', 'summary-time')
  t3.classList.add('book-card-single-row-text', 'summary-court')
  t4.classList.add('book-card-single-row-text', 'summary-amount')
  d1.classList.add('book-card-single-row-divider')
  d2.classList.add('book-card-single-row-divider')

  d1.innerHTML = '|'
  d2.innerHTML = '|'

  summaryRow.dataset.locId = slot.__locId || slot.locId || ''
  summaryRow.dataset.slotKeyDisplayed = slot.__slotKey || slotKey(slot)

  t1.innerHTML = `${format(new Date(slot.date), 'dd MMM.', { locale: enUS })}<span>${format(new Date(slot.date), '(eee)', { locale: enUS })}</span>`
  left.appendChild(t1)
  left.appendChild(d1)

  t2.textContent = slot.timeName
  left.appendChild(t2)
  left.appendChild(d2)

  t3.textContent = slot.courtName
  left.appendChild(t3)

  summaryRow.appendChild(left)

  t4.classList.add('medium')
  t4.textContent = slot.courtAmount
  summaryRow.appendChild(t4)

  summaryRefs = {
    dateEl: t1,
    timeEl: t2,
    courtEl: t3,
    amountEl: t4,
  }

  return summaryRow
}

function updateSummaryRowFrom(slot) {
  if (!summaryRowEl || !summaryRefs) return
  summaryRowEl.dataset.locId = slot.__locId || slot.locId || ''
  summaryRowEl.dataset.slotKeyDisplayed = slot.__slotKey || slotKey(slot)

  summaryRefs.dateEl.innerHTML = `${format(new Date(slot.date), 'dd MMM.', { locale: enUS })}<span>${format(new Date(slot.date), '(eee)', { locale: enUS })}</span>`
  summaryRefs.timeEl.textContent = slot.timeName
  summaryRefs.courtEl.textContent = slot.courtName
  summaryRefs.amountEl.textContent = slot.courtAmount
}

function ensureSummaryShown() {
  const bottom = document.querySelector('.booking-recommended-bottom')
  const listWrap = document.querySelector('.booking-recommended-list')
  const selectBtn = document.querySelector('.booking-recommended-select-btn')

  if (selectedSlots.length === 0) {
    bottom.style.display = 'none'
    listWrap.style.height = 'calc(-35 * var(--perwidth) + 100dvh)'
    if (summaryRowEl) {
      summaryRowEl.remove()
      summaryRowEl = null
      summaryRefs = null
    }
    return
  }

  bottom.style.display = 'block'
  listWrap.style.height = 'calc(-79 * var(--perwidth) + 100dvh)'

  const first = selectedSlots[0]
  const newKey = first.__slotKey || slotKey(first)

  if (!summaryRowEl) {
    summaryRowEl = buildSummaryRowFrom(first)
    bottom.insertBefore(summaryRowEl, selectBtn)
  } else {
    const currentKey = summaryRowEl.dataset.slotKeyDisplayed
    if (currentKey !== newKey) {
      updateSummaryRowFrom(first)
    }
  }

  summaryRowEl.setAttribute('data-count-select', String(selectedSlots.length))
  if (selectedSlots.length > 1) summaryRowEl.classList.add('multi')
  else summaryRowEl.classList.remove('multi')
}

function ensureLocState(locId) {
  if (!pagesByLocId[locId]) pagesByLocId[locId] = 1
  if (!(locId in lastPageByLocId)) lastPageByLocId[locId] = false
  if (!seenSlotsByLocId[locId]) seenSlotsByLocId[locId] = new Set()
  if (!slotMapByLocId[locId]) slotMapByLocId[locId] = new Map()
  if (!selectedSlotKeysByLocId[locId])
    selectedSlotKeysByLocId[locId] = new Set()
}

function slotKey(book) {
  return `${book.date}|${book.timeId || book.timeName}|${book.courtId || book.courtName}`
}

function appendSlotsToList(listEl, slots, locId) {
  const seen = seenSlotsByLocId[locId]
  const slotMap = slotMapByLocId[locId]
  const selectedSet = selectedSlotKeysByLocId[locId]

  slots.forEach((book) => {
    const key = slotKey(book)
    if (seen.has(key)) return
    seen.add(key)
    slotMap.set(key, book)

    const row = document.createElement('div')
    const left = document.createElement('div')
    const t1 = document.createElement('div')
    const t2 = document.createElement('div')
    const t3 = document.createElement('div')
    const t4 = document.createElement('div')
    const d1 = document.createElement('div')
    const d2 = document.createElement('div')

    row.classList.add('book-card-single-row')
    left.classList.add('book-card-single-row-left')
    t1.classList.add('book-card-single-row-text')
    t2.classList.add('book-card-single-row-text')
    t3.classList.add('book-card-single-row-text')
    t4.classList.add('book-card-single-row-text')
    d1.classList.add('book-card-single-row-divider')
    d2.classList.add('book-card-single-row-divider')

    row.dataset.locId = locId
    row.dataset.slotKey = key

    row.tabIndex = 0
    row.setAttribute('role', 'button')

    d1.innerHTML = '|'
    d2.innerHTML = '|'

    t1.innerHTML = `${format(new Date(book.date), 'dd MMM.', { locale: enUS })}<span>${format(new Date(book.date), '(eee)', { locale: enUS })}</span>`
    left.appendChild(t1)
    left.appendChild(d1)

    t2.innerHTML = book.timeName
    left.appendChild(t2)
    left.appendChild(d2)

    t3.innerHTML = book.courtName
    left.appendChild(t3)

    row.appendChild(left)

    t4.classList.add('medium')
    t4.innerHTML = book.courtAmount
    row.appendChild(t4)

    if (selectedSet.has(key)) row.classList.add('select')

    listEl.insertBefore(
      row,
      listEl.querySelector('.booking-recommended-group-list-loading')
    )
  })
}

function setBackBTN() {
  const bookingSelectFilter = document.querySelector('.booking-select-filter')
  const bookingRecommended = document.querySelector('.booking-recommended')
  const bookingSelectCoach = document.querySelector('.booking-select-coach')
  const bookingSummary = document.querySelector('.booking-summary')
  const bGImg = document.querySelector('.BG-img')

  bookingSelectFilter.style.display = 'none'
  bookingRecommended.style.display = 'block'
  bookingSelectCoach.style.display = 'none'
  bookingSummary.style.display = 'none'
  bGImg.style.display = 'none'

  const backBtn = document.querySelector('.appbar-back')
  backBtn.onclick = backToSelectFilter
}

function initSearchBooking() {
  setBackBTN()

  const bookingRecommendedGroup = document.querySelector(
    '.booking-recommended-group'
  )

  if (bookingRecommendedGroup) {
    bookingRecommendedGroup
      .querySelectorAll('.booking-recommended-group-list')
      .forEach((el) => el.remove())
  }

  let bookingRecommendedGroupHeader = bookingRecommendedGroup.querySelector(
    '.booking-recommended-group-header'
  )
  if (!bookingRecommendedGroupHeader) {
    bookingRecommendedGroupHeader = document.createElement('div')
    bookingRecommendedGroupHeader.className = 'booking-recommended-group-header'
    bookingRecommendedGroup.appendChild(bookingRecommendedGroupHeader)
  }

  console.log(searchData.length)

  if (searchData.length > 1) {
    bookingRecommendedGroupHeader.innerHTML = `<div class="icon"></div><span class="place">All Location</span>`
    searchData.forEach((loc) => {
      ensureLocState(loc.locId)
      locMetaById[loc.locId] = {
        locId: loc.locId,
        locName: loc.locName,
        locAddress: loc.locAddress,
      }

      const list = document.createElement('div')
      list.classList.add('booking-recommended-group-list')

      const header = document.createElement('div')
      header.classList.add('booking-recommended-group-list-header')
      header.innerHTML = `${loc.locName} <span>${loc.locAddress}</span>`
      list.appendChild(header)

      appendSlotsToList(list, loc.slots || [], loc.locId)

      const loadMore = document.createElement('div')
      loadMore.classList.add('booking-recommended-group-list-loading')
      loadMore.setAttribute('data-loc-id', loc.locId)
      loadMore.innerHTML = '[Tap Load more]'
      list.appendChild(loadMore)

      pagesByLocId[loc.locId] = loc.currentPage || 1
      lastPageByLocId[loc.locId] = !!loc.lastPage
      if (lastPageByLocId[loc.locId]) loadMore.style.display = 'none'

      bookingRecommendedGroup.appendChild(list)
    })
  } else {
    const loc = searchData[0]
    ensureLocState(loc.locId)

    locMetaById[loc.locId] = {
      locId: loc.locId,
      locName: loc.locName,
      locAddress: loc.locAddress,
    }

    const list = document.createElement('div')
    list.classList.add('booking-recommended-group-list')

    bookingRecommendedGroupHeader.innerHTML = `<div class="icon"></div>${loc.locName} <span class="place">${loc.locAddress}</span>`

    appendSlotsToList(list, loc.slots || [], loc.locId)

    const loadMore = document.createElement('div')
    loadMore.classList.add('booking-recommended-group-list-loading')
    loadMore.setAttribute('data-loc-id', loc.locId)
    loadMore.innerHTML = '[Tap Load more]'
    list.appendChild(loadMore)

    pagesByLocId[loc.locId] = loc.currentPage || 1
    lastPageByLocId[loc.locId] = !!loc.lastPage
    if (lastPageByLocId[loc.locId]) loadMore.style.display = 'none'

    bookingRecommendedGroup.appendChild(list)
  }

  const bookingRecommendedBottom = document.querySelector(
    '.booking-recommended-bottom'
  )
  const bookingRecommendedList = document.querySelector(
    '.booking-recommended-list'
  )

  bookingRecommendedBottom.style.display = 'none'
  bookingRecommendedList.style.height = 'calc(-35 * var(--perwidth) + 100dvh)'

  if (!bookingRecommendedGroup.dataset.boundClick) {
    bookingRecommendedGroup.addEventListener(
      'click',
      async (ev) => {
        const clickedRow = ev.target.closest?.('.book-card-single-row')
        if (clickedRow) {
          const locId = clickedRow.dataset.locId
          const key = clickedRow.dataset.slotKey
          if (!locId || !key) return
          ensureLocState(locId)

          const selectedSet = selectedSlotKeysByLocId[locId]
          const slot = slotMapByLocId[locId]?.get(key)
          const locMeta = locMetaById[locId] || { locId }

          if (clickedRow.classList.contains('select')) {
            clickedRow.classList.remove('select')
            selectedSet.delete(key)
            const idx = selectedSlots.findIndex(
              (s) => s.__locId === locId && s.__slotKey === key
            )
            if (idx !== -1) selectedSlots.splice(idx, 1)
          } else {
            clickedRow.classList.add('select')
            selectedSet.add(key)
            selectedSlots.push({
              ...slot,
              ...locMeta,
              __locId: locId,
              __slotKey: key,
            })
          }

          ensureSummaryShown()
          return
        }

        const btn = ev.target.closest?.(
          '.booking-recommended-group-list-loading'
        )
        if (!btn) return

        const locId = btn.getAttribute('data-loc-id')
        if (!locId) return
        ensureLocState(locId)
        if (lastPageByLocId[locId]) return

        const listEl = btn.parentElement
        btn.classList.add('loading')
        const originalText = btn.innerHTML
        btn.innerHTML = 'Loading...'

        try {
          const nextPage = (pagesByLocId[locId] || 1) + 1
          const data = await fetchBookingPageForLoc(locId, nextPage)

          if (!data || !Array.isArray(data.slots)) {
            btn.innerHTML = originalText
            btn.classList.remove('loading')
            return
          }

          appendSlotsToList(listEl, data.slots, locId)

          pagesByLocId[locId] = data.currentPage || nextPage
          if (data.lastPage) {
            lastPageByLocId[locId] = true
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
      },
      { passive: true }
    )
    bookingRecommendedGroup.dataset.boundClick = '1'
  }

  bookingRecommendedBottom.addEventListener('click', async (ev) => {
    const sendindBtn = ev.target.closest?.('.booking-recommended-select-btn')
    if (sendindBtn) {
      sessionStorage.setItem('selectCoachFrom', 'select')
      getCoachDetail(selectedSlots)
    }
  })
}

function backToSelectFilter() {
  const bookingSelectFilter = document.querySelector('.booking-select-filter')
  const bookingRecommended = document.querySelector('.booking-recommended')
  const bookingSelectCoach = document.querySelector('.booking-select-coach')
  const bookingSummary = document.querySelector('.booking-summary')

  bookingSelectFilter.style.display = 'block'
  bookingRecommended.style.display = 'none'
  bookingSelectCoach.style.display = 'none'
  bookingSummary.style.display = 'none'

  const backBtn = document.querySelector('.appbar-back')
  if (backBtn) backBtn.onclick = pushToHome
}
function clearAllSelections() {
  selectedSlots.length = 0
  Object.keys(selectedSlotKeysByLocId).forEach((k) =>
    selectedSlotKeysByLocId[k].clear?.()
  )

  document
    .querySelectorAll('.booking-recommended-group .book-card-single-row.select')
    .forEach((el) => el.classList.remove('select'))

  const bottom = document.querySelector('.booking-recommended-bottom')
  const listWrap = document.querySelector('.booking-recommended-list')
  if (bottom && listWrap) {
    bottom.style.display = 'none'
    listWrap.style.height = 'calc(-35 * var(--perwidth) + 100dvh)'
  }

  if (summaryRowEl) {
    summaryRowEl.remove()
    summaryRowEl = null
    summaryRefs = null
  }
}

async function searchBookingData(
  date,
  courtId,
  locId,
  timeId,
  page = 1,
  limit = 20
) {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  if (page === 1) {
    Object.keys(pagesByLocId).forEach((k) => delete pagesByLocId[k])
    Object.keys(lastPageByLocId).forEach((k) => delete lastPageByLocId[k])
    Object.keys(seenSlotsByLocId).forEach((k) => delete seenSlotsByLocId[k])

    clearAllSelections()
  }

  lastSearchParams = { date, courtId, timeId, limit }

  try {
    const response = await service.postMethod({
      api: NetworkAPI.getBookingSearch,
      header: { Authorization: `bearer ${accessToken}` },
      body: {
        page,
        limit,
        date: date.length > 0 ? date : null,
        courtId: courtId.length > 0 ? courtId : null,
        timeId: timeId.length > 0 ? timeId : null,
        locId: locId,
      },
    })
    console.log('Response:', response)

    searchData = response
    initSearchBooking()
  } catch (error) {
    console.error('Login failed:', error)
    pushToLogin()
  }

  //   try {
  //     const response = await service.postMethod({
  //       api: NetworkAPI.getBookingRecommendation,
  //       header: { Authorization: `bearer ${accessToken}` },
  //       body: {
  //         date: date.length > 0 ? date : null,
  //         courtId: courtId.length > 0 ? courtId : null,
  //         timeId: timeId.length > 0 ? timeId : null,
  //         locId: locId,
  //       },
  //     })
  //     console.log('Response:', response)

  //     recommendData = response
  //   } catch (error) {
  //     console.error('Login failed:', error)
  //     // pushToLogin()
  //   }
}

async function fetchBookingPageForLoc(locId, page) {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()
  const { date, courtId, timeId, limit } = lastSearchParams

  const body = {
    page,
    limit,
    date: date && date.length > 0 ? date : null,
    courtId: courtId && courtId.length > 0 ? courtId : null,
    timeId: timeId && timeId.length > 0 ? timeId : null,
    locId: [locId],
  }

  const res = await service.postMethod({
    api: NetworkAPI.getBookingSearch,
    header: { Authorization: `bearer ${accessToken}` },
    body,
  })

  const data = Array.isArray(res)
    ? res.find((r) => r.locId === locId) || res[0]
    : res
  return data
}

function pushToLogin() {
  push({ route: '/login' })
}

function pushToHome() {
  window.scrollTo(0, 0)
  selectedDates = []
  selectedCourt = []
  selectedTime = []
  push({ route: '/' })
}

export { searchBookingData, setBackBTN }
