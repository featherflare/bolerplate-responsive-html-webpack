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
import { handleApiError } from '../util/errorHandler.js'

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

function render() {
  mode === 'month' ? renderMonth() : renderYear()
}

function renderChannel() {
  const channelBody = document.getElementById('channel-body') // ดึงใหม่ทุกครั้ง
  if (!channelBody) return console.error('❌ channelBody not found')

  const html = registerCon.channel
    .map((channel) => `<div class="channel-text">${channel.chan_value}</div>`)
    .join('')

  channelBody.innerHTML = `<div class="channel-divider"></div>${html}`
  console.log('✅ renderChannel called', channelBody)
}

function renderOccupation() {
  const occupationBody = document.getElementById('occupation-body')
  if (!occupationBody) return console.error('❌ channelBody not found')

  const html = registerCon.occupation
    .map(
      (occupation) =>
        `<div class="occupation-text">${occupation.ocpt_value}</div>`
    )
    .join('')

  occupationBody.innerHTML = `<div class="occupation-divider"></div>${html}`
}

function renderMonth() {
  const calendarBody = document.getElementById('calendar-body')
  const monthYear = document.getElementById('monthYear')
  console.log('🎯 calendarBody in renderMonth:', calendarBody)

  if (!calendarBody) return console.error('❌ calendarBody not found')
  if (!monthYear) return console.error('❌ monthYear not found')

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
  const calendarBody = document.getElementById('calendar-body')
  const monthYear = document.getElementById('monthYear')
  if (!calendarBody) return console.error('❌ calendarBody not found')
  if (!monthYear) return console.error('❌ monthYear not found')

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

function installRequiredValidation() {
  const form = document.querySelector('form')
  if (!form) return

  const requiredBoxes = [...form.querySelectorAll('.input-box.require')]

  function ensureErrorText(box) {
    let msg = box.querySelector('.error-text')
    if (!msg) {
      msg = document.createElement('div')
      msg.className = 'error-text'
      // แทรกใต้ input หรือท้าย box (รองรับ gender)
      const input = box.querySelector('.input-field')
      if (input && input.parentElement === box) {
        input.insertAdjacentElement('afterend', msg)
      } else {
        box.appendChild(msg)
      }
    }
    return msg
  }

  function updateOne(box, { showMessageOnInvalid = false } = {}) {
    // ---- gender: เช็คเฉพาะ radio และใส่ error ที่ .radio-custom ----
    if (box.classList.contains('gender')) {
      const picked = [...form.querySelectorAll('input[name="gender"]')].some(
        (r) => r.checked
      )
      box
        .querySelectorAll('.radio-custom')
        .forEach((dot) => dot.classList.toggle('error', !picked))

      // ไม่ทำกรอบใหญ่ที่ box สำหรับ gender
      box.classList.remove('error')

      const msg = ensureErrorText(box)
      if (!picked && showMessageOnInvalid) {
        msg.textContent = 'Please select your gender.'
        msg.style.display = 'block'
      } else if (picked) {
        msg.textContent = ''
        msg.style.display = 'none'
      }
      return picked
    }

    // ---- ช่องทั่วไป: ข้าม readonly ----
    const input = box.querySelector('.input-field')
    if (!input) return true
    if (input.readOnly) {
      box.classList.remove('error')
      const msg = ensureErrorText(box)
      msg.textContent = ''
      msg.style.display = 'none'
      return true
    }

    const val = (input.value || '').trim()
    const valid = !!val

    // ใส่ .error ที่ "กล่องที่มี .require เท่านั้น"
    box.classList.toggle('error', !valid)

    const msg = ensureErrorText(box)
    if (!valid && showMessageOnInvalid) {
      // ข้อความเริ่มต้น ถ้าอยาก custom ราย field ค่อยเช็ค id แล้วเปลี่ยนข้อความได้
      msg.textContent = 'This field is required.'
      msg.style.display = 'block'
    }
    if (valid) {
      msg.textContent = ''
      msg.style.display = 'none'
    }

    return valid
  }

  // เคลียร์ error ของช่องเมื่อแก้ไข
  requiredBoxes.forEach((box) => {
    const input = box.querySelector('.input-field')
    if (box.classList.contains('gender')) return // gender เคลียร์ผ่าน change ของ radio ด้านล่าง
    if (input && !input.readOnly) {
      const clear = () => updateOne(box, { showMessageOnInvalid: false })
      input.addEventListener('input', clear)
      input.addEventListener('change', clear)
    }
  })
  form.querySelectorAll('input[name="gender"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      const box = form.querySelector('.input-box.require.gender')
      if (box) updateOne(box, { showMessageOnInvalid: false })
    })
  })

  // ตรวจทุกช่อง (เปิดข้อความด้วย)
  function validateAllAndShowMessages() {
    let ok = true
    requiredBoxes.forEach((box) => {
      const pass = updateOne(box, { showMessageOnInvalid: true })
      if (!pass) ok = false
    })
    return ok
  }

  // expose ไว้เรียกตอน submit
  window.__validateRequiredAndShow = validateAllAndShowMessages
}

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

