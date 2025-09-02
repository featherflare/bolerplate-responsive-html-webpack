import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Storage from '../util/storage.js'
import { push } from '../util/router.js'
import Cookie from '../util/cookie.js'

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
}

function pushToLogin() {
  push({ route: '/login' })
}

export default getCoachList
