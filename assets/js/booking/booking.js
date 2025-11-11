import {
  format,
  addMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameDay,
  startOfDay,
} from 'date-fns'
import { th, enUS } from 'date-fns/locale'
import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Storage from '../util/storage.js'
import { push } from '../util/router.js'
import Cookie from '../util/cookie.js'
import { searchBookingData } from './select.js'
import { getCoachDetail } from './select-coach.js'
import { handleApiError } from '../util/errorHandler.js'

// Locale & State
const localeMap = { th, en: enUS }
let currentDate = new Date()
let selectedDates = []
let selectedCourt = []
let selectedTime = []
let selectedLocation
let courtCon
let timeCon
let locationCon
let currentLang = 'en'
let mode = 'month'
let yearBase = currentDate.getFullYear()

let preferenceData

const pagesByLocId = {}
const lastPageByLocId = {}
const seenSlotsByLocId = {}

const slotMapByLocId = {}
const locMetaById = {}
const selectedSlots = []
const selectedSlotKeysByLocId = {}

// DOM Elements
const calendarBody = document.getElementById('calendarBody')
const monthYear = document.getElementById('monthYear')

// New logic: generate a list of allowed dates (14 days from today)
const today = startOfDay(new Date())
const allowedDates = Array.from({ length: 14 }, (_, i) =>
  addDays(today, i)
).map(startOfDay)

function ensureLocState(locIdRaw) {
  const locId = String(locIdRaw)
  if (!pagesByLocId[locId]) pagesByLocId[locId] = 1
  if (!(locId in lastPageByLocId)) lastPageByLocId[locId] = false
  if (!seenSlotsByLocId[locId]) seenSlotsByLocId[locId] = new Set()
  if (!slotMapByLocId[locId]) slotMapByLocId[locId] = new Map()
  if (!selectedSlotKeysByLocId[locId])
    selectedSlotKeysByLocId[locId] = new Set()
  return locId
}

function slotKey(book) {
  return String(
    book.slotId ??
      `${book.date}|${book.timeId ?? book.timeName ?? ''}|${book.courtId ?? book.courtName ?? ''}`
  )
}

function safeDateParts(raw) {
  const dt = new Date(raw)
  if (isNaN(dt.valueOf())) {
    return { label: String(raw), labelDay: '' }
  }
  return {
    label: format(dt, 'dd MMM.', { locale: enUS }),
    labelDay: format(dt, '(eee)', { locale: enUS }),
  }
}

function appendSlotsToList(listEl, slots, locIdRaw) {
  const locId = ensureLocState(String(locIdRaw))
  const seen = seenSlotsByLocId[locId]
  const slotMap = slotMapByLocId[locId]
  const selectedSet = selectedSlotKeysByLocId[locId]

  let appended = 0

  slots.forEach((book) => {
    const key = slotKey(book)
    if (seen.has(key)) return
    seen.add(key)
    slotMap.set(key, book)

    const { label, labelDay } = safeDateParts(book.date)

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

    row.dataset.locId = String(locId)
    row.dataset.slotKey = key
    row.tabIndex = 0
    row.setAttribute('role', 'button')

    d1.textContent = '|'
    d2.textContent = '|'

    t1.innerHTML = `${label}<span>${labelDay}</span>`
    left.appendChild(t1)
    left.appendChild(d1)

    t2.textContent = book.timeName ?? ''
    left.appendChild(t2)
    left.appendChild(d2)

    t3.textContent = book.courtName ?? ''
    left.appendChild(t3)

    row.appendChild(left)

    t4.classList.add('medium')
    t4.textContent = String(book.courtAmount ?? '')
    row.appendChild(t4)

    if (selectedSet.has(key)) row.classList.add('select')

    listEl.appendChild(row)
    appended++
  })
}

function render() {
  console.log('rendering')
  mode === 'month' ? renderMonth() : renderYear()
}

function formatSelectedDates() {
  if (selectedDates.length === 0) return ''
  const sorted = [...selectedDates].sort((a, b) => a - b)
  const groupedByMonth = {}

  sorted.forEach((date) => {
    const key = format(date, 'MMM', { locale: localeMap[currentLang] })
    if (!groupedByMonth[key]) groupedByMonth[key] = []
    groupedByMonth[key].push(format(date, 'd'))
  })

  return Object.entries(groupedByMonth)
    .map(([month, days]) => `${days.join(', ')} ${month}`)
    .join(' | ')
}

