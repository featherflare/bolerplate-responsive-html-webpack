import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import { push } from '../util/router.js'
import Cookie from '../util/cookie.js'
import { goToHome, goToLogin } from '../util/navigation.js'
import { intFrom, formatNumber } from '../util/formatters.js'
import Alert from '../util/alert.js'
import { handleApiError } from '../util/errorHandler.js'
import {
  createBookingCard,
  createPendingGroupCard,
} from '../util/bookingCard.js'
import { cancelBookingItem } from '../util/cancleBooking.js'
let currentTap = null

let hasAutoSelectedUnpaid = false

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

    const unpaidGroup = document.querySelector('.booking-history-group.unpaid')
    const listEl = unpaidGroup.querySelector('.booking-history-group-list')

    console.log(bookingUnpaidList)

    renderSlotsToListWithCoach(listEl, bookingUnpaidList)
    defaultSelectAllIfNeeded()
  } catch (error) {
    console.error('Unpaid failed:', error)
    handleApiError(error, { message: 'Unpaid failed' })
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

    const pendingGroup = document.querySelector(
      '.booking-history-group.pending'
    )
    const listEl = pendingGroup.querySelector('.booking-history-group-list')

    renderPendingGroups(listEl, response)
    console.log(response)
  } catch (error) {
    console.error('Pending failed:', error)
    handleApiError(error, { message: 'Unpaid failed' })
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

    const successGroup = document.querySelector(
      '.booking-history-group.success'
    )
    const listEl = successGroup.querySelector('.booking-history-group-list')

    renderSlotsToListWithCoach(listEl, response)
  } catch (error) {
    console.error('History failed:', error)
    handleApiError(error, { message: 'Unpaid failed' })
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
  if (amountEl) amountEl.textContent = formatNumber(total)

  const texts = bottom.querySelectorAll('.booking-history-text')

  if (texts[0]) texts[0].textContent = `${selectedCards.length} bookings`

  const selBtn = document.querySelector('.booking-history-select-all')
  if (selBtn) {
    selBtn.textContent = areAllSelected() ? 'Unselect all' : 'Select all'
  }
}

function defaultSelectAllIfNeeded() {
  if (currentTap !== '1' || hasAutoSelectedUnpaid) return
  const rows = document.querySelectorAll(
    '.booking-history-group.unpaid .book-card-2-row:not(.disable)'
  )
  rows.forEach((row) => row.classList.add('select'))
  hasAutoSelectedUnpaid = true
  updateSummary()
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
  if (amountEl) amountEl.textContent = formatNumber(newTotal)

  updateSummary()
}

function showCancelAlert({ context, what, ok }) {
  const a = new Alert()
  if (context === 'unpaid') {
    if (ok) {
      a.setError({
        header: 'Cancel Booking Successfully',
        desc:
          what === 'COACH'
            ? 'ลบโค้ชออกจากรายการแล้ว'
            : 'ท่านยกเลิก Unpaid เรียบร้อย',
      })
    } else {
      a.setError({
        header: 'Cancel Booking Failed',
        desc:
          what === 'COACH'
            ? 'ไม่สามารถลบโค้ชได้ กรุณาลองใหม่อีกครั้ง'
            : 'ไม่สามารถลบรายการคอร์ทได้ กรุณาลองใหม่อีกครั้ง',
      })
    }
    return
  }

  if (context === 'pending') {
    if (ok) {
      a.setError({
        header: 'Cancel Group Successfully',
        desc: 'ยกเลิกคำสั่งชำระเงินของรายการนี้แล้ว',
      })
    } else {
      a.setError({
        header: 'Cancel Group Failed',
        desc: 'ไม่สามารถยกเลิกรายการชำระเงินได้ กรุณาลองใหม่',
      })
    }
    return
  }

  // success
  if (ok) {
    a.setError({
      header: 'Cancel Successfully',
      desc:
        what === 'COACH'
          ? 'ท่านยกเลิก Coach เรียบร้อยท่านจะได้รับเงินคืนผ่านช่องท่าน Wallet'
          : 'ท่านยกเลิก Court เรียบร้อยท่านจะได้รับเงินคืนผ่านช่องท่าน Wallet',
    })
  } else {
    a.setError({
      header: 'Cancel Failed',
      desc:
        what === 'COACH'
          ? 'ไม่สามารถนำโค้ชออกได้ กรุณาลองใหม่'
          : 'ไม่สามารถยกเลิกรายการได้ กรุณาลองใหม่',
    })
  }
}

