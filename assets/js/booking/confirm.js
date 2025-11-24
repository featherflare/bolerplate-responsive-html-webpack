import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Storage from '../util/storage.js'
import { push } from '../util/router.js'
import Cookie from '../util/cookie.js'
import { th, enUS } from 'date-fns/locale'
import Alert from '../util/alert.js'
import { goToHome } from '../util/navigation.js'
import { createBookingCard } from '../util/bookingCard.js'
import { cancelBookingItem } from '../util/cancleBooking.js'
import { intFrom, formatNumber } from '../util/formatters.js'
import { handleApiError } from '../util/errorHandler.js'

const localeMap = { th, en: enUS }

const confirmBookingList = []
let didDefaultSelectAll = false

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

  newBtn.onclick = goToHome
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
  if (amountEl) amountEl.textContent = formatNumber(total)

  const texts = bottom.querySelectorAll('.booking-summary-text')

  if (texts[0]) texts[0].textContent = `${selectedCards.length} bookings`

  const selBtn = document.querySelector('.booking-summary-select-all')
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
  if (amountEl) amountEl.textContent = formatNumber(newTotal)

  updateSummary()
}

function renderSlotsToListWithCoach(listEl, slots) {
  listEl.innerHTML = ''

  slots.forEach((s, slotIdx) => {
    const card = createBookingCard(s, {
      classPrefix: 'booking-summary',
    })

    listEl.appendChild(card)
  })

  if (!listEl.dataset.boundClick) {
    listEl.addEventListener('click', async (ev) => {
      const card = ev.target.closest('.booking-summary-card')
      const rowEl = ev.target.closest('.book-card-2-row')
      if (!card) return

      if (rowEl && rowEl.classList.contains('disable')) {
        // Do nothing for disabled rows
        return
      }

      if (ev.target.closest('.book-card-2-row-close')) {
        const transRef = card.dataset.transRef
        const result = await cancelBookingItem({
          transRef,
          bookingCode: 'COURT',
        })

        if (result?.ok) {
          new Alert().setError({
            header: 'Cancel Booking Successfully',
            desc: 'ท่านยกเลิก Unpaid เรียบร้อย',
          })

          removeSlotByKey(transRef)
          card.remove()
          updateSummary()
        } else {
          new Alert().setError({
            header: 'Cancel Booking False',
            desc: 'ไม่สามารถลบรายการคอร์ทได้ กรุณาลองใหม่อีกครั้ง',
          })
        }
        return
      }

      if (ev.target.closest('.booking-summary-coach-close')) {
        const transRef = card.dataset.transRef
        const result = await cancelBookingItem({
          transRef,
          bookingCode: 'COACH',
        })

        if (result?.ok) {
          new Alert().setError({
            header: 'Cancel Booking Successfully',
            desc: 'ลบโค้ชออกจากรายการแล้ว',
          })

          removeCoachBoxAndUpdate(card)
        } else {
          new Alert().setError({
            header: 'Cancel Booking False',
            desc: 'ไม่สามารถลบโค้ชได้ กรุณาลองใหม่อีกครั้ง',
          })
        }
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

function applyDefaultSelectAllOnce() {
  if (didDefaultSelectAll) return
  document
    .querySelectorAll('.booking-summary-card .book-card-2-row:not(.disable)')
    .forEach((row) => row.classList.add('select'))
  didDefaultSelectAll = true
  updateSummary()
}

function areAllSelected() {
  const rows = document.querySelectorAll(
    '.booking-summary-card .book-card-2-row:not(.disable)'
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
        '.booking-summary-card .book-card-2-row:not(.disable)'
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

function initSearchBooking() {
  console.log('in')
  setBackHome()

  const list = document.querySelector('.booking-summary-list')
  renderSlotsToListWithCoach(list, confirmBookingList)

  applyDefaultSelectAllOnce()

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
    handleApiError(error, { message: 'Confirm booking failed' })
  }
}

export { confirmBooking }