function attachCalendarEvent() {
  console.log('attachCalendarEvent')
  const calendarBody = document.getElementById('calendarBody')
  const selectDate = document.querySelector('.select-date')
  const valDate = selectDate.querySelector('.button')

  calendarBody.onclick = (e) => {
    e.stopPropagation()
    const cell = e.target.closest('td') || e.target.closest('.year-cell')
    if (!cell) return
    if (mode === 'month') {
      const dateStr = cell.getAttribute('data-date')
      if (!dateStr) return
      const date = startOfDay(new Date(dateStr))
      const isInRange = allowedDates.some((d) => isSameDay(d, date))
      if (!isInRange) return

      const index = selectedDates.findIndex((d) => isSameDay(d, date))
      if (index > -1) selectedDates.splice(index, 1)
      else selectedDates.push(date)

      if (selectedDates.length > 0) {
        valDate.innerHTML = formatSelectedDates()
        valDate.setAttribute('data-selected', JSON.stringify(selectedDates))
        valDate.style.background = 'none'
        valDate.style.width = 'calc(36 * var(--perwidth) + 0%)'
        valDate.style.aspectRatio = '4'
      } else {
        valDate.innerHTML = ''
        valDate.style.backgroundImage = 'url(/assets/images/add.svg)'
        valDate.style.backgroundPosition = '50% 50%'
        valDate.style.backgroundRepeat = 'no-repeat'
        valDate.style.backgroundSize = 'contain'
        valDate.style.width = 'calc(9 * var(--perwidth) + 0%)'
        valDate.style.aspectRatio = '1'
      }

      updateBookingButtonVisibility()
      setTimeout(() => renderMonth(), 0)
    } else {
      const selectedYear = parseInt(cell.dataset.year, 10)
      currentDate = new Date(selectedYear, currentDate.getMonth(), 1)
      mode = 'month'
      render()
    }
  }

  const calCont = document.querySelector('.calendar-container')
  if (calCont) calCont.onclick = (e) => e.stopPropagation()

  // Calendar Controls
  document.getElementById('prevMonth').onclick = () => {
    mode === 'month'
      ? (currentDate = addMonths(currentDate, -1))
      : (yearBase -= 12)
    render()
  }

  document.getElementById('nextMonth').onclick = () => {
    mode === 'month'
      ? (currentDate = addMonths(currentDate, 1))
      : (yearBase += 12)
    render()
  }

  monthYear.onclick = () => {
    if (mode === 'month') {
      mode = 'year'
      yearBase = currentDate.getFullYear() - (currentDate.getFullYear() % 12)
      render()
    } else {
      mode = 'month'
      render()
    }
  }
}

function renderLocation() {
  //   if (!locationCon || locationCon.length < 5) {
  //     // Duplicate mock data to test pagination
  //     const template = locationCon[0] ?? {
  //       bgImage: 'https://via.placeholder.com/300x200',
  //       logo: 'https://via.placeholder.com/80',
  //       name: 'Mock Location',
  //       address: '@ Mock Address',
  //     }

  //     locationCon = Array.from({ length: 8 }, (_, i) => ({
  //       ...template,
  //       name: `Mock Location ${i + 1}`,
  //     }))
  //   }

  const locationBody = document.getElementById('locationBody')
  const dotContainer = document.createElement('div')
  dotContainer.className = 'location-dot-container'

  const locationsPerPage = 4
  const totalPages = Math.ceil(locationCon.length / locationsPerPage)

  const wrapper = document.createElement('div')
  wrapper.className = 'location-slider-wrapper'
  wrapper.style.display = 'flex'
  wrapper.style.width = `${100 * totalPages}%`
  wrapper.style.transition = 'transform 0.3s ease-in-out'
  wrapper.style.willChange = 'transform'

  let currentPage = 0

  for (let i = 0; i < totalPages; i++) {
    const page = document.createElement('div')
    page.className = 'location-page'
    page.style.width = '100%'
    page.style.flexShrink = '0'

    const start = i * locationsPerPage
    const end = start + locationsPerPage
    const pageData = locationCon.slice(start, end)

    page.innerHTML = pageData
      .map(
        (loCon, idx) => `
            <div class="location-box" data-index="${i * locationsPerPage + idx}">
            <div class="location-img"><img src="${loCon.bgImage}"/></div>
            <div class="location-icon"><img src="${loCon.logo}"/></div>
            <div class="location-text location-name">${loCon.name}</div>
            <div class="location-text">${loCon.address ?? ' '}</div>
            </div>`
      )
      .join('')

    wrapper.appendChild(page)

    const dot = document.createElement('span')
    dot.className = 'dot'
    if (i === 0) dot.classList.add('active')
    dot.dataset.page = i
    dot.onclick = () => setActivePage(i)
    dotContainer.appendChild(dot)
  }

  locationBody.innerHTML = ''
  locationBody.appendChild(wrapper)
  locationBody.appendChild(dotContainer)

  function setActivePage(index) {
    currentPage = index
    const offset = -index * 100
    wrapper.style.transform = `translateX(${offset}%)`
    document.querySelectorAll('.dot').forEach((el, i) => {
      el.classList.toggle('active', i === index)
    })
  }

  // 🖐️ รองรับ swipe / drag
  let startX = 0
  let isDown = false

  wrapper.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX
  })

  wrapper.addEventListener('touchend', (e) => {
    const endX = e.changedTouches[0].clientX
    handleSwipe(endX - startX)
  })

  wrapper.addEventListener('mousedown', (e) => {
    isDown = true
    startX = e.clientX
  })

  wrapper.addEventListener('mouseup', (e) => {
    if (!isDown) return
    isDown = false
    const endX = e.clientX
    handleSwipe(endX - startX)
  })

  function handleSwipe(deltaX) {
    const threshold = 50
    if (deltaX < -threshold && currentPage < totalPages - 1) {
      setActivePage(currentPage + 1)
    } else if (deltaX > threshold && currentPage > 0) {
      setActivePage(currentPage - 1)
    }
  }

  locationBody.onclick = (e) => {
    const box = e.target.closest('.location-box')
    if (!box) return

    const index = box.dataset.index
    if (index !== undefined && locationCon?.[index]) {
      selectedLocation = locationCon[parseInt(index)]
      console.log('Selected Location:', selectedLocation)

      const selectLocation = document.querySelector('.select-location')
      selectLocation.innerHTML = `
      <div><span class="location-icon"></span> ${selectedLocation.name}</div>
    `

      changelocation()
      document.querySelector('.location-container')?.classList.remove('show')
    }
  }
}

