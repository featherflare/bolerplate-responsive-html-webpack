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

const localeMap = { th, en: enUS }

let currentDate = new Date()
let selectedDate = new Date()
let currentLang = 'en'
let mode = 'month'
let yearBase = currentDate.getFullYear()

const calendarBody = document.getElementById('calendarBody')
const monthYear = document.getElementById('monthYear')

function render() {
  if (mode === 'month') renderMonth()
  else renderYear()
}

function renderMonth(direction) {
  mode = 'month'
  const locale = localeMap[currentLang]
  monthYear.innerText = format(currentDate, 'MMMM yyyy', { locale })

  const start = startOfWeek(startOfMonth(currentDate), { weekStartsOn: 1 })
  const end = endOfWeek(endOfMonth(currentDate), { weekStartsOn: 1 })
  const rows = []

  let day = start
  while (day <= end) {
    const cells = []
    for (let i = 0; i < 7; i++) {
      const out = !isSameMonth(day, currentDate)
      const isSelected = isSameDay(day, selectedDate)
      cells.push(`
        <td class="${out ? 'out' : ''} ${isSelected ? 'select' : ''}">
          ${day.getDate()}
        </td>`)
      day = addDays(day, 1)
    }
    rows.push(`<tr>${cells.join('')}</tr>`)
  }

  const localeDays = [...Array(7)].map((_, i) =>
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
  mode = 'year'
  const startYear = yearBase
  const endYear = startYear + 11
  monthYear.innerText = `${startYear} – ${endYear}`

  const thisYear = new Date().getFullYear()

  const html = `
    <div class="year-grid">
      ${Array.from({ length: 12 })
        .map((_, i) => {
          const y = startYear + i
          const cls = [
            y === currentDate.getFullYear() ? 'active' : '',
            y === thisYear ? 'current-year' : '',
          ].join(' ')
          return `<div class="year-cell ${cls}" data-year="${y}">${y}</div>`
        })
        .join('')}
    </div>`

  calendarBody.innerHTML = html
}

document.getElementById('prevMonth').onclick = () => {
  if (mode === 'month') {
    currentDate = addMonths(currentDate, -1)
    renderMonth('right')
  } else {
    yearBase -= 12
    renderYear()
  }
}

document.getElementById('nextMonth').onclick = () => {
  if (mode === 'month') {
    currentDate = addMonths(currentDate, 1)
    renderMonth('left')
  } else {
    yearBase += 12
    renderYear()
  }
}

monthYear.onclick = () => {
  if (mode === 'month') {
    yearBase = currentDate.getFullYear() - (currentDate.getFullYear() % 12)
    renderYear()
  } else {
    renderMonth()
  }
}

calendarBody.addEventListener('click', (e) => {
  if (mode === 'month') {
    const cell = e.target.closest('td')
    if (!cell || cell.classList.contains('out')) return

    const selectedDay = parseInt(cell.textContent, 10)
    selectedDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      selectedDay
    )

    renderMonth()
    console.log('📅 Selected Date:', selectedDate)
  } else if (mode === 'year') {
    const target = e.target.closest('.year-cell')
    if (!target) return
    const selectedYear = parseInt(target.dataset.year, 10)
    currentDate = new Date(selectedYear, currentDate.getMonth(), 1)
    renderMonth()
  }
})

render()

function initRegister() {
  const calendarContainer = document.querySelector('.calendar-container')
  const dateInput = document.getElementById('dateofbirth')
  const mobilenumberInput = document.getElementById('mobilenumber')
  const form = document.querySelector('form')
  const backBtn = document.querySelector('.back-btn')

  const loginData = Storage.getLogin()

  console.log(loginData)

  mobilenumberInput.value = loginData.mobile

  dateInput.addEventListener('focus', () => {
    calendarContainer.classList.add('show')
  })

  document.addEventListener('click', (e) => {
    const isClickInside =
      calendarContainer.contains(e.target) || dateInput.contains(e.target)
    if (!isClickInside) {
      dateInput.value = format(selectedDate, 'yyyy-MM-dd')
      calendarContainer.classList.remove('show')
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

    const service = new NetworkService()

    try {
      const response = await service.postMethod({
        api: NetworkAPI.register,
        body,
      })

      if (!response.error) {
        console.log(response.data)
        pushToHome()
      }

      console.log('Response:', response)
    } catch (error) {
      console.error('Login failed:', error)
    }
  })
}

function pushToHome() {
  window.scrollTo(0, 0)
  push({ route: '/' })
}

function pushToLogin() {
  push({ route: '/login' })
}

window.addEventListener('DOMContentLoaded', () => {
  initRegister()
})

export default initRegister
