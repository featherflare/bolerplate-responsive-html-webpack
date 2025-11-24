import { format } from 'date-fns'
import { enUS } from 'date-fns/locale'
import { renderTeamIcons } from '../util/renderIconCoach.js'
import { intFrom, formatNumber, parseApiDate } from '../util/formatters.js'

export function createBookingCard(
  item,
  { classPrefix, defaultSelected = false, removable = true, showCoach = true }
) {
  const card = document.createElement('div')
  card.className = `${classPrefix}-card`

  const d = parseApiDate(item.bookingDate)
  const dateText = isNaN(+d)
    ? item.bookingDate || ''
    : format(d, 'dd MMM yy', { locale: enUS })
  const totalAmount = intFrom(item.totalAmount)
  const courtAmount = intFrom(item.courtAmount)
  const coachAmount = intFrom(item.coachAmount)
  const hasCoach =
    showCoach && (item.coachName || item.coachNickName || item.coachType)
  const isError = !!item.error

  const rowClass = isError ? 'disable' : defaultSelected ? 'select' : ''
  const amountContent = isError
    ? item.message || 'Error'
    : formatNumber(totalAmount)
  card.dataset.slotKey = String(item.transRef || '')
  card.dataset.transRef = String(item.transRef || '')
  card.dataset.totalAmount = String(totalAmount)
  card.dataset.courtAmount = String(courtAmount)
  card.dataset.coachAmount = String(coachAmount)

  const coachHeaderHTML = hasCoach
    ? `<span class="coach"> & ${item.coachNickName}</span><span class="team"></span>`
    : ''
  const coachBoxHTML = hasCoach
    ? `
        <div class="${classPrefix}-select-list">
            <div class="${classPrefix}-coach-header">Your Coach</div>
            <div class="${classPrefix}-coach-row">
                <div class="${classPrefix}-coach-gap"></div>
                <div class="${classPrefix}-coach-name">${item.coachNickName || ''}</div>
                <div class="${classPrefix}-coach-close"></div>
            </div>
        </div>
    `
    : ''

  card.innerHTML = `
         <div class="book-card-2-row ${rowClass}">
            <div class="book-card-2-row-row location">${item.locName || ''}</div>
            <div class="book-card-2-row-row header">
                Court : <span class="court">${item.courtName || ''}</span>${coachHeaderHTML}
            </div>
            <div class="book-card-2-row-row">
                <div class="book-card-2-row-date-time">
                    <div class="book-card-2-row-date">${dateText}</div>
                    <div class="book-card-2-row-divider">|</div>
                    <div class="book-card-2-row-time">${item.timeName || ''}</div>
                </div>
                <div class="book-card-2-row-amount">${amountContent}</div>
            </div>
            ${removable ? '<div class="book-card-2-row-close"></div>' : ''}
        </div>
        ${coachBoxHTML}
    `

  if (hasCoach) {
    const teamSpan = card.querySelector('.team')
    if (teamSpan) {
      renderTeamIcons(teamSpan, item.coachType, 'team-icon')
      teamSpan.style.display = 'inline-flex'
    }
  }

  if (isError) {
    const amountEl = card.querySelector('.book-card-2-row-amount')
    if (amountEl) {
      amountEl.classList.add('error-message')
    }
  }

  return card
}

export function createPendingGroupCard(group) {
  const card = document.createElement('div')
  card.className = 'booking-history-card'
  card.dataset.kind = 'pending'
  card.dataset.paymentRef = String(group.paymentRef || '')
  card.dataset.totalAmount = String(intFrom(group.totalAmount))

  const createdDate = parseApiDate(group.createdDate)
  const dateText = isNaN(+createdDate)
    ? group.createdDate || ''
    : format(createdDate, 'dd MMM yy', { locale: enUS })

  card.innerHTML = `
        <div class="book-card-2-row">
            <div class="book-card-2-row-row location">Group Ref : ${group.paymentRef || ''}</div>
            <div class="book-card-2-row-row header">
                ${group.title}
                <span class="coach">${group.description ? ` / ${group.description}` : ''}</span>
            </div>
            <div class="book-card-2-row-row">
                <div class="book-card-2-row-date-time">
                    <div class="book-card-2-row-date">Created :</div>
                    <div class="book-card-2-row-divider"></div>
                    <div class="book-card-2-row-time">${dateText}</div>
                </div>
                <div class="book-card-2-row-amount">${formatNumber(intFrom(group.totalAmount))}</div>
            </div>
            <div class="book-card-2-row-close"></div>
        </div>
    `
  return card
}