function renderTime() {
  console.log('renderTime')
  const timeBody = document.getElementById('timeBody')
  const html = timeCon
    .map(
      (time, idx) =>
        `<div class="time-text" data-id="${time.id}" data-index="${idx}">${time.name}</div>`
    )
    .join('')

  timeBody.innerHTML = `${html}
    <div class="time-btn">Add</div>`

  onClick(document.querySelector('.time-btn'), () => {
    document.querySelector('.calendar-container')?.classList.remove('show')
    document.querySelector('.location-container')?.classList.remove('show')
    document.querySelector('.time-container')?.classList.remove('show')
    document.querySelector('.court-container')?.classList.remove('show')
  })

  timeBody.onclick = (e) => {
    const timeText = e.target.closest('.time-text')
    if (!timeText) return

    console.log(timeText)

    const index = parseInt(timeText.dataset.index)
    const id = timeText.dataset.id
    const timeObj = timeCon[index]

    // toggle logic
    const foundIdx = selectedTime.findIndex((t) => t.id == id)
    if (foundIdx > -1) {
      selectedTime.splice(foundIdx, 1)
      timeText.classList.remove('select')
    } else {
      selectedTime.push(timeObj)
      timeText.classList.add('select')
    }

    selectedTime.sort((a, b) => a.id - b.id)

    // update UI
    const selectTime = document.querySelector('.select-time')
    const valTime = selectTime.querySelector('.button')

    console.log(selectedTime)

    if (selectedTime.length > 0) {
      console.log('if')
      valTime.innerHTML = selectedTime
        .map((t) => t.name.replace(/\:00/g, '').replace('-', '–'))
        .join(', ')
      valTime.style.background = 'none'
      valTime.style.width = 'calc(36 * var(--perwidth) + 0%)'
      valTime.style.aspectRatio = '4'
    } else {
      console.log('else')
      valTime.innerHTML = ''
      valTime.style.backgroundImage = 'url(/assets/images/add.svg)'
      valTime.style.backgroundPosition = '50% 50%'
      valTime.style.backgroundRepeat = 'no-repeat'
      valTime.style.backgroundSize = 'contain'
      valTime.style.width = 'calc(9 * var(--perwidth) + 0%)'
      valTime.style.aspectRatio = '1'
    }

    updateBookingButtonVisibility()
  }
}

