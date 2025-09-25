import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import { push } from '../util/router.js'
import Cookie from '../util/cookie.js'

function setBackBtn() {
  const backBtn = document.querySelector('.appbar-back')
  if (backBtn) backBtn.onclick = pushToHome
}

function initCoachReview() {
  setBackBtn()
  getCoachReviewList()
}

function safeId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : 'id_' + Math.random().toString(36).slice(2)
}

function createEl(tag, className, text) {
  const el = document.createElement(tag)
  if (className) el.className = className
  if (text != null) el.textContent = text
  return el
}

function parseBookingDate(str) {
  if (!str) return null
  const iso = new Date(str)
  if (!Number.isNaN(iso.getTime())) return iso
  const [datePart] = String(str).split(' ')
  const seg = datePart?.split('/')
  if (seg?.length === 3) {
    let d = parseInt(seg[0], 10)
    let m = parseInt(seg[1], 10)
    let y = parseInt(seg[2], 10)
    if (y < 100) y += 2000
    const dt = new Date(y, m - 1, d)
    if (!Number.isNaN(dt.getTime())) return dt
  }
  return null
}

function formatDateDD_MMMM_YY(d) {
  if (!d) return ''
  const day = d.getDate()
  const year2 = String(d.getFullYear()).slice(-2)
  const month = d.toLocaleString('en-GB', { month: 'short' })
  return `${day} ${month} ${year2}`
}

function setStarState(starEl, state) {
  starEl.classList.remove('half', 'empty')
  if (state === 'half') starEl.classList.add('half')
  if (state === 'empty') starEl.classList.add('empty')
}

function renderStars() {
  const wrap = document.createElement('div')
  wrap.className = 'coach-review-card-score-detail'
  for (let i = 1; i <= 5; i++) {
    const star = document.createElement('div')
    star.className = 'coach-review-card-score-detail-star empty'
    star.dataset.starValue = String(i)
    wrap.appendChild(star)
  }
  return wrap
}