document.getElementById('monthYear').onclick = () => {
  mode === 'month'
    ? ((yearBase =
        currentDate.getFullYear() - (currentDate.getFullYear() % 12)),
      renderYear())
    : renderMonth()
}

async function initUpdateProfile() {
  const calendarContainer = document.querySelector('.calendar-container')
  const occupationContainer = document.querySelector('.occupation-container')
  const channelContainer = document.querySelector('.channel-container')
  const dateInput = document.getElementById('dateofbirth')
  const occupationInput = document.getElementById('occupation')
  const howdidyouhearaboutusInput = document.getElementById(
    'howdidyouhearaboutus'
  )
  const form = document.querySelector('form')
  const inputs = form.querySelectorAll('input')
  const backBtn = document.querySelector('.back-btn')

  const editProfile = document.querySelector('.edit-profile')
  const textHeaderUpdate = document.querySelector('.text-header-update')
  const inputButtonLine = document.querySelector('.input-button.line')
  const connectText = document.querySelector('.connect-text')
  const paddingBox = document.querySelector('.padding-box')
  const orDivider = document.querySelector('.or-divider')
  const inputButtonLayout = document.querySelector('.input-button.layout')
  const btnRow = document.querySelector('.btn-row')
  const inputButtonCancle = btnRow.querySelector('.input-button.width41.gray')

  editProfile.style.display = 'none'
  textHeaderUpdate.style.display = 'block'
  if (
    Storage.profileData.lineuuid != '' &&
    Storage.profileData.lineuuid != null
  ) {
    inputButtonLine.style.display = 'none'
    connectText.style.display = 'block'
    paddingBox.style.display = 'block'
  } else {
    inputButtonLine.style.display = 'block'
    connectText.style.display = 'none'
    paddingBox.style.display = 'none'
  }
  paddingBox.style.display = 'block'
  orDivider.style.display = 'none'
  inputButtonLayout.style.display = 'none'
  btnRow.style.display = 'flex'

  inputs.forEach((input, index) => {
    input.disabled = false
  })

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

  installRequiredValidation()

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

      dateInput.dispatchEvent(new Event('change'))
      occupationInput.dispatchEvent(new Event('change'))
      howdidyouhearaboutusInput.dispatchEvent(new Event('change'))

      calendarContainer.classList.remove('show')
      occupationContainer.classList.remove('show')
      channelContainer.classList.remove('show')
    }
  })

  backBtn.addEventListener('click', () => {
    push({ route: '/', replace: true })
  })

  inputButtonCancle.addEventListener('click', () => {
    initProfile()
  })

  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const ok =
      (window.__validateRequiredAndShow &&
        window.__validateRequiredAndShow()) ??
      true
    if (!ok) return

    updateprofile()
  })

  inputButtonLayout.addEventListener('click', () => {
    handleApiError(error, { message: 'Load profile failed' })
  })
}