function renderCourt() {
  const courtBody = document.getElementById('courtBody')
  const isCrystal = selectedLocation?.locId === 'C1'

  const html = courtCon
    .map(
      (court, idx) =>
        `<div class="court-box ${isCrystal ? 'crystal-sport' : 'default'}" data-id="${court.courtId}" data-index="${idx}">
            <div class="bg"></div>
            <div class="court-text">${court.name}</div>
        </div>`
    )
    .join('')

  courtBody.innerHTML = `${html}
    <div class="court-btn">Add</div>`

  onClick(document.querySelector('.court-btn'), () => {
    document.querySelector('.calendar-container')?.classList.remove('show')
    document.querySelector('.location-container')?.classList.remove('show')
    document.querySelector('.time-container')?.classList.remove('show')
    document.querySelector('.court-container')?.classList.remove('show')
  })

  // Occupation & Channel Selection
  courtBody.onclick = (e) => {
    const courtBox = e.target.closest('.court-box')
    if (!courtBox) return

    console.log(courtBox)

    const index = parseInt(courtBox.dataset.index)
    const id = courtBox.dataset.id
    const courtObj = courtCon[index]

    // toggle logic
    const foundIdx = selectedCourt.findIndex((t) => t.courtId == id)
    if (foundIdx > -1) {
      selectedCourt.splice(foundIdx, 1)
      courtBox.classList.remove('select')
    } else {
      selectedCourt.push(courtObj)
      courtBox.classList.add('select')
    }

    selectedCourt.sort((a, b) => a.sort - b.sort)

    const selectCourt = document.querySelector('.select-court')
    const valCourt = selectCourt.querySelector('.button')

    if (selectedCourt.length > 0) {
      valCourt.innerHTML = selectedCourt.map((t) => t.name).join(', ')
      valCourt.style.background = 'none'
      valCourt.style.width = 'calc(36 * var(--perwidth) + 0%)'
      valCourt.style.aspectRatio = '4'
    } else {
      valCourt.innerHTML = ''
      valCourt.style.backgroundImage = 'url(/assets/images/add.svg)'
      valCourt.style.backgroundPosition = '50% 50%'
      valCourt.style.backgroundRepeat = 'no-repeat'
      valCourt.style.backgroundSize = 'contain'
      valCourt.style.width = 'calc(9 * var(--perwidth) + 0%)'
      valCourt.style.aspectRatio = '1'
    }

    updateBookingButtonVisibility()
  }
}

function renderMonth() {
  const calendarBody = document.getElementById('calendarBody')
  const monthYear = document.getElementById('monthYear')

  const locale = localeMap[currentLang]
  monthYear.innerText = format(currentDate, 'MMMM yyyy', { locale })

  const start = startOfWeek(startOfMonth(currentDate), { weekStartsOn: 1 })
  const end = endOfWeek(endOfMonth(currentDate), { weekStartsOn: 1 })
  let day = start
  const rows = []

  while (day <= end) {
    const cells = Array.from({ length: 7 }, () => {
      const dayToCheck = startOfDay(day)
      const isCurrentMonth = dayToCheck.getMonth() === currentDate.getMonth()
      const outOfRange =
        !allowedDates.some((d) => isSameDay(d, dayToCheck)) || !isCurrentMonth
      const isSelected = selectedDates.some((d) => isSameDay(d, dayToCheck))

      const cell = `<td 
        class="${outOfRange ? 'out' : ''} ${isSelected ? 'select' : ''}" 
        data-date="${dayToCheck.toISOString()}"
      >${dayToCheck.getDate()}</td>`

      day = addDays(day, 1)
      return cell
    })

    rows.push(`<tr>${cells.join('')}</tr>`)
  }

  const localeDays = Array.from({ length: 7 }, (_, i) =>
    format(addDays(startOfWeek(new Date(), { weekStartsOn: 1 }), i), 'EEE', {
      locale,
    })
  )

  calendarBody.innerHTML = `
    <table class="calendar-table">
      <thead><tr class="calendar-table-header">${localeDays.map((d) => `<th>${d}</th>`).join('')}</tr></thead>
      <tbody>${rows.join('')}</tbody>
    </table>
    <div class="calendar-btn">Add</div>`

  onClick(document.querySelector('.calendar-btn'), () => {
    document.querySelector('.calendar-container')?.classList.remove('show')
    document.querySelector('.location-container')?.classList.remove('show')
    document.querySelector('.time-container')?.classList.remove('show')
    document.querySelector('.court-container')?.classList.remove('show')
  })
}

function renderYear() {
  const startYear = yearBase
  const endYear = startYear + 11
  monthYear.innerText = `${startYear} – ${endYear}`

  const html = Array.from({ length: 12 }, (_, i) => {
    const y = startYear + i
    const cls = [
      y === currentDate.getFullYear() ? 'active' : '',
      y === new Date().getFullYear() ? 'current-year' : '',
    ].join(' ')
    return `<div class="year-cell ${cls}" data-year="${y}">${y}</div>`
  }).join('')

  calendarBody.innerHTML = `<div class="year-grid">${html}</div>`
}

