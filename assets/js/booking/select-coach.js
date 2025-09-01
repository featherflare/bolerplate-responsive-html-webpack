import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Storage from '../util/storage.js'
import { push } from '../util/router.js'
import Cookie from '../util/cookie.js'
import { format } from 'date-fns'
import { enUS } from 'date-fns/locale'
import { setBackBTN } from './select.js'
import { confirmBooking } from './confirm.js'
import { initBooking } from './booking.js'

const selectedSlotsWithCoach = []

function backToSearchBooking() {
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

  setBackBTN()
}

function backToBookingFilter() {
  const bookingSelectFilter = document.querySelector('.booking-select-filter')
  const bookingRecommended = document.querySelector('.booking-recommended')
  const bookingSelectCoach = document.querySelector('.booking-select-coach')
  const bookingSummary = document.querySelector('.booking-summary')
  const bGImg = document.querySelector('.BG-img')

  bookingSelectFilter.style.display = 'block'
  bookingRecommended.style.display = 'none'
  bookingSelectCoach.style.display = 'none'
  bookingSummary.style.display = 'none'
  bGImg.style.display = 'none'

  const backBtn = document.querySelector('.appbar-back')
  const newBtn = backBtn.cloneNode(true)
  backBtn.replaceWith(newBtn)
}

function setBackBtn() {
  console.log('in2')
  const bookingSelectFilter = document.querySelector('.booking-select-filter')
  const bookingRecommended = document.querySelector('.booking-recommended')
  const bookingSelectCoach = document.querySelector('.booking-select-coach')
  const bookingSummary = document.querySelector('.booking-summary')
  const bGImg = document.querySelector('.BG-img')

  bookingSelectFilter.style.display = 'none'
  bookingRecommended.style.display = 'none'
  bookingSelectCoach.style.display = 'block'
  bookingSummary.style.display = 'none'
  bGImg.style.display = 'block'

  const oldBtn = document.querySelector('.appbar-back')
  const newBtn = oldBtn.cloneNode(true)
  oldBtn.replaceWith(newBtn)

  const from = sessionStorage.getItem('selectCoachFrom') || 'booking'

  if (from === 'select') {
    newBtn.addEventListener('click', backToSearchBooking)
  } else {
    newBtn.addEventListener('click', backToBookingFilter)
  }
}

function initSearchBooking() {
  console.log('in')
  setBackBtn()

  const bookingSelectCoachList = document.querySelector(
    '.booking-select-coach-list'
  )

  renderSlotsToListWithCoach(bookingSelectCoachList, selectedSlotsWithCoach)

  const confirmBtn = document.querySelector('.booking-select-coach-btn')
  if (confirmBtn && !confirmBtn.dataset.bound) {
    confirmBtn.addEventListener('click', () => {
      const payload = buildBookingPayload()
      console.log(JSON.stringify(payload, null, 2))
      confirmBooking(payload)
    })
    confirmBtn.dataset.bound = '1'
  }

  updateSummary()
}

function intFrom(val) {
  if (val == null) return 0
  const s = String(val).trim()
  if (!s) return 0
  // ตัดทุกอย่างหลังจุด
  const head = s.split('.')[0].replace(/[^\d]/g, '')
  return head ? parseInt(head, 10) : 0
}

function fmtPerHour(intAmount) {
  return `${intAmount} Bth./Hr`
}

function fmtNumber(n) {
  try {
    return new Intl.NumberFormat('en-US').format(Number(n) || 0)
  } catch {
    return String(n)
  }
}
function updateSummary() {
  const bottom = document.querySelector('.booking-select-coach-bottom')
  if (!bottom) return

  const cards = document.querySelectorAll('.booking-select-coach-card')
  let total = 0
  cards.forEach((card) => {
    const base = intFrom(card.dataset.baseAmount)
    const coach = intFrom(card.dataset.coachAmount)
    total += base + coach
  })

  const amountEl = bottom.querySelector('.booking-select-coach-amount')
  if (amountEl) amountEl.textContent = fmtNumber(total)

  const texts = bottom.querySelectorAll('.booking-select-coach-text')
  if (texts[0]) texts[0].textContent = `${cards.length} bookings`
}