async function updateprofile() {
  const form = document.querySelector('form')
  const formData = new FormData(form)
  const rawData = {}

  for (const [key, value] of formData.entries()) {
    rawData[key] = value
  }

  const body = {
    mobile: rawData.mobilenumber,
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
  const service = new NetworkService()

  try {
    const response = await service.postMethod({
      api: NetworkAPI.updateprofile,
      header: { Authorization: `bearer ${accessToken}` },
      body,
    })

    if (response.error) {
      console.log(response.data)
      loadProfile()
    } else {
      const alert = new Alert()
      alert.setError({ header: 'Error Topic', desc: response.message })
    }

    console.log('Response:', response)
  } catch (error) {
    console.error('Login failed:', error)
  }
}

var step = 1

async function initProfile() {
  const backBtn = document.querySelector('.back-btn')
  const form = document.querySelector('form')
  const inputs = form.querySelectorAll('input')

  const editProfile = document.querySelector('.edit-profile')
  const textHeaderUpdate = document.querySelector('.text-header-update')
  const inputButtonLine = document.querySelector('.input-button.line')
  const connectText = document.querySelector('.connect-text')
  const paddingBox = document.querySelector('.padding-box')
  const orDivider = document.querySelector('.or-divider')
  const inputButtonLayout = document.querySelector('.input-button.layout')
  const btnRow = document.querySelector('.btn-row')

  editProfile.style.display = 'block'
  textHeaderUpdate.style.display = 'none'
  if (
    Storage.profileData.lineuuid != '' &&
    Storage.profileData.lineuuid != null
  ) {
    inputButtonLine.style.display = 'none'
    connectText.style.display = 'block'
  } else {
    inputButtonLine.style.display = 'block'
    connectText.style.display = 'none'
  }
  paddingBox.style.display = 'none'
  orDivider.style.display = 'block'
  inputButtonLayout.style.display = 'block'
  btnRow.style.display = 'none'

  inputs.forEach((input, index) => {
    const key = input.id
    console.log(key)

    switch (key) {
      case 'firstname':
        input.value = Storage.profileData.name
        break
      case 'lastName':
        input.value = Storage.profileData.surname
        break
      case 'nickname':
        input.value = Storage.profileData.nickName
        break
      case 'email':
        input.value = Storage.profileData.email
        break
      case 'mobilenumber':
        input.value = Storage.profileData.mobile
        break
      case 'dateofbirth':
        input.value = Storage.profileData.birthday
        const birthdayStr = Storage.profileData.birthday
        console.warn('birthday:', Storage.profileData.birthday)
        const parsedDate = new Date(birthdayStr)

        if (!isNaN(parsedDate)) {
          selectedDate = parsedDate
          currentDate = parsedDate
        } else {
          console.warn('⚠️ Invalid birthday:', birthdayStr)
          selectedDate = new Date()
          currentDate = new Date()
        }
        break
      case 'occupation':
        input.value = Storage.profileData.occupations
        selectedOccupation = Storage.profileData.occupations
        break
      case 'howdidyouhearaboutus':
        input.value = Storage.profileData.channel
        selectedChannel = Storage.profileData.channel
        break
      default:
        break
    }
    input.disabled = true
  })

  const genderValue = Storage.profileData.gender
  const allGenders = document.querySelectorAll('input[name="gender"]')
  allGenders.forEach((el) => (el.checked = false))

  if (genderValue === 'Male' || genderValue === 'Female') {
    const genderInput = document.querySelector(
      `input[name="gender"][value="${genderValue}"]`
    )
    if (genderInput) genderInput.checked = true
  } else {
    console.warn('❗ Unknown gender value (or null):', genderValue)
  }

  const service = new NetworkService()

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
    render()
    renderChannel()
    renderOccupation()

    // Calendar Event
    document.getElementById('calendar-body').addEventListener('click', (e) => {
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
        const selectedYear = parseInt(cell.dataset.year, 10)
        currentDate = new Date(selectedYear, currentDate.getMonth(), 1)
        renderMonth()
      }
    })

    // Occupation & Channel Selection
    document
      .getElementById('occupation-body')
      .addEventListener('click', (e) => {
        const val = e.target.closest('div')?.textContent
        if (val) selectedOccupation = val
        renderOccupation()
      })

    document.getElementById('channel-body').addEventListener('click', (e) => {
      const val = e.target.closest('div')?.textContent
      if (val) selectedChannel = val
      renderChannel()
    })
  } catch (error) {
    console.error('Login failed:', error)
  }

  console.log('🔍 backBtn', backBtn)
  console.log('🔍 editProfile', editProfile)
  backBtn.addEventListener('click', () => {
    push({ route: '/', replace: true })
  })

  editProfile.addEventListener('click', () => {
    initUpdateProfile()
  })

  inputButtonLine.disabled = false

  inputButtonLine.addEventListener('click', async () => {
    await lineLogin()
  })

  console.log(inputButtonLayout)

  inputButtonLayout.disabled = false

  inputButtonLayout.addEventListener('click', () => {
    Cookie.setCookie({ key: 'accessToken', value: null })
    handleApiError('', { message: 'Load profile failed' })
  })
}
async function lineLogin() {
  const form = document.querySelector('form')
  const inputs = form.querySelectorAll('input')
  inputs.forEach((input, index) => {
    input.disabled = false
  })

  const formData = new FormData(form)
  const rawData = {}

  for (const [key, value] of formData.entries()) {
    rawData[key] = value
  }

  console.log('🚀 Body to send:', form)

  const body = {
    mobile: rawData.mobilenumber,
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
  const service = new NetworkService()

  try {
    const response = await service.postMethod({
      api: NetworkAPI.updateprofile,
      header: { Authorization: `bearer ${accessToken}` },
      body,
    })

    if (!response.error) {
      console.log(response.data)
      const param = NetworkAPI.queryStringFromJson({
        redirectUrl: window.location.href,
      })

      try {
        const response = await service.postMethod({
          api: NetworkAPI.lineConnect + param,
          header: { Authorization: `bearer ${accessToken}` },
        })

        if (!response.error) {
          console.log(response.data)
          step = 3
          window.location.href = response.data
        }

        console.log('Response:', response)
      } catch (error) {
        console.error('Login failed:', error)
      }
    } else {
      const alert = new Alert()
      alert.setError({ header: 'Error Topic', desc: response.message })
    }

    console.log('Response:', response)
  } catch (error) {
    console.error('Login failed:', error)
  }
}

async function loadProfile() {
  console.log('✅ index.js default function running')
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

    setTimeout(async () => {
      await initProfile()
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)

    handleApiError(error, { message: 'Load profile failed' })
  }
}

window.addEventListener('DOMContentLoaded', async () => {
  console.log(
    '🔍 .edit-profile found?',
    document.querySelector('.edit-profile')
  )
  await loadProfile()
})

export default loadProfile