function updateBookingButtonVisibility() {
  const submitBtn = document.querySelector('.booking-btn-submit')
  const recommendBox = document.querySelector('.recommend-booking')
  const bookingSelectFilter = document.querySelector('.booking-select-filter')

  const hasAllSelections =
    selectedDates.length > 0 ||
    selectedCourt.length > 0 ||
    selectedTime.length > 0

  if (submitBtn) {
    submitBtn.style.display = hasAllSelections ? 'block' : 'none'
  }

  if (recommendBox) {
    recommendBox.style.display = hasAllSelections ? 'none' : 'block'
  }

  if (bookingSelectFilter) {
    if (bookingSelectFilter.style.display !== 'none')
      bookingSelectFilter.style.display = hasAllSelections ? 'block' : 'block'
  }

  const filterBox = document.querySelector('.booking-court-box')
  const divider = document.querySelector('.booking-divider')
  const recommendList = document.querySelector(
    '.recommend-booking-location-list'
  )
  const hideFilterSection = selectedSlots.length > 0

  if (filterBox) filterBox.style.display = hideFilterSection ? 'none' : ''
  if (divider) divider.style.display = hideFilterSection ? 'none' : ''
  if (divider)
    recommendList.style.height = hideFilterSection
      ? 'calc(-69 * var(--perwidth) + 100dvh)'
      : 'calc(-130 * var(--perwidth) + 100dvh)'
}

function resetAllSlotState() {
  Object.keys(seenSlotsByLocId).forEach((k) => seenSlotsByLocId[k].clear?.())
  Object.keys(slotMapByLocId).forEach((k) => slotMapByLocId[k].clear?.())
  Object.keys(selectedSlotKeysByLocId).forEach((k) =>
    selectedSlotKeysByLocId[k].clear?.()
  )
}

function onClick(el, handler) {
  if (el) el.onclick = handler
}

let _outsideBound = false

function installOutsideClickOnce() {
  if (_outsideBound) return
  document.addEventListener('click', onOutsideClick)
  _outsideBound = true
}
function onOutsideClick(e) {
  const calendarContainer = document.querySelector('.calendar-container')
  const locationContainer = document.querySelector('.location-container')
  const timeContainer = document.querySelector('.time-container')
  const courtContainer = document.querySelector('.court-container')
  const selectLocation = document.querySelector('.select-location')
  const selectDate = document.querySelector('.select-date')
  const selectTime = document.querySelector('.select-time')
  const selectCourt = document.querySelector('.select-court')

  if (
    !calendarContainer ||
    !locationContainer ||
    !timeContainer ||
    !courtContainer ||
    !selectLocation ||
    !selectDate ||
    !selectTime ||
    !selectCourt
  )
    return

  const valDate = selectDate.querySelector('.button')
  const valTime = selectTime.querySelector('.button')
  const valCourt = selectCourt.querySelector('.button')

  const isClickInside =
    selectLocation.contains(e.target) ||
    selectDate.contains(e.target) ||
    selectTime.contains(e.target) ||
    selectCourt.contains(e.target) ||
    calendarContainer.contains(e.target) ||
    locationContainer.contains(e.target) ||
    timeContainer.contains(e.target) ||
    courtContainer.contains(e.target)

  if (!isClickInside) {
    if (selectedLocation) {
      selectLocation.innerHTML = `<div><span class="location-icon"></span> ${selectedLocation.name}</div>`
    }
    if (selectedDates.length > 0) {
      valDate.innerHTML = formatSelectedDates()
    } else {
      valDate.innerHTML = ''
      valDate.style.backgroundImage = 'url(/assets/images/add.svg)'
      valDate.style.backgroundPosition = '50% 50%'
      valDate.style.backgroundRepeat = 'no-repeat'
      valDate.style.backgroundSize = 'contain'
      valDate.style.width = 'calc(9 * var(--perwidth) + 0%)'
      valDate.style.aspectRatio = '1'
    }
    if (selectedTime.length > 0) {
      valTime.innerHTML = selectedTime
        .map((t) => t.name.replace(/\:00/g, '').replace('-', '–'))
        .join(', ')
    } else {
      valTime.innerHTML = ''
      valTime.style.backgroundImage = 'url(/assets/images/add.svg)'
      valTime.style.backgroundPosition = '50% 50%'
      valTime.style.backgroundRepeat = 'no-repeat'
      valTime.style.backgroundSize = 'contain'
      valTime.style.width = 'calc(9 * var(--perwidth) + 0%)'
      valTime.style.aspectRatio = '1'
    }
    if (selectedCourt.length > 0) {
      valCourt.innerHTML = selectedCourt.map((t) => t.name).join(', ')
    } else {
      valCourt.innerHTML = ''
      valCourt.style.backgroundImage = 'url(/assets/images/add.svg)'
      valCourt.style.backgroundPosition = '50% 50%'
      valCourt.style.backgroundRepeat = 'no-repeat'
      valCourt.style.backgroundSize = 'contain'
      valCourt.style.width = 'calc(9 * var(--perwidth) + 0%)'
      valCourt.style.aspectRatio = '1'
    }

    calendarContainer.classList.remove('show')
    locationContainer.classList.remove('show')
    timeContainer.classList.remove('show')
    courtContainer.classList.remove('show')

    updateBookingButtonVisibility()
  }
}

