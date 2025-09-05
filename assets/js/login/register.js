import {
  format,
  addMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
} from 'date-fns'
import { th, enUS } from 'date-fns/locale'
import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Storage from '../util/storage.js'
import { push } from '../util/router.js'
import Cookie from '../util/cookie.js'
import Alert from '../util/alert.js'

// Locale & State
const localeMap = { th, en: enUS }
let currentDate = new Date()
let selectedDate = new Date()
let selectedOccupation = ''
let selectedChannel = ''
let currentLang = 'en'
let mode = 'month'
let yearBase = currentDate.getFullYear()
let registerCon

// DOM Elements
const calendarBody = document.getElementById('calendarBody')
const monthYear = document.getElementById('monthYear')

function render() {
  mode === 'month' ? renderMonth() : renderYear()
}

function attachCalendarEvent() {
  console.log('attachCalendarEvent')
  const calendarBody = document.getElementById('calendarBody')

  calendarBody.addEventListener('click', (e) => {
    const cell = e.target.closest('td') || e.target.closest('.year-cell')
    if (!cell) return

    if (mode === 'month') {
      if (cell.classList.contains('out')) return
      const selectedDay = parseInt(cell.textContent, 10)
      selectedDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        selectedDay
      )
      renderMonth()
    } else {
      e.stopPropagation()
      const selectedYear = parseInt(cell.dataset.year, 10)
      currentDate = new Date(selectedYear, currentDate.getMonth(), 1)
      mode = 'month'
      render()
    }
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

function renderChannel() {
  const channelBody = document.getElementById('channelBody')
  const html = registerCon.channel
    .map((channel) => `<div class="channel-text">${channel.chan_value}</div>`)
    .join('')

  channelBody.innerHTML = `<div class="channel-divider"></div>${html}`
}

function renderOccupation() {
  const occupationBody = document.getElementById('occupationBody')
  const html = registerCon.occupation
    .map(
      (occupation) =>
        `<div class="occupation-text">${occupation.ocpt_value}</div>`
    )
    .join('')

  occupationBody.innerHTML = `<div class="occupation-divider"></div>${html}`
}

function renderMonth() {
  const locale = localeMap[currentLang]
  monthYear.innerText = format(currentDate, 'MMMM yyyy', { locale })

  const start = startOfWeek(startOfMonth(currentDate), { weekStartsOn: 1 })
  const end = endOfWeek(endOfMonth(currentDate), { weekStartsOn: 1 })
  let day = start
  const rows = []

  while (day <= end) {
    const cells = Array.from({ length: 7 }, () => {
      const out = !isSameMonth(day, currentDate)
      const isSelected = isSameDay(day, selectedDate)
      const cell = `<td class="${out ? 'out' : ''} ${isSelected ? 'select' : ''}">${day.getDate()}</td>`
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
    </table>`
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

async function initRegister() {
  const occupationBody = document.getElementById('occupationBody')
  const channelBody = document.getElementById('channelBody')
  const calendarContainer = document.querySelector('.calendar-container')
  const occupationContainer = document.querySelector('.occupation-container')
  const channelContainer = document.querySelector('.channel-container')
  const dateInput = document.getElementById('dateofbirth')
  const occupationInput = document.getElementById('occupation')
  const howdidyouhearaboutusInput = document.getElementById(
    'howdidyouhearaboutus'
  )
  const mobilenumberInput = document.getElementById('mobilenumber')
  const form = document.querySelector('form')
  const backBtn = document.querySelector('.back-btn')

  const urlParams = new URLSearchParams(window.location.search)
  const logintype = urlParams.get('login')
  console.log(logintype)

  if (logintype) {
    window.history.replaceState({}, document.title, window.location.pathname)
  }

  const loginData = Storage.getLogin()

  const service = new NetworkService()

  console.log(loginData)

  try {
    const response = await service.getMethod({
      api: NetworkAPI.registerCon,
    })

    if (!response.error) {
      registerCon = response
      console.log(registerCon)
    } else {
      const alert = new Alert()
      alert.setError({ header: 'Error Topic', desc: response.message })
    }

    console.log('Response:', response)
    renderChannel()
    renderOccupation()
  } catch (error) {
    console.error('Login failed:', error)
  }

  mobilenumberInput.value = loginData.mobile

  dateInput.addEventListener('focus', () => {
    calendarContainer.classList.add('show')
    occupationContainer.classList.remove('show')
    channelContainer.classList.remove('show')
  })

  occupationInput.addEventListener('focus', () => {
    occupationContainer.classList.add('show')
    calendarContainer.classList.remove('show')
    channelContainer.classList.remove('show')
  })

  howdidyouhearaboutusInput.addEventListener('focus', () => {
    channelContainer.classList.add('show')
    occupationContainer.classList.remove('show')
    calendarContainer.classList.remove('show')
  })

  document.addEventListener('click', (e) => {
    const isClickInside =
      calendarContainer.contains(e.target) ||
      dateInput.contains(e.target) ||
      occupationInput.contains(e.target) ||
      occupationContainer.contains(e.target) ||
      howdidyouhearaboutusInput.contains(e.target) ||
      channelContainer.contains(e.target)
    if (!isClickInside) {
      dateInput.value = format(selectedDate, 'yyyy-MM-dd')
      occupationInput.value = selectedOccupation
      howdidyouhearaboutusInput.value = selectedChannel

      calendarContainer.classList.remove('show')
      occupationContainer.classList.remove('show')
      channelContainer.classList.remove('show')
    }
  })

  backBtn.addEventListener('click', () => {
    pushToLogin()
  })

  form.addEventListener('submit', async (e) => {
    e.preventDefault() // ป้องกันการ reload หน้า

    const formData = new FormData(form)
    const rawData = {}

    for (const [key, value] of formData.entries()) {
      rawData[key] = value
    }

    rawData.policy = form.querySelector('#policy').checked

    const body = {
      mobile: rawData.mobilenumber,
      accept: rawData.policy.toString(),
      name: rawData.firstname,
      surname: rawData.lastName,
      gender: rawData.gender,
      birthday: rawData.dateofbirth,
      nickName: rawData.nickname,
      email: rawData.email,
      occupation: rawData.occupation,
      channel: rawData.howdidyouhearaboutus,
    }

    console.log('🚀 Body to send:', body)

    const accessToken = Cookie.getCookie({ key: 'accessToken' })

    if (rawData.policy) {
      try {
        const response = await service.postMethod({
          api: NetworkAPI.register,
          header: { Authorization: `bearer ${accessToken}` },
          body,
        })

        if (!response.error) {
          console.log(response.data)
          pushToHome()
        } else {
          const alert = new Alert()
          alert.setError({ header: 'Error Topic', desc: response.message })
        }

        console.log('Response:', response)
      } catch (error) {
        console.error('Login failed:', error)
      }
    }
  })

  attachCalendarEvent()

  // Occupation & Channel Selection
  occupationBody.addEventListener('click', (e) => {
    const val = e.target.closest('div')?.textContent
    if (val) selectedOccupation = val
    renderOccupation()
  })

  channelBody.addEventListener('click', (e) => {
    const val = e.target.closest('div')?.textContent
    if (val) selectedChannel = val
    renderChannel()
  })

  render()
}

function pushToHome() {
  window.scrollTo(0, 0)
  push({ route: '/' })
}

function pushToLogin() {
  push({ route: '/login' })
}

window.addEventListener('DOMContentLoaded', async () => {
  // initRegister()
})

export default initRegister