function renderSlotsToListWithCoach(listEl, slots, options = {}) {
  const { selectable = true, removable = true, context = 'unpaid' } = options
  listEl.innerHTML = ''

  slots.forEach((s, slotIdx) => {
    const card = createBookingCard(s, {
      classPrefix: 'booking-history',
      removable: removable,
    })

    listEl.appendChild(card)
  })

  if (!listEl.dataset.boundClick) {
    listEl.addEventListener('click', async (ev) => {
      const card = ev.target.closest('.booking-history-card')
      if (!card) return

      const rowEl = ev.target.closest('.book-card-2-row')
      if (rowEl && rowEl.classList.contains('disable')) {
        return
      }

      if (ev.target.closest('.book-card-2-row-close')) {
        const transRef = card.dataset.transRef
        const result = await cancelBookingItem({
          transRef,
          bookingCode: 'COURT',
        })
        showCancelAlert({
          context: currentTap === '1' ? 'unpaid' : 'success',
          what: 'COURT',
          ok: result?.ok,
        })
        if (result?.ok) {
          removeSlotByKey(transRef)
          card.remove()
          updateSummary()
        }
        return
      }

      if (ev.target.closest('.booking-history-coach-close')) {
        const transRef = card.dataset.transRef
        const result = await cancelBookingItem({
          transRef,
          bookingCode: 'COACH',
        })
        showCancelAlert({
          context: currentTap === '1' ? 'unpaid' : 'success',
          what: 'COACH',
          ok: result?.ok,
        })
        if (result?.ok) {
          removeCoachBoxAndUpdate(card)
        }
        return
      }

      if (rowEl && currentTap === '1' && !rowEl.classList.contains('disable')) {
        rowEl.classList.toggle('select')
        updateSummary()
      }
    })
    listEl.dataset.boundClick = '1'
  }

  updateSummary()
}

function routeToPending(paymentRef) {
  sessionStorage.setItem('historyTap', '2')

  push({
    route: `/payment?paymentRef=${encodeURIComponent(paymentRef)}`,
  })
}

function renderPendingGroups(listEl, groups) {
  console.log('in')
  listEl.innerHTML = ''

  const data = Array.isArray(groups) ? groups : []

  data.forEach((g) => {
    const card = createPendingGroupCard(g)

    listEl.appendChild(card)
  })

  if (!listEl.dataset.boundClickPending) {
    listEl.addEventListener('click', async (ev) => {
      const card = ev.target.closest('.booking-history-card')
      if (!card || card.dataset.kind !== 'pending') return

      if (ev.target.closest('.book-card-2-row-close')) {
        const paymentRef = card.dataset.paymentRef
        const result = await cancelBookingItem({ paymentRef })
        showCancelAlert({ context: 'pending', what: 'GROUP', ok: result?.ok })
        if (result?.ok) card.remove()
        return
      }

      if (!ev.target.closest('.book-card-2-row-close')) {
        const paymentRef = card.dataset.paymentRef
        if (paymentRef) routeToPending(paymentRef)
      }
    })
    listEl.dataset.boundClickPending = '1'
  }
}

function areAllSelected() {
  const rows = document.querySelectorAll(
    '.booking-history-card .book-card-2-row:not(.disable)'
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
      if (currentTap !== '1') return
      const rows = document.querySelectorAll(
        '.booking-history-card .book-card-2-row:not(.disable)'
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

function setSelectAllVisibility(show) {
  const btn = document.querySelector('.booking-history-select-all')
  if (!btn) return
  btn.style.display = show ? '' : 'none'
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

function initBookingHistory() {
  const btn = document.querySelector('.appbar-back')
  btn.onclick = goToHome

  const didApplyTap = loadData()
  if (!didApplyTap && !currentTap) {
    tapSelected('1')
  }

  bindTopTabs()
  wireSummaryButtons()
  wireSelectAll()

  updateSummary()
}

function bindTopTabs() {
  console.log('in')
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
  console.log(tap)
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
  const bottom = document.querySelector('.booking-history-bottom')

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
    bottom.style.display = 'block'
    setSelectAllVisibility(true)
    if (box) box.style.left = 'calc(0.75 * var(--perwidth))'
    getBookingUnpaid()
  } else if (tap === '2') {
    hisList.classList.add('nobottom')
    pending?.classList.add('select')
    pendingGroup.style.display = 'block'
    bottom.style.display = 'none'
    setSelectAllVisibility(false)
    if (box) box.style.left = 'calc(29.5 * var(--perwidth))'
    getBookingPending()
  } else {
    hisList.classList.add('nobottom')
    success?.classList.add('select')
    successGroup.style.display = 'block'
    bottom.style.display = 'none'
    setSelectAllVisibility(false)
    if (box) box.style.left = 'calc(58.25 * var(--perwidth))'
    getBookingHistory()
  }
}

function loadData() {
  const ssTap = sessionStorage.getItem('historyTap')
  if (ssTap) {
    sessionStorage.removeItem('historyTap')
    tapSelected(ssTap)
    history.replaceState(history.state, document.title, location.pathname)
    return true
  }

  const params = new URLSearchParams(location.search)
  if (params.has('tap')) {
    const tap = params.get('tap')
    tapSelected(tap)
    params.delete('tap')
    const q = params.toString()
    const newUrl = q ? `${location.pathname}?${q}` : location.pathname
    history.replaceState(history.state, document.title, newUrl)
    return true
  }
  return false
}

export default initBookingHistory
