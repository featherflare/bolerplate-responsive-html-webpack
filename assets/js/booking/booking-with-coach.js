import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Storage from '../util/storage.js'
import { push } from '../util/router.js'
import Cookie from '../util/cookie.js'
import { format } from 'date-fns'
import { enUS } from 'date-fns/locale'

//--------------------------- Coach Select Section ------------------------------//

let coachCon
let currentCoachList = []

let coachDocHandlerBound = false
let coachDocHandler = null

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
      initBookingWithCoach()
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    pushToLogin()
  }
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
    selectBtn?.addEventListener('click', async () => {
      const coachId = String(modalState.currentCoach?.coachId || '')
      const type = modalState.selectedType || modalState.rates?.[0]?.type || ''
      if (!coachId) {
        closeCoachModal()
        return
      }

      selectedCoachMeta = {
        coachId,
        coachName: coach.coachName || '',
        coachNickName: coach.coachNickName || '',
        coachTeam: coach.coachTeam || '',
        coachImg: coach.coachImg || '',
        isHeadCoach: !!coach.isHeadCoach,
        coachType: type,
      }

      await searchByCoach(coachId)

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
    if (!inside) closeCoachModal()
  }

  document.addEventListener('click', coachDocHandler, true)
  coachDocHandlerBound = true
}

function renderCoach(sourceList) {
  const listEl = document.querySelector('.booking-with-coach-select-coach-list')
  if (!listEl) return

  const list = Array.isArray(sourceList) ? sourceList : coachCon || []
  currentCoachList = list

  listEl.innerHTML = ''

  if (list.length === 0) {
    listEl.innerHTML = `<div class="coach-empty">ไม่พบโค้ชในทีมนี้</div>`
    return
  }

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
  if (!listEl.dataset.boundClick) {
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

      openCoachModal({ coach, cardEl: null, itemEl: card })
    })
    listEl.dataset.boundClick = '1'
  }
}

function initBookingWithCoach() {
  renderCoach()
  bindSelectTeamFilter()
  bindCoachOutsideCloseOnce()
  setBackBtn(1)
}

//--------------------------- Date Select Section ------------------------------//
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
      body: {
        page,
        limit,
        coachId: coachId,
      },
    })
    console.log('Response:', response)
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
    pushToLogin()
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
    if (meta.isHeadCoach) {
      posEl.style.display = 'block'
      posEl.textContent = 'H'
    } else {
      posEl.style.display = 'none'
      posEl.textContent = ''
    }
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
    body: {
      page,
      limit,
      coachId: coachId,
    },
  })
  console.log('Response:', res)

  const pageObj = pageFrom(res)
  return pageObj
}

function buildSummaryRowFrom(slot) {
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

  summaryRow.dataset.coachId = slot.__coachId || slot.coachId || ''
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
  summaryRowEl.dataset.coachId = slot.__coachId || slot.coachId || ''
  summaryRowEl.dataset.slotKeyDisplayed = slot.__slotKey || slotKey(slot)

  summaryRefs.dateEl.innerHTML = `${format(new Date(slot.date), 'dd MMM.', { locale: enUS })}<span>${format(new Date(slot.date), '(eee)', { locale: enUS })}</span>`
  summaryRefs.timeEl.textContent = slot.timeName
  summaryRefs.courtEl.textContent = slot.courtName
  summaryRefs.amountEl.textContent = slot.courtAmount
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
    listWrap.style.height = 'calc(141 * var(--perwidth) + 0.1px)'
    if (summaryRowEl) {
      summaryRowEl.remove()
      summaryRowEl = null
      summaryRefs = null
    }
    return
  }

  bottom.style.display = 'block'
  listWrap.style.height = 'calc(97 * var(--perwidth) + 0.1px)'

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

function appendSlotsToList(listEl, slots, coachId) {
  const seen = seenSlotsByCoachId[coachId]
  const slotMap = slotMapByCoachId[coachId]
  const selectedSet = selectedSlotKeysByCoachId[coachId]

  const before = seen.size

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

    row.dataset.coachId = coachId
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
      listEl.querySelector(
        '.booking-with-coach-select-time-coach-group-list-loading'
      )
    )
  })

  const after = seen.size
  console.log(`[append] coach=${coachId} +${after - before} (total ${after})`)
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
    console.warn('No coachId found in coachSearchData[0]')
    return
  }

  ensureCoachState(coachId)

  coachMetaById[coachId] = {
    coachId,
    coachName: coach.coachName || modalState.currentCoach?.coachName,
    coachNickName:
      coach.coachNickName || modalState.currentCoach?.coachNickName,
    coachTeam: coach.coachTeam || modalState.currentCoach?.coachTeam,
    coachType: selectedCoachMeta?.coachType || modalState.selectedType || '',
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
  listWrap.style.height = 'calc(141 * var(--perwidth) + 0.1px)'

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
        coachMeta?.coachType ||
        selectedCoachMeta?.coachType ||
        modalState.selectedType ||
        ''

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
      console.log(payload)
      console.log(JSON.stringify(payload, null, 2))
      confirmBooking(payload)
      // TODO: fetch coach detail ถ้าต้องใช้ต่อ
    }
  })
}