export function initBooking() {
  const backBtn = document.querySelector('.appbar-back')
  backBtn.onclick = pushToHome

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

  if (sessionStorage.getItem('clearBookingSelections') === '1') {
    selectedDates = []
    selectedCourt = []
    selectedTime = []

    render()
    attachCalendarEvent()

    const selectDate = document.querySelector('.select-date .button')
    const selectTime = document.querySelector('.select-time .button')
    const selectCourt = document.querySelector('.select-court .button')

    if (selectDate) {
      selectDate.innerHTML = ''
      selectDate.style.backgroundImage = 'url(/assets/images/add.svg)'
      selectDate.style.backgroundPosition = '50% 50%'
      selectDate.style.backgroundRepeat = 'no-repeat'
      selectDate.style.backgroundSize = 'contain'
      selectDate.style.width = 'calc(9 * var(--perwidth) + 0%)'
      selectDate.style.aspectRatio = '1'
    }
    if (selectTime) {
      selectTime.innerHTML = ''
      selectTime.style.backgroundImage = 'url(/assets/images/add.svg)'
      selectTime.style.backgroundPosition = '50% 50%'
      selectTime.style.backgroundRepeat = 'no-repeat'
      selectTime.style.backgroundSize = 'contain'
      selectTime.style.width = 'calc(9 * var(--perwidth) + 0%)'
      selectTime.style.aspectRatio = '1'
    }
    if (selectCourt) {
      selectCourt.innerHTML = ''
      selectCourt.style.backgroundImage = 'url(/assets/images/add.svg)'
      selectCourt.style.backgroundPosition = '50% 50%'
      selectCourt.style.backgroundRepeat = 'no-repeat'
      selectCourt.style.backgroundSize = 'contain'
      selectCourt.style.width = 'calc(9 * var(--perwidth) + 0%)'
      selectCourt.style.aspectRatio = '1'
    }

    updateBookingButtonVisibility()
    sessionStorage.removeItem('clearBookingSelections')
  }

  const calendarContainer = document.querySelector('.calendar-container')
  const locationContainer = document.querySelector('.location-container')
  const timeContainer = document.querySelector('.time-container')
  const courtContainer = document.querySelector('.court-container')
  const selectLocation = document.querySelector('.select-location')
  const selectDate = document.querySelector('.select-date')
  const selectTime = document.querySelector('.select-time')
  const selectCourt = document.querySelector('.select-court')

  onClick(selectLocation, () => {
    calendarContainer.classList.remove('show')
    locationContainer.classList.add('show')
    timeContainer.classList.remove('show')
    courtContainer.classList.remove('show')
  })
  onClick(selectDate, () => {
    calendarContainer.classList.add('show')
    locationContainer.classList.remove('show')
    timeContainer.classList.remove('show')
    courtContainer.classList.remove('show')
  })
  onClick(selectTime, () => {
    calendarContainer.classList.remove('show')
    locationContainer.classList.remove('show')
    timeContainer.classList.add('show')
    courtContainer.classList.remove('show')
  })
  onClick(selectCourt, () => {
    calendarContainer.classList.remove('show')
    locationContainer.classList.remove('show')
    timeContainer.classList.remove('show')
    courtContainer.classList.add('show')
  })

  installOutsideClickOnce()

  resetAllSlotState()

  const recommendedBookingLocationGroup = document.querySelector(
    '.recommend-booking-location-group'
  )

  recommendedBookingLocationGroup.innerHTML = ''

  console.log('init')

  preferenceData.forEach((loc) => {
    ensureLocState(String(loc.locId))
    locMetaById[loc.locId] = {
      locId: loc.locId,
      locName: loc.locName,
      locAddress: loc.locAddress,
    }

    const list = document.createElement('div')
    list.classList.add('recommend-booking-location-group-list')

    const header = document.createElement('div')
    header.classList.add('recommend-booking-location-group-header')
    header.innerHTML = `${loc.locName} <span>${loc.locAddress}</span>`
    list.appendChild(header)

    appendSlotsToList(list, loc.slots || [], String(loc.locId))
    recommendedBookingLocationGroup.appendChild(list)
  })

  recommendedBookingLocationGroup.onclick = async (ev) => {
    const clickedRow = ev.target.closest?.('.book-card-single-row')
    if (clickedRow) {
      const locId = ensureLocState(String(clickedRow.dataset.locId))
      const key = clickedRow.dataset.slotKey
      if (!locId || !key) return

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
      return
    }
  }

  const recommendedBookingBtn = document.querySelector('.recommend-booking-btn')
  onClick(recommendedBookingBtn, () => {
    console.log(selectedSlots)
    sessionStorage.setItem('selectCoachFrom', 'booking')
    getCoachDetail(selectedSlots)
  })

  const bookingBtnSubmit = document.querySelector('.booking-btn-submit')
  onClick(bookingBtnSubmit, () => {
    let dateList = []
    let courtIDs = []
    let timeIDs = []
    let locationID = []
    selectedDates.forEach((date) => {
      dateList.push(
        format(date, 'yyyy-MM-dd', { locale: localeMap[currentLang] })
      )
    })
    selectedCourt.forEach((court) => {
      courtIDs.push(court.courtId)
    })
    selectedTime.forEach((time) => {
      timeIDs.push(time.id)
    })

    const currLocId = Storage?.profileData?.currentLocation?.locId
    if (currLocId === 'C0' || !currLocId) {
      locationID = locationCon
        .filter((loc) => loc.locId !== 'C0')
        .map((loc) => loc.locId)
    } else {
      const matchedLoc = locationCon.find((loc) => loc.locId === currLocId)
      if (matchedLoc) {
        locationID.push(matchedLoc.locId)
      }
    }
    console.log(dateList)
    console.log(courtIDs)
    console.log(timeIDs)
    console.log(locationID)
    // const backBtn = document.querySelector('.appbar-back')
    // backBtn.removeEventListener('click', pushToHome)
    searchBookingData(dateList, courtIDs, locationID, timeIDs)
  })
}