function buildBookingPayload() {
  const cards = document.querySelectorAll('.booking-select-coach-card')
  const mobile = Storage?.profileData?.mobile

  const payload = []
  cards.forEach((card) => {
    const obj = {}
    const add = (key, val) => {
      if (val == null) return
      const s = String(val).trim()
      if (s !== '') obj[key] = s
    }

    add('mobileNo', mobile)
    add('bookingDate', card.dataset.date)
    add('locId', card.dataset.locId)
    add('courtId', card.dataset.courtId)
    add('timeId', card.dataset.timeId)
    add('coachId', card.dataset.coachId)
    add('coachType', card.dataset.coachType)

    payload.push(obj)
  })

  return payload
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

function removeSlotByKey(slotKey) {
  const idx = selectedSlotsWithCoach.findIndex((s) => {
    const key = s.__slotKey || `${s.locId}|${s.date}|${s.timeId}|${s.courtId}`
    return key === slotKey
  })
  if (idx > -1) {
    selectedSlotsWithCoach.splice(idx, 1)
    return true
  }
  return false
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

    card.classList.add('booking-select-coach-card')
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

    card.dataset.slotIndex = String(slotIdx)
    card.dataset.date = s.date
    card.dataset.locId = s.locId || ''
    card.dataset.timeId = s.timeId || ''
    card.dataset.courtId = s.courtId
    card.dataset.slotKey =
      s.__slotKey || `${s.locId}|${s.date}|${s.timeId}|${s.courtId}`
    card.dataset.coachId = ''
    card.dataset.coachType = ''

    location.textContent = s.locName || ''
    row.appendChild(location)

    header.append('Court : ')
    courtSpan.textContent = s.courtName || ''
    header.appendChild(courtSpan)
    header.appendChild(teamSpan)
    row.appendChild(header)

    try {
      dateEl.textContent = format(new Date(s.date), 'dd MMM yy', {
        locale: enUS,
      })
    } catch {
      dateEl.textContent = s.date || ''
    }
    div1.textContent = '|'
    timeEl.textContent = s.timeName || ''

    timeWrap.appendChild(dateEl)
    timeWrap.appendChild(div1)
    timeWrap.appendChild(timeEl)
    detail.appendChild(timeWrap)

    const baseInt = intFrom(s.courtAmount)
    card.dataset.baseAmount = String(baseInt)
    card.dataset.coachAmount = '0'
    amount.textContent = String(baseInt)
    detail.appendChild(amount)

    row.appendChild(detail)
    row.appendChild(close)
    card.appendChild(row)

    if (Array.isArray(s.coach) && s.coach.length > 0) {
      const coachBox = document.createElement('div')
      const coachHeader = document.createElement('div')
      const coachGroup = document.createElement('div')

      coachBox.classList.add('booking-select-coach-select-list')
      coachHeader.classList.add('booking-select-coach-select-list-header')
      coachHeader.textContent = 'Pick Your Coach'
      coachGroup.classList.add('booking-select-coach-select-list-group')

      s.coach.forEach((c, coachIdx) => {
        const item = document.createElement('div')
        item.classList.add('booking-select-coach-select-list-detail')
        item.textContent = stripCoachPrefix(
          c.coachNickName || c.coachName || `Coach #${c.coachId}`
        )
        item.dataset.coachId = String(c.coachId)
        item.dataset.coachIndex = String(coachIdx)

        coachGroup.appendChild(item)
      })

      coachBox.appendChild(coachHeader)
      coachBox.appendChild(coachGroup)
      card.appendChild(coachBox)
    }

    listEl.appendChild(card)
  })

  if (!listEl.dataset.boundClick) {
    listEl.addEventListener(
      'click',
      (ev) => {
        const closeBtn = ev.target.closest('.book-card-2-row-close')
        if (closeBtn) {
          const card = closeBtn.closest('.booking-select-coach-card')
          if (!card) return
          const slotKey = card.dataset.slotKey
          if (!slotKey) return

          removeSlotByKey(slotKey)
          card.remove()
          updateSummary()
          return
        }

        const item = ev.target.closest(
          '.booking-select-coach-select-list-detail'
        )
        if (!item) return
        const card = item.closest('.booking-select-coach-card')
        if (!card) return

        if (item.classList.contains('select')) {
          item.classList.remove('select')
          const headerEl = card.querySelector('.book-card-2-row-row.header')
          const coachSpan = headerEl?.querySelector('.coach')
          const teamSpan = headerEl?.querySelector('.team')
          if (coachSpan) coachSpan.textContent = ''
          if (teamSpan) renderTeamIcons(teamSpan, '', 'team-icon') // เคลียร์ไอคอน

          card.dataset.coachAmount = '0'
          card.dataset.coachId = ''
          card.dataset.coachType = ''

          const base = intFrom(card.dataset.baseAmount)
          const amtEl = card.querySelector('.book-card-2-row-amount')
          if (amtEl) amtEl.textContent = String(base)

          updateSummary()
          return
        }

        const slotIdx = Number(card.dataset.slotIndex)
        const coachIdx = Number(item.dataset.coachIndex)
        const slot = slots[slotIdx]
        const coach = (slot?.coach || [])[coachIdx]
        if (!coach) return

        openCoachModal({ slot, coach, cardEl: card, itemEl: item })
      },
      { passive: true }
    )
    listEl.dataset.boundClick = '1'
  }

  updateSummary()
}

const modalState = {
  cardEl: null,
  itemEl: null,
  rates: [],
  activeRateIndex: null,
  selectedAmountInt: 0,
  selectedType: '',
}