function renderCoachReviewList(items = []) {
  const list = document.querySelector('.coach-review-list')
  if (!list) return
  list.innerHTML = ''

  items.forEach((it) => {
    const dt = parseBookingDate(it.bookingDate)
    const prettyDate = formatDateDD_MMMM_YY(dt)
    const durationText = (Number(it.timeHours) || 0) + 'hr.'
    const teamText = it.coachTeam || '@SMASH IT'

    const box = createEl('div', 'coach-review-box')
    box.dataset.coachId = it.coachId || ''
    box.dataset.bookingDate = it.bookingDate || ''
    box.dataset.score = '0'

    const card = createEl('div', 'coach-review-card')
    const prof = createEl('div', 'coach-review-card-profile')
    const img = createEl('div', 'coach-review-card-profile-img')
    const right = createEl('div')

    const dtWrap = createEl('div', 'coach-review-card-date-datetime')
    dtWrap.appendChild(
      createEl('div', 'coach-review-card-date-date', prettyDate)
    )
    dtWrap.appendChild(createEl('div', 'coach-review-card-date-divider', '|'))
    dtWrap.appendChild(
      createEl('div', 'coach-review-card-date-time', durationText)
    )

    if (img) {
      const url = it.coachImg ? String(it.coachImg).replace(/"/g, '&quot;') : ''
      img.style.backgroundImage = url ? `url("${url}")` : ''
    }
    const row = createEl('div', 'coach-review-card-profile-row')
    const leftDetail = createEl('div', 'coach-review-card-profile-detail')
    leftDetail.appendChild(
      createEl('div', 'coach-review-card-profile-name', it.coachName || '')
    )
    leftDetail.appendChild(
      createEl(
        'div',
        'coach-review-card-profile-nickname',
        it.coachNickName || ''
      )
    )

    const divider = createEl('div', 'coach-review-card-profile-divider', '|')

    const rightDetail = createEl('div', 'coach-review-card-profile-detail')
    const posEl = createEl('div', 'coach-review-card-profile-position', 'H')
    posEl.style.opacity = it.isHeadCoach ? '1' : '0'
    rightDetail.appendChild(posEl)
    rightDetail.appendChild(
      createEl('div', 'coach-review-card-profile-team', teamText)
    )

    row.appendChild(leftDetail)
    row.appendChild(divider)
    row.appendChild(rightDetail)

    right.appendChild(dtWrap)
    right.appendChild(row)

    prof.appendChild(img)
    prof.appendChild(right)

    const scoreWrap = createEl('div', 'coach-review-card-score')
    scoreWrap.appendChild(
      createEl('div', 'coach-review-card-score-header', 'Score:')
    )
    const stars = renderStars()
    scoreWrap.appendChild(stars)

    card.appendChild(prof)
    card.appendChild(scoreWrap)

    const reviewBtn = createEl('div', 'coach-review-btn', 'รีวิว')
    reviewBtn.id = 'review'

    const commentWrap = createEl('div', 'coach-review-comment')
    const label = createEl('label', 'input-label', 'รายละเอียดรีวิวโค้ชของท่าน')
    const input = createEl('input', 'input-field')
    const inputId = `comment-${safeId()}`
    label.htmlFor = inputId
    input.id = inputId
    input.name = 'comment'
    input.type = 'text'
    input.placeholder = 'We’d love your feedback.'
    commentWrap.appendChild(label)
    commentWrap.appendChild(input)
    commentWrap.style.display = 'none'

    const submitBtn = createEl('div', 'coach-review-btn', 'confirm')
    submitBtn.id = 'submit'
    submitBtn.style.display = 'none'

    box.appendChild(card)
    box.appendChild(reviewBtn)
    box.appendChild(commentWrap)
    box.appendChild(submitBtn)

    list.appendChild(box)
  })
}

function bindListEvents() {
  const list = document.querySelector('.coach-review-list')
  if (!list || list.__bound) return
  list.__bound = true

  list.addEventListener('click', async (ev) => {
    const target = ev.target

    const star = target.closest('.coach-review-card-score-detail-star')
    if (star && list.contains(star)) {
      const box = star.closest('.coach-review-box')
      const wrap = star.parentElement
      if (!box || !wrap) return
      const stars = Array.from(wrap.children)
      const idx = stars.indexOf(star)
      const n = idx + 1
      const rect = star.getBoundingClientRect()
      const clickX = ev.clientX - rect.left
      const isHalf = clickX < rect.width / 2
      for (let i = 0; i < stars.length; i++) {
        if (i < idx) setStarState(stars[i], 'full')
        else if (i === idx) setStarState(stars[i], isHalf ? 'half' : 'full')
        else setStarState(stars[i], 'empty')
      }
      const score = isHalf ? n - 0.5 : n
      box.dataset.score = String(score)
      return
    }

    const reviewBtn = target.closest('.coach-review-btn#review')
    if (reviewBtn && list.contains(reviewBtn)) {
      const box = reviewBtn.closest('.coach-review-box')
      const comment = box?.querySelector('.coach-review-comment')
      const submitSameBox = box?.querySelector('.coach-review-btn#submit')
      if (comment) {
        reviewBtn.style.display = 'none'
        comment.style.display = ''
        if (submitSameBox) submitSameBox.style.display = ''
        comment.querySelector('.input-field')?.focus()
      }
      return
    }

    const submitBtn = target.closest('.coach-review-btn#submit')
    if (submitBtn && list.contains(submitBtn)) {
      const box = submitBtn.closest('.coach-review-box')
      if (!box) return
      const coachId = box.dataset.coachId || ''
      const bookingDate = box.dataset.bookingDate || ''
      const score = parseFloat(box.dataset.score || '0') || 0
      const input = box.querySelector('.coach-review-comment .input-field')
      const comment = input?.value?.trim() || ''
      submitBtn.setAttribute('disabled', 'true')
      submitBtn.style.pointerEvents = 'none'
      submitBtn.style.opacity = '0.6'
      const ok = await sendCoachReview({ coachId, bookingDate, score, comment })
      if (ok) {
        await getCoachReviewList()
      } else {
        submitBtn.removeAttribute('disabled')
        submitBtn.style.pointerEvents = ''
        submitBtn.style.opacity = ''
      }
      return
    }
  })
}

async function getCoachReviewList() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()
  try {
    const response = await service.postMethod({
      api: NetworkAPI.getBookingReview,
      header: { Authorization: `bearer ${accessToken}` },
    })
    const items = Array.isArray(response) ? response : []
    renderCoachReviewList(items)
    bindListEvents()
  } catch (error) {
    pushToLogin()
  }
}

async function sendCoachReview({ coachId, bookingDate, score, comment }) {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()
  const body = { coachId, bookingDate, score, comment }
  try {
    await service.postMethod({
      api: NetworkAPI.sendBookingSubmitReview,
      header: { Authorization: `bearer ${accessToken}` },
      body,
    })
    return true
  } catch (e) {
    console.error('Send review failed:', e)
    return false
  }
}

function pushToLogin() {
  push({ route: '/login' })
}

function pushToHome() {
  window.scrollTo(0, 0)
  push({ route: '/' })
}

window.addEventListener('DOMContentLoaded', () => {})
export default initCoachReview
