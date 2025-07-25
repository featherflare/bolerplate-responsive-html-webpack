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

// DOM Elements
const calendarBody = document.getElementById('calendarBody')
const monthYear = document.getElementById('monthYear')
const locationBody = document.getElementById('locationBody')
const timeBody = document.getElementById('timeBody')
const courtBody = document.getElementById('courtBody')

// New logic: generate a list of allowed dates (14 days from today)
const today = startOfDay(new Date())
const allowedDates = Array.from({ length: 14 }, (_, i) =>
  addDays(today, i)
).map(startOfDay)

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

  calendarBody.addEventListener('click', (e) => {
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
      if (index > -1) {
        selectedDates.splice(index, 1)
        console.log('Deselected:', date)
      } else {
        selectedDates.push(date)
        console.log('Selected:', date)
      }

      console.log('Selected Dates:', selectedDates)
      valDate.innerHTML = formatSelectedDates()
      valDate.setAttribute('data-selected', JSON.stringify(selectedDates))
      valDate.style.background = 'none'
      valDate.style.width = 'calc(36 * var(--perwidth) + 0%)'
      valDate.style.aspectRatio = '4'
      setTimeout(() => {
        renderMonth()
      }, 0)
    } else {
      const selectedYear = parseInt(cell.dataset.year, 10)
      currentDate = new Date(selectedYear, currentDate.getMonth(), 1)
      mode = 'month'
      render()
    }
  })

  document
    .querySelector('.calendar-container')
    ?.addEventListener('click', (e) => {
      e.stopPropagation()
    })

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
            <div class="location-text">${loCon.address}</div>
            </div>`
      )
      .join('')

    wrapper.appendChild(page)

    const dot = document.createElement('span')
    dot.className = 'dot'
    if (i === 0) dot.classList.add('active')
    dot.dataset.page = i
    dot.addEventListener('click', () => setActivePage(i))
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

  document.getElementById('locationBody').addEventListener('click', (e) => {
    const box = e.target.closest('.location-box')
    if (!box) return

    const index = box.dataset.index
    if (index !== undefined && locationCon?.[index]) {
      selectedLocation = locationCon[parseInt(index)]
      console.log('Selected Location:', selectedLocation)

      // ✅ แสดงผลใน select-location UI
      const selectLocation = document.querySelector('.select-location')
      selectLocation.innerHTML = `
      <div><span class="location-icon"></span> ${selectedLocation.name}</div>
    `

      changelocation()
      // ✅ ปิด location UI กลับหน้าหลัก
      document.querySelector('.location-container')?.classList.remove('show')
    }
  })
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

  document.querySelector('.time-btn').addEventListener('click', (e) => {
    const calendarContainer = document.querySelector('.calendar-container')
    const locationContainer = document.querySelector('.location-container')
    const timeContainer = document.querySelector('.time-container')
    const courtContainer = document.querySelector('.court-container')
    calendarContainer.classList.remove('show')
    locationContainer.classList.remove('show')
    timeContainer.classList.remove('show')
    courtContainer.classList.remove('show')
    calendarContainer.classList.remove('show')
    locationContainer.classList.remove('show')
    timeContainer.classList.remove('show')
    courtContainer.classList.remove('show')
  })

  document.getElementById('timeBody').addEventListener('click', (e) => {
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
    valTime.innerHTML = selectedTime
      .map((t) => t.name.replace(/\:00/g, '').replace('-', '–'))
      .join(', ')
    valTime.style.background = 'none'
    valTime.style.width = 'calc(36 * var(--perwidth) + 0%)'
    valTime.style.aspectRatio = '4'
  })
}

function renderCourt() {
  const courtBody = document.getElementById('courtBody')
  console.log(selectedLocation.locId)
  const html = courtCon
    .map(
      (court, idx) =>
        `<div class="court-box ${selectedLocation.locId === 'C1' ? 'crystal-sport' : 'default'}" data-id="${court.courtId}" data-index="${idx}">
            <div class="bg"></div>
            <div class="court-text">${court.name}</div>
        </div>`
    )
    .join('')

  courtBody.innerHTML = `${html}
    <div class="court-btn">Add</div>`

  document.querySelector('.court-btn').addEventListener('click', (e) => {
    const calendarContainer = document.querySelector('.calendar-container')
    const locationContainer = document.querySelector('.location-container')
    const timeContainer = document.querySelector('.time-container')
    const courtContainer = document.querySelector('.court-container')
    calendarContainer.classList.remove('show')
    locationContainer.classList.remove('show')
    timeContainer.classList.remove('show')
    courtContainer.classList.remove('show')
    calendarContainer.classList.remove('show')
    locationContainer.classList.remove('show')
    timeContainer.classList.remove('show')
    courtContainer.classList.remove('show')
  })

  // Occupation & Channel Selection
  document.getElementById('courtBody').addEventListener('click', (e) => {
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
    valCourt.innerHTML = selectedCourt.map((t) => t.name).join(', ')
    valCourt.style.background = 'none'
    valCourt.style.width = 'calc(36 * var(--perwidth) + 0%)'
    valCourt.style.aspectRatio = '4'
  })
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

  document.querySelector('.calendar-btn').addEventListener('click', (e) => {
    const calendarContainer = document.querySelector('.calendar-container')
    const locationContainer = document.querySelector('.location-container')
    const timeContainer = document.querySelector('.time-container')
    const courtContainer = document.querySelector('.court-container')
    calendarContainer.classList.remove('show')
    locationContainer.classList.remove('show')
    timeContainer.classList.remove('show')
    courtContainer.classList.remove('show')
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

function initBooking() {
  const backBtn = document.querySelector('.appbar-back')
  backBtn.addEventListener('click', pushToHome)

  const calendarContainer = document.querySelector('.calendar-container')
  const locationContainer = document.querySelector('.location-container')
  const timeContainer = document.querySelector('.time-container')
  const courtContainer = document.querySelector('.court-container')
  const selectLocation = document.querySelector('.select-location')
  const selectDate = document.querySelector('.select-date')
  const selectTime = document.querySelector('.select-time')
  const selectCourt = document.querySelector('.select-court')
  const valDate = selectDate.querySelector('.button')
  const valTime = selectTime.querySelector('.button')
  const valCourt = selectCourt.querySelector('.button')

  if (
    Storage.profileData.currentLocation != null &&
    Storage.profileData.currentLocation != ''
  ) {
    const selectedLo = locationCon.find(
      (lo) => lo.locId === Storage.profileData.currentLocation
    )
    console.log(selectedLo)
    selectedLocation = selectedLo
    selectLocation.innerHTML = `<div><span class="location-icon"></span>  ${selectedLo.name}</div>`
  }

  selectLocation.addEventListener('click', () => {
    calendarContainer.classList.remove('show')
    locationContainer.classList.add('show')
    timeContainer.classList.remove('show')
    courtContainer.classList.remove('show')
  })

  selectDate.addEventListener('click', () => {
    calendarContainer.classList.add('show')
    locationContainer.classList.remove('show')
    timeContainer.classList.remove('show')
    courtContainer.classList.remove('show')
  })

  selectTime.addEventListener('click', () => {
    calendarContainer.classList.remove('show')
    locationContainer.classList.remove('show')
    timeContainer.classList.add('show')
    courtContainer.classList.remove('show')
  })

  selectCourt.addEventListener('click', () => {
    calendarContainer.classList.remove('show')
    locationContainer.classList.remove('show')
    timeContainer.classList.remove('show')
    courtContainer.classList.add('show')
  })

  document.addEventListener('click', (e) => {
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
      if (selectedLocation !== '' && selectedLocation !== null)
        selectLocation.innerHTML = `
      <div><span class="location-icon"></span> ${selectedLocation.name}</div>`
      if (selectedDates.length !== 0 && selectedDates !== null)
        valDate.innerHTML = formatSelectedDates()
      if (selectedTime !== '' && selectedTime !== null)
        valTime.innerHTML = selectedTime
          .map((t) => t.name.replace(/\:00/g, '').replace('-', '–'))
          .join(', ')
      if (selectedCourt !== '' && selectedCourt !== null)
        valCourt.innerHTML = selectedCourt.map((t) => t.name).join(', ')

      calendarContainer.classList.remove('show')
      locationContainer.classList.remove('show')
      timeContainer.classList.remove('show')
      courtContainer.classList.remove('show')
    }
  })
}

async function loadProfile() {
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
    push({ route: '/login' })
  }
}

async function loadStaticVal() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const response = await service.getMethod({
      api: NetworkAPI.getLocation,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    locationCon = response
    if (locationCon && Array.isArray(locationCon)) {
      const selectedLo = locationCon.find(
        (lo) => lo.locId === Storage.profileData.currentLocation
      )
      console.log(selectedLo)
      selectedLocation = selectedLo
      renderLocation()
    }
  } catch (error) {
    console.error('Login failed:', error)
    pushToLogin()
  }

  try {
    const response = await service.getMethod({
      api: NetworkAPI.getTime,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    setTimeout(() => {
      timeCon = response
      renderTime()
      initBooking()
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    pushToLogin()
  }

  try {
    let param
    if (
      Storage.profileData.currentLocation != null &&
      Storage.profileData.currentLocation != ''
    ) {
      param = NetworkAPI.queryStringFromJson({
        locId: Storage.profileData.currentLocation,
      })
    }
    const response = await service.getMethod({
      api: NetworkAPI.getCourt + param ?? '',
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    setTimeout(() => {
      courtCon = response
      renderCourt()
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    pushToLogin()
  }
}

function clearAllEventListeners() {
  // ล้าง location
  const location = document.getElementById('locationBody')
  location?.replaceWith(location.cloneNode(true))

  // ล้าง time
  const time = document.getElementById('timeBody')
  time?.replaceWith(time.cloneNode(true))

  // ล้าง court
  const court = document.getElementById('courtBody')
  court?.replaceWith(court.cloneNode(true))
}

async function changelocation() {
  clearAllEventListeners()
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

    setTimeout(async () => {
      loadProfile()
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    // pushToLogin()
  }
}

async function loadStaticBookingValue() {
  render()
  attachCalendarEvent()
  loadProfile()
}

function pushToHome() {
  window.scrollTo(0, 0)
  push({ route: '/' })
}

function pushToLogin() {
  push({ route: '/login' })
}
window.addEventListener('DOMContentLoaded', async () => {
  console.log(locationBody)
  //   await loadStaticBookingValue()
  //   render()
  //   attachCalendarEvent()
})

export default loadStaticBookingValue