function openCoachModal({ slot, coach, cardEl, itemEl }) {
  const overlay = document.querySelector('.coach-container')
  if (!overlay) return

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

  if (tagWrap) tagWrap.innerHTML = ''
  const rates = Array.isArray(coach.coachRate) ? coach.coachRate : []

  rates.forEach((r, i) => {
    const tag = document.createElement('div')
    tag.classList.add('coach-modal-tag-team')
    tag.dataset.rateIndex = String(i)
    tag.dataset.amount = String(r.amount || '')
    tag.dataset.amountInt = String(intFrom(r.amount))
    tag.dataset.type = String(r.type || '')

    const team = document.createElement('div')
    team.classList.add('coach-modal-team')
    renderTeamIcons(team, r.type, 'coach-modal-team-icon')

    const amount = document.createElement('div')
    amount.classList.add('coach-modal-amount')
    amount.textContent = String(r.type || '')

    tag.appendChild(team)
    tag.appendChild(amount)
    tagWrap.appendChild(tag)
  })

  const def = rates.length > 1 ? 0 : 0
  modalState.activeRateIndex = def
  modalState.rates = rates
  modalState.cardEl = cardEl
  modalState.itemEl = itemEl

  setActiveRate(overlay, def)
  updateModalAmount(overlay)

  if (!overlay.dataset.boundRateClick) {
    overlay.addEventListener('click', (ev) => {
      const tag = ev.target.closest('.coach-modal-tag-team')
      if (!tag) return
      const idx = Number(tag.dataset.rateIndex)
      setActiveRate(overlay, idx)
      updateModalAmount(overlay)
    })
    overlay.dataset.boundRateClick = '1'
  }

  if (!overlay.dataset.boundSelect) {
    selectBtn?.addEventListener('click', () => {
      const group = modalState.itemEl?.parentElement
      if (!group) {
        closeModal()
        return
      }
      group
        .querySelectorAll('.booking-select-coach-select-list-detail.select')
        .forEach((el) => el.classList.remove('select'))
      modalState.itemEl.classList.add('select')

      const headerEl = modalState.cardEl.querySelector(
        '.book-card-2-row-row.header'
      )
      const teamSpan = headerEl?.querySelector('.team')
      let coachSpan = headerEl?.querySelector('.coach')
      if (!coachSpan) {
        coachSpan = document.createElement('span')
        coachSpan.classList.add('coach')
        headerEl?.append(' ')
        if (teamSpan) headerEl?.insertBefore(coachSpan, teamSpan)
        else headerEl?.appendChild(coachSpan)
      }
      coachSpan.textContent = ` & Coach ${modalState.itemEl.textContent.trim()}`

      if (teamSpan)
        renderTeamIcons(teamSpan, modalState.selectedType, 'team-icon')

      modalState.cardEl.dataset.coachId =
        modalState.itemEl.dataset.coachId || ''
      modalState.cardEl.dataset.coachType = modalState.selectedType || ''

      const base = intFrom(modalState.cardEl.dataset.baseAmount)
      const coachAmt = modalState.selectedAmountInt ?? 0
      const total = base + coachAmt

      modalState.cardEl.dataset.coachAmount = String(coachAmt)
      const cardAmountEl = modalState.cardEl.querySelector(
        '.book-card-2-row-amount'
      )
      if (cardAmountEl) cardAmountEl.textContent = String(total)

      updateSummary()
      closeModal()
    })
    overlay.dataset.boundSelect = '1'
  }

  if (!overlay.dataset.boundOutside) {
    overlay.addEventListener('click', (ev) => {
      if (ev.target === overlay) closeModal()
    })
    overlay.dataset.boundOutside = '1'
  }

  overlay.classList.add('show')
}

function setActiveRate(overlay, idx) {
  const tags = overlay.querySelectorAll('.coach-modal-tag-team')
  if (!tags.length) return

  tags.forEach((t) => t.classList.remove('active'))
  const useIdx = Math.max(0, Math.min(idx, tags.length - 1))
  const active = tags[useIdx]
  active.classList.add('active')
  modalState.activeRateIndex = useIdx
  modalState.selectedType = active.dataset.type || ''
  modalState.selectedAmountInt = intFrom(active.dataset.amount)
}

function updateModalAmount(overlay) {
  const amtEl = overlay.querySelector('.coach-modal-profile-amount')
  const active = overlay.querySelector('.coach-modal-tag-team.active')
  if (!amtEl || !active) return
  const amtInt = intFrom(active.dataset.amount)
  modalState.selectedAmountInt = amtInt
  amtEl.textContent = fmtPerHour(amtInt)
}

function closeModal() {
  const overlay = document.querySelector('.coach-container')
  overlay?.classList.remove('show')
}

function getCoachDetail(selectedSlots) {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  console.log(selectedSlots)
  selectedSlotsWithCoach.length = 0

  selectedSlots.forEach(async (slot, ind) => {
    try {
      let param
      param = NetworkAPI.queryStringFromJson({
        date: slot.date,
        courtId: slot.courtId,
        timeId: slot.timeId,
        locId: slot.locId,
      })
      const response = await service.getMethod({
        api: NetworkAPI.getCoachAvailable + param,
        header: { Authorization: `bearer ${accessToken}` },
      })
      console.log('Response:', response)

      slot = { ...slot, coach: Array.isArray(response) ? response : [] }

      console.log('slot ', ind, ':', slot)

      selectedSlotsWithCoach.push(slot)
      initSearchBooking()
    } catch (error) {
      console.error('Login failed:', error)
      pushToLogin()
    }
  })
}

function pushToLogin() {
  push({ route: '/login' })
}

export { getCoachDetail }