function buildBookingPayload() {
  const mobile = Storage?.profileData?.mobile

  const payload = []
  selectedSlots.forEach((slot) => {
    const obj = {}
    const add = (key, val) => {
      if (val == null) return
      const s = String(val).trim()
      if (s !== '') obj[key] = s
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
    listWrap.style.height = 'calc(141 * var(--perwidth) + 0.1px)'
  }

  if (summaryRowEl) {
    summaryRowEl.remove()
    summaryRowEl = null
    summaryRefs = null
  }
}

//--------------------------- Confirm Section ------------------------------//

const confirmBookingList = []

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
  const bottom = document.querySelector('.booking-with-coach-confirm-bottom')
  if (!bottom) return

  const selectedCards = getSelectedCards()
  let total = 0
  selectedCards.forEach((card) => {
    total += intFrom(card.dataset.totalAmount)
  })

  const amountEl = bottom.querySelector('.booking-with-coach-confirm-amount')
  if (amountEl) amountEl.textContent = fmtNumber(total)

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

function parseApiDate(v) {
  const s = String(v || '').trim()
  if (!s) return new Date(NaN)

  let m = s.match(
    /^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?$/
  )
  if (m) {
    const [, dd, MM, yyyy, hh = '00', mm = '00', ss = '00'] = m
    return new Date(+yyyy, +MM - 1, +dd, +hh, +mm, +ss)
  }

  m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?$/)
  if (m) {
    const [, yyyy, MM, dd, hh = '00', mm = '00', ss = '00'] = m
    return new Date(+yyyy, +MM - 1, +dd, +hh, +mm, +ss)
  }

  return new Date(s)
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

    card.classList.add('booking-with-coach-confirm-card')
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

    const d = parseApiDate(s.bookingDate)
    dateEl.textContent = isNaN(+d)
      ? s.bookingDate || ''
      : format(d, 'dd MMM yy', { locale: enUS })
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

      coachBox.classList.add('booking-with-coach-confirm-select-list')
      coachHeader.classList.add('booking-with-coach-confirm-coach-header')
      coachHeader.textContent = 'Your Coach'
      coachRow.classList.add('booking-with-coach-confirm-coach-row')
      coachGap.classList.add('booking-with-coach-confirm-coach-gap')
      coachName.classList.add('booking-with-coach-confirm-coach-name')
      coachClose.classList.add('booking-with-coach-confirm-coach-close')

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
      header.appendChild(coachSpan)
      header.appendChild(teamSpan)

      card.appendChild(coachBox)
    }

    listEl.appendChild(card)
  })

  if (!listEl.dataset.boundClick) {
    listEl.addEventListener('click', async (ev) => {
      const card = ev.target.closest('.booking-with-coach-confirm-card')
      if (!card) return

      if (ev.target.closest('.book-card-2-row-close')) {
        const transRef = card.dataset.transRef
        await sendAPIToRemoveItem({ transRef, bookingCode: 'COURT' })
        removeSlotByKey(transRef)
        card.remove()
        updateSummary()
        return
      }

      if (ev.target.closest('.booking-with-coach-confirm-coach-close')) {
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
    '.booking-with-coach-confirm-card .book-card-2-row'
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
        '.booking-with-coach-confirm-card .book-card-2-row'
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

function initConfirmBookingWithCoach() {
  setBackBtn(3)

  const list = document.querySelector('.booking-with-coach-confirm-list')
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

    initConfirmBookingWithCoach()
  } catch (error) {
    console.error('Login failed:', error)
    pushToLogin()
  }
}

//--------------------------- Default Section ------------------------------//

function pushToLogin() {
  push({ route: '/login' })
}

function pushToHome() {
  window.scrollTo(0, 0)
  push({ route: '/' })
}

function setBackBtn(step) {
  console.log('in2')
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

    backBtn.onclick = pushToHome
  } else if (step === 2) {
    bookingWithCoachSelectCoach.style.display = 'none'
    bookingWithCoachSelectTime.style.display = 'block'
    bookingWithCoachConfirm.style.display = 'none'

    backBtn.onclick = () => setBackBtn(1)
  } else {
    bookingWithCoachSelectCoach.style.display = 'none'
    bookingWithCoachSelectTime.style.display = 'none'
    bookingWithCoachConfirm.style.display = 'block'

    backBtn.onclick = pushToHome
  }
}

export default getCoachList