async function loadProfile() {
  selectedSlots.length = 0

  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const response = await service.getMethod({
      api: NetworkAPI.profile,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    Storage.setProfile({
      birthday: response.birthday,
      channel: response.channel,
      currentLocation: response.currentLocation,
      coachId: response.coachId,
      email: response.email,
      gender: response.gender,
      lineId: response.lineId,
      lineuuid: response.lineuuid,
      maxBookdate: response.maxBookdate,
      memberId: response.memberId,
      memberNo: response.memberNo,
      memberTypeId: response.memberTypeId,
      mobile: response.mobile,
      name: response.name,
      nickName: response.nickName,
      occupations: response.occupations,
      role: response.role,
      surname: response.surname,
      topupDays: response.topupDays,
      totalbooking: response.totalbooking,
      totalcoach: response.totalcoach,
      totalcourse: response.totalcourse,
      totalcourt: response.totalcourt,
      walletBalance: response.walletBalance,
      zipcode: response.zipcode,
    })
    loadStaticVal()
  } catch (error) {
    console.error('Login failed:', error)
    handleApiError(error, { message: 'Unpaid failed' })
  }
}

async function loadStaticVal() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()
  const myLocId = Storage?.profileData?.currentLocation?.locId ?? null

  try {
    const response = await service.getMethod({
      api: NetworkAPI.getLocation,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    locationCon = response
    if (locationCon && Array.isArray(locationCon)) {
      const selectedLo = myLocId
        ? locationCon.find((lo) => lo.locId === myLocId)
        : null
      console.log(selectedLo)
      selectedLocation = selectedLo || null
      renderLocation()

      const selectLocationEl = document.querySelector('.select-location')
      if (myLocId === null || !selectedLo) {
        const locationContainer = document.querySelector('.location-container')
        if (selectLocationEl) {
          selectLocationEl.innerHTML = `<div><span class="location-icon"></span> Select location</div>`
        }
        requestAnimationFrame(() => locationContainer?.classList.add('show'))
      } else {
        if (selectLocationEl) {
          selectLocationEl.innerHTML = `<div><span class="location-icon"></span> ${selectedLocation.name}</div>`
        }
      }
    }
  } catch (error) {
    console.error('Login failed:', error)
    handleApiError(error, { message: 'Unpaid failed' })
  }

  try {
    let param
    if (myLocId != null && myLocId != '') {
      param = NetworkAPI.queryStringFromJson({
        locId: myLocId,
      })
    }
    const response = await service.getMethod({
      api:
        param != '' && param != null
          ? NetworkAPI.getTime + param
          : NetworkAPI.getTime,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    setTimeout(() => {
      timeCon = response
      renderTime()
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    handleApiError(error, { message: 'Unpaid failed' })
  }

  try {
    const selectCourt = document.querySelector('.select-court')
    if (myLocId && myLocId !== 'C0') {
      selectCourt.style.display = 'flex'
      let param
      if (myLocId != null && myLocId != '') {
        param = NetworkAPI.queryStringFromJson({
          locId: myLocId,
        })
      }
      const response = await service.getMethod({
        api:
          param != '' && param != null
            ? NetworkAPI.getCourt + param
            : NetworkAPI.getCourt,
        header: { Authorization: `bearer ${accessToken}` },
      })
      console.log('Response:', response)

      setTimeout(() => {
        courtCon = response
        renderCourt()
      }, 0)
    } else {
      selectCourt.style.display = 'none'
    }
  } catch (error) {
    console.error('Login failed:', error)
    handleApiError(error, { message: 'Unpaid failed' })
  }

  try {
    const response = await service.postMethod({
      api: NetworkAPI.getBookingPreference,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    preferenceData = [response]

    setTimeout(() => {
      initBooking()
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    handleApiError(error, { message: 'Unpaid failed' })
  }
}

function __clearObject(obj) {
  Object.keys(obj).forEach((k) => delete obj[k])
}
function hardResetAfterLocationChange() {
  selectedDates.length = 0
  selectedCourt.length = 0
  selectedTime.length = 0
  selectedSlots.length = 0

  Object.keys(seenSlotsByLocId).forEach((k) => seenSlotsByLocId[k]?.clear?.())
  Object.keys(slotMapByLocId).forEach((k) => slotMapByLocId[k]?.clear?.())
  Object.keys(selectedSlotKeysByLocId).forEach((k) =>
    selectedSlotKeysByLocId[k]?.clear?.()
  )

  __clearObject(pagesByLocId)
  __clearObject(lastPageByLocId)
  __clearObject(seenSlotsByLocId)
  __clearObject(slotMapByLocId)
  __clearObject(selectedSlotKeysByLocId)
  __clearObject(locMetaById)

  document
    .querySelectorAll(
      '.recommend-booking-location-group .book-card-single-row.select'
    )
    .forEach((el) => el.classList.remove('select'))

  const resetAddStyle = (el) => {
    if (!el) return
    el.innerHTML = ''
    el.style.background = ''
    el.style.backgroundImage = 'url(/assets/images/add.svg)'
    el.style.backgroundPosition = '50% 50%'
    el.style.backgroundRepeat = 'no-repeat'
    el.style.backgroundSize = 'contain'
    el.style.width = 'calc(9 * var(--perwidth) + 0%)'
    el.style.aspectRatio = '1'
  }

  resetAddStyle(document.querySelector('.select-date .button'))
  resetAddStyle(document.querySelector('.select-time .button'))
  resetAddStyle(document.querySelector('.select-court .button'))

  const recGroup = document.querySelector('.recommend-booking-location-group')
  if (recGroup) recGroup.innerHTML = ''

  updateBookingButtonVisibility()
}

function clearAllEventListeners() {
  const location = document.getElementById('locationBody')
  location?.replaceWith(location.cloneNode(true))

  const time = document.getElementById('timeBody')
  time?.replaceWith(time.cloneNode(true))

  const court = document.getElementById('courtBody')
  court?.replaceWith(court.cloneNode(true))

  const rec = document.querySelector('.recommend-booking-location-group')
  rec?.replaceWith(rec.cloneNode(true))
}

async function changelocation() {
  clearAllEventListeners()
  hardResetAfterLocationChange()

  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const param = NetworkAPI.queryStringFromJson({
      locId: selectedLocation.locId,
    })
    const response = await service.postMethod({
      api: NetworkAPI.changelocation + param,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    sessionStorage.setItem('clearBookingSelections', '1')

    setTimeout(async () => {
      loadProfile()
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    handleApiError(error, { message: 'Unpaid failed' })
  }
}

async function loadStaticBookingValue() {
  selectedDates = []
  selectedCourt = []
  selectedTime = []
  render()
  attachCalendarEvent()
  loadProfile()
}

function pushToHome() {
  window.scrollTo(0, 0)
  selectedDates = []
  selectedCourt = []
  selectedTime = []
  push({ route: '/' })
}

window.addEventListener('DOMContentLoaded', async () => {})

export default loadStaticBookingValue
