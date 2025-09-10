import { renderTeamIcons } from '../renderIconCoach.js'

// ------- internal state -------
let overlay = null
let bound = false
const state = {
  coach: null,
  rates: [],
  activeIndex: 0,
  showAmount: false,
  resolve: null,
  reject: null,
}

function q(sel) {
  return overlay?.querySelector(sel)
}
function qa(sel) {
  return overlay?.querySelectorAll(sel) || []
}
function intFrom(v) {
  const n = Number(v)
  return Number.isFinite(n) ? n : 0
}
function fmtPerHour(n) {
  return `${n} Bth./Hr`
}

function ensureOverlay() {
  if (!overlay) {
    overlay =
      document.getElementById('coachModal') ||
      document.querySelector('.coach-modal')
    if (!overlay) throw new Error('Missing .coach-modal in DOM')
  }
  if (!bound) {
    // เลือก rate (event delegation ที่ overlay)
    overlay.addEventListener(
      'click',
      (ev) => {
        const tag = ev.target.closest('.coach-modal-tag-team')
        if (tag && overlay.contains(tag))
          setActive(Number(tag.dataset.rateIndex || 0))
      },
      true
    )

    // ปุ่ม Select
    overlay.querySelector('.coach-modal-btn')?.addEventListener('click', () => {
      const rate = state.rates[state.activeIndex] || {}
      const payload = {
        coachId: String(state.coach?.coachId || ''),
        type: String(rate.type || ''),
        amount: rate.amount ?? null,
        amountInt: intFrom(rate.amount),
        rateIndex: state.activeIndex,
        coachMeta: {
          coachName: state.coach?.coachName || '',
          coachNickName: state.coach?.coachNickName || '',
          coachTeam: state.coach?.coachTeam || '',
          coachImg: state.coach?.coachImg || '',
          isHeadCoach: !!state.coach?.isHeadCoach,
        },
      }
      close('resolve', payload)
    })

    // ปิดเมื่อคลิก backdrop
    overlay
      .querySelector('.coach-modal-backdrop')
      ?.addEventListener('click', () => {
        close('reject', new Error('cancel'))
      })

    // (ทางเลือก) เผื่อมีคลิกนอกกล่องที่ไม่ใช่ backdrop
    overlay.addEventListener(
      'click',
      (ev) => {
        if (!ev.target.closest('.coach-container')) {
          // ป้องกันปิดซ้ำ ถ้าเป็น backdrop ก็โดน handler ข้างบนแล้ว
          if (!ev.target.classList.contains('coach-modal-backdrop')) {
            close('reject', new Error('cancel'))
          }
        }
      },
      true
    )

    // ปิดด้วย Esc
    document.addEventListener('keydown', (e) => {
      if (overlay.classList.contains('show') && e.key === 'Escape') {
        close('reject', new Error('cancel'))
      }
    })

    bound = true
  }
}

function fillProfile(coach) {
  const teamEl = q('.coach-modal-profile-team')
  const imgEl = q('.coach-modal-profile-img')
  const nameEl = q('.coach-modal-profile-data-name')
  const nickEl = q('.coach-modal-profile-data-nickname')
  const posEl = q('.coach-modal-profile-data-position')
  const team2El = q('.coach-modal-profile-data-team')

  const teamName = coach.coachTeam || ''

  if (teamEl) {
    teamEl.textContent = teamName
    teamEl.setAttribute('id', teamName)
  }
  if (imgEl) {
    const url = coach.coachImg
      ? String(coach.coachImg).replace(/"/g, '&quot;')
      : ''
    imgEl.style.backgroundImage = url ? `url("${url}")` : ''
  }
  if (nameEl) nameEl.textContent = coach.coachName || ''
  if (nickEl) nickEl.textContent = coach.coachNickName || ''
  if (team2El) team2El.textContent = coach.coachTeam || ''
  if (posEl) {
    posEl.style.display = coach.isHeadCoach ? 'block' : 'none'
    posEl.textContent = coach.isHeadCoach ? 'H' : ''
  }
}

function buildRateTags(rates) {
  const wrap = q('.coach-modal-tag')
  if (!wrap) return
  wrap.innerHTML = ''
  rates.forEach((r, i) => {
    const tag = document.createElement('div')
    tag.className = 'coach-modal-tag-team'
    tag.dataset.rateIndex = String(i)
    tag.dataset.amount = String(r.amount ?? '')
    tag.dataset.type = String(r.type ?? '')

    const team = document.createElement('div')
    team.className = 'coach-modal-team'
    renderTeamIcons(team, r.type, 'coach-modal-team-icon')

    const label = document.createElement('div')
    label.className = 'coach-modal-amount'
    label.textContent = String(r.type || '')

    tag.appendChild(team)
    tag.appendChild(label)
    wrap.appendChild(tag)
  })
}

function setActive(idx) {
  const tags = qa('.coach-modal-tag-team')
  if (!tags.length) return
  const use = Math.max(0, Math.min(idx, tags.length - 1))
  tags.forEach((el, i) => el.classList.toggle('active', i === use))
  state.activeIndex = use
  updateAmountDisplay()
}

function updateAmountDisplay() {
  const amtEl = q('.coach-modal-profile-amount')
  if (!amtEl) return
  const rate = state.rates[state.activeIndex]
  if (!rate) {
    amtEl.textContent = ''
    return
  }
  amtEl.textContent = state.showAmount
    ? fmtPerHour(intFrom(rate.amount))
    : rate.type || ''
}

function close(kind, value) {
  if (!overlay) return
  overlay.classList.remove('show') // ปิด wrapper
  const wrap = q('.coach-modal-tag')
  if (wrap) wrap.innerHTML = ''
  if (kind === 'resolve' && typeof state.resolve === 'function')
    state.resolve(value)
  if (kind === 'reject' && typeof state.reject === 'function')
    state.reject(value)
  state.resolve = null
  state.reject = null
}

export function openCoachModal({
  coach,
  defaultIndex = 0,
  showAmount = false,
} = {}) {
  ensureOverlay()

  state.coach = coach || {}
  state.rates = Array.isArray(coach?.coachRate) ? coach.coachRate : []
  state.activeIndex = Math.max(
    0,
    Math.min(defaultIndex, Math.max(0, state.rates.length - 1))
  )
  state.showAmount = !!showAmount

  fillProfile(state.coach)
  buildRateTags(state.rates)
  setActive(state.activeIndex)

  overlay.classList.add('show') // เปิด wrapper (จะทำให้ .coach-container เลื่อนขึ้น)
  return new Promise((resolve, reject) => {
    state.resolve = resolve
    state.reject = reject
  })
}
