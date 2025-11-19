import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Storage from '../util/storage.js'
import { push } from '../util/router.js'
import Cookie from '../util/cookie.js'
import { renderTeamIcons } from '../util/renderIconCoach.js'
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
import { goToHome } from '../util/navigation.js'
import { cancelBookingItem } from '../util/cancleBooking.js'
import { intFrom, formatNumber } from '../util/formatters.js'
import { handleApiError } from '../util/errorHandler.js'
import Alert from '../util/alert.js'

console.log('test')

// ------------------------ Coach/Profile State ------------------------ //
const coachState = { profile: null }

// ------------------------ Locale & Calendar State ------------------------ //
const localeMap = { th, en: enUS }
let currentDate = new Date()
let currentLang = 'en'
let mode = 'month'
let yearBase = currentDate.getFullYear()

// ------------------------ Selections ------------------------ //
let selectedDates = []
let selectedCourt = []
let selectedTime = []
let mobileValue
let selectedPackageLabel = ''
let selectedLocations = []

// ------------------------ Options ------------------------ //
let timeCon = []
let allowedDates = []

// ------------------------ Search/Suggest State ------------------------ //
let searchData
let lastSearchParams = { date: [], courtId: [], timeId: [], limit: 20 }

const pagesByLocId = {}
const lastPageByLocId = {}
const seenSlotsByLocId = {}
const slotMapByLocId = {}
const locMetaById = {}
const selectedSlots = [] // step3 selections
const selectedSlotKeysByLocId = {}

let summaryRowEl = null
let summaryRefs = null

// ------------------------ Confirm Summary (Step 4) State ------------------------ //
let confirmBookingList = [] // [{transRef,date,timeId,courtId,locId,locName,courtName,timeName,totalAmount, ...}]

// ------------------------ Local flags ------------------------ //
let preserveStep1OnReturn = false // ป้องกันการล้างรายการ Step 1 เมื่อกลับจาก Step 3
let preserveStep2OnReturn = false

//------------------------ Section Booking List ------------------------//
function initCoachBooking() {
  setBackBtn(1)
}

function clearBookingList() {
  const listEl = document.querySelector('.coach-booking-list-book-list')
  if (listEl) listEl.innerHTML = ''
}

function bindListButtons() {
  const addBtn = document.querySelector(
    '.coach-booking-list-book-btn:not(.fit)'
  )
  if (addBtn) addBtn.addEventListener('click', () => setBackBtn(2))

  // ปุ่ม Confirm Booking (ไป Step 4 ผ่าน API)
  bindConfirmBookingBtnStep1()
}

async function loadProfile() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const response = await service.getMethod({
      api: NetworkAPI.profile,
      header: { Authorization: `bearer ${accessToken}` },
    })

    Storage.setProfile({
      birthday: response.birthday,
      channel: response.channel,
      coachId: response.coachId,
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

    await loadCoachProfile(Storage.profileData.coachId)
  } catch (error) {
    console.error('Load profile failed:', error)
    handleApiError(error, { message: 'Load profile failed' })
  }
}

async function loadCoachProfile(coachId) {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()
  const qs = NetworkAPI.queryStringFromJson(coachId ? { coachId } : {})
  const url = `${NetworkAPI.getCoachProfile}${qs}`

  try {
    const resp = await service.getMethod({
      api: url,
      header: { Authorization: `bearer ${accessToken}` },
    })
    const raw = resp?.data ?? resp
    coachState.profile = normalizeCoachProfile(raw)
    try {
      localStorage.setItem('coachProfile', JSON.stringify(coachState.profile))
    } catch {}
    renderCourtCheckboxes()
  } catch (error) {
    console.error('Load coach profile failed:', error)
    handleApiError(error, { message: 'Load profile failed' })
  }
}

function normalizeCoachProfile(raw) {
  if (!raw || typeof raw !== 'object') return null
  return {
    coachId: raw.coachId ?? 0,
    isHeadCoach: !!raw.isHeadCoach,
    coachTeam: raw.coachTeam ?? '',
    coachName: raw.coachName ?? '',
    coachNickName: raw.coachNickName ?? '',
    coachInfo: raw.coachInfo ?? '',
    coachImg: raw.coachImg ?? '',
    coachRate: Array.isArray(raw.coachRate)
      ? raw.coachRate.map((r) => ({
          type: String(r?.type ?? ''),
          amount: String(r?.amount ?? '0'),
        }))
      : [],
    teamCourt: Array.isArray(raw.teamCourt)
      ? raw.teamCourt.map((t) => ({
          locId: String(t?.locId ?? ''),
          locName: String(t?.locName ?? ''),
          locAddress: String(t?.locAddress ?? ''),
          court: Array.isArray(t?.court)
            ? t.court.map((c) => ({
                courtId: String(c?.courtId ?? ''),
                name: String(c?.name ?? ''),
                sort: Number(c?.sort ?? 0),
              }))
            : [],
        }))
      : [],
    maxBookdate: raw.maxBookdate ?? '',
  }
}

// ---------- Ensure modals DOM ----------
function ensureCalendarDOM() {
  const container = document.querySelector('.calendar-container')
  if (!container) return
  if (!container.querySelector('#monthYear')) {
    container.innerHTML = `
      <div class="calendar-header">
        <button id="prevMonth" type="button" class="cal-nav prev"></button>
        <div id="monthYear" class="calendar-title"></div>
        <button id="nextMonth" type="button" class="cal-nav next"></button>
      </div>
      <div id="calendarBody"></div>
    `
  }
  ensureModalAddButton('.calendar-container', 'calendar-btn', () => {
    syncDateInputFromSelection()
  })
}

function ensureLocationDOM() {
  const container = document.querySelector('.location-container')
  if (!container) return
  if (!container.querySelector('#locationPickBody')) {
    container.innerHTML = `
      <div class="location-header">Select locations</div>
      <div id="locationPickBody" class="location-body"></div>
    `
  }
  ensureModalAddButton('.location-container', 'location-btn', () => {
    const input = document.getElementById('location')
    if (input) input.value = selectedLocations.map((x) => x.locName).join(', ')
  })
}

function ensureModalAddButton(containerSelector, btnClass, onAdd) {
  const cont = document.querySelector(containerSelector)
  if (!cont) return
  if (cont.querySelector(`.${btnClass}`)) return

  const footer = document.createElement('div')
  footer.className = `${btnClass}-footer`
  footer.innerHTML = `<div class="${btnClass}">Add</div>`
  cont.appendChild(footer)

  footer.querySelector(`.${btnClass}`).addEventListener('click', () => {
    if (typeof onAdd === 'function') onAdd()
    cont.classList.remove('show')
  })
}

// ------------------------ Data helpers ------------------------ //
function computeAllowedDatesFromProfile() {
  const days = Number(Storage?.profileData?.topupDays) || 14
  const base = startOfDay(new Date())
  allowedDates = Array.from({ length: days }, (_, i) => addDays(base, i)).map(
    startOfDay
  )
}

function getCoachProfileFromLocal() {
  try {
    return JSON.parse(localStorage.getItem('coachProfile')) || null
  } catch {
    return null
  }
}

function courtsFromCoachProfile() {
  const cp = coachState.profile || getCoachProfileFromLocal()
  if (!cp?.teamCourt?.length) return []
  const arr = []
  cp.teamCourt.forEach((t) =>
    (t.court || []).forEach((c) => {
      arr.push({
        courtId: String(c.courtId || ''),
        name: String(c.name || ''),
        sort: Number(c.sort || 0),
        locId: String(t.locId || ''),
        locName: String(t.locName || ''),
      })
    })
  )
  return arr.sort((a, b) => (a.sort || 0) - (b.sort || 0))
}

// ------------------------ Coach Profile (Step 2 header) ------------------------ //
function renderCoachProfileInStep2() {
  const wrap = document.querySelector('.coach-booking-book-user-coach-profile')
  if (!wrap) return

  const cp = coachState.profile || getCoachProfileFromLocal()
  if (!cp) {
    wrap.style.display = 'none'
    return
  }

  wrap.style.display = ''

  const imgEl = wrap.querySelector('.coach-booking-book-user-coach-profile-img')
  if (imgEl) {
    if (cp.coachImg) {
      imgEl.style.backgroundImage = `url("${cp.coachImg}")`
    } else {
      imgEl.style.backgroundImage = ''
    }
  }

  const nameEl = wrap.querySelector(
    '.coach-booking-book-user-coach-profile-name'
  )
  if (nameEl) nameEl.textContent = cp.coachName || ''

  const nickEl = wrap.querySelector(
    '.coach-booking-book-user-coach-profile-nickname'
  )
  if (nickEl) nickEl.textContent = cp.coachNickName || ''

  const posEl = wrap.querySelector(
    '.coach-booking-book-user-coach-profile-position'
  )
  if (posEl) {
    if (cp.isHeadCoach) {
      posEl.style.display = ''
      posEl.textContent = 'H'
    } else {
      posEl.style.display = 'none'
    }
  }

  const teamEl = wrap.querySelector(
    '.coach-booking-book-user-coach-profile-team'
  )
  if (teamEl) teamEl.textContent = cp.coachTeam ? `@${cp.coachTeam}` : ''
}

// ------------------------ Input helpers ------------------------ //
function setupMobileInput() {
  const el = document.getElementById('mobilenumber')
  if (!el) return
  el.removeAttribute('readonly')
  // if (!el.value && Storage?.profileData?.mobile) {
  //   el.value = String(Storage.profileData.mobile)
  //     .replace(/\D/g, '')
  //     .slice(0, 10)
  // }
  el.oninput = () => {
    el.value = el.value.replace(/\D/g, '').slice(0, 10)
    mobileValue = el.value
  }
}

function syncDateInputFromSelection() {
  const el = document.getElementById('date')
  if (!el) return
  el.value = selectedDates
    .slice()
    .sort((a, b) => a - b)
    .map((d) => format(d, 'yyyy-MM-dd', { locale: enUS }))
    .join(', ')
}

function setTimeInputValue() {
  const el = document.getElementById('time')
  if (!el) return
  el.value = selectedTime
    .map((t) =>
      String(t.name || '')
        .replace(/\:00/g, '')
        .replace('-', '–')
    )
    .join(', ')
}

function setCourtInputValue() {
  const el = document.getElementById('court')
  if (!el) return
  el.value = selectedCourt.map((c) => c.name).join(', ')
}

function updateLocationFromSelectedCourts() {
  const locInput = document.getElementById('location')
  if (!locInput) return
  if (selectedCourt.length === 0) {
    const cp = coachState.profile || getCoachProfileFromLocal()
    locInput.value = cp?.teamCourt?.[0]?.locName || ''
    return
  }
  const set = new Set(selectedCourt.map((c) => c.locName).filter(Boolean))
  locInput.value = Array.from(set).join(', ')
}

// ------------------------ Modal containers show/hide ------------------------ //
function setupInputTriggers() {
  const d = document
  const inDate = d.getElementById('date')
  const inTime = d.getElementById('time')
  const inPackage = d.getElementById('package')
  const inLocation = d.getElementById('location')
  const dateIcon = d.querySelector('.date-icon')
  const timeIcon = d.querySelector('.time-icon')

  const showOnly = (which) => {
    const map = {
      cal: d.querySelector('.calendar-container'),
      time: d.querySelector('.time-container'),
      pkg: d.querySelector('.package-container'),
      loc: d.querySelector('.location-container'),
    }
    Object.entries(map).forEach(([k, el]) =>
      el?.classList.toggle('show', k === which)
    )
  }

  const bind = (el, k) => {
    if (!el) return
    el.addEventListener('focus', () => {
      if (k === 'loc') {
        ensureLocationDOM()
        renderLocationPick()
      }
      showOnly(k)
    })
    el.addEventListener('click', () => {
      if (k === 'loc') {
        ensureLocationDOM()
        renderLocationPick()
      }
      showOnly(k)
    })
  }

  bind(inDate, 'cal')
  bind(inTime, 'time')
  bind(inPackage, 'pkg')
  bind(inLocation, 'loc')

  if (dateIcon) dateIcon.addEventListener('click', () => showOnly('cal'))
  if (timeIcon) timeIcon.addEventListener('click', () => showOnly('time'))

  document.addEventListener('click', (e) => {
    const containers = [
      '.calendar-container',
      '.time-container',
      '.package-container',
      '.location-container',
    ].map((s) => d.querySelector(s))
    const inputs = [inDate, inTime, inPackage, inLocation]
    const inside = [...containers, ...inputs].some(
      (el) => el && el.contains(e.target)
    )
    // if (!inside) containers.forEach((c) => c?.classList.remove('show'))
  })
}

// ------------------------ Calendar ------------------------ //
function render() {
  mode === 'month' ? renderMonth() : renderYear()
}

function renderMonth() {
  const monthYear = document.getElementById('monthYear')
  const calendarBody = document.getElementById('calendarBody')
  const locale = localeMap[currentLang]
  if (monthYear)
    monthYear.innerText = format(currentDate, 'MMMM yyyy', { locale })

  const start = startOfWeek(startOfMonth(currentDate), { weekStartsOn: 1 })
  const end = endOfWeek(endOfMonth(currentDate), { weekStartsOn: 1 })
  let day = start
  const rows = []

  while (day <= end) {
    const cells = Array.from({ length: 7 }, () => {
      const d = startOfDay(day)
      const isCurrentMonth = d.getMonth() === currentDate.getMonth()
      const outOfRange =
        !allowedDates.some((x) => isSameDay(x, d)) || !isCurrentMonth
      const isSelected = selectedDates.some((x) => isSameDay(x, d))
      const cell = `<td class="${outOfRange ? 'out' : ''} ${isSelected ? 'select' : ''}" data-date="${d.toISOString()}">${d.getDate()}</td>`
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

  if (calendarBody) {
    calendarBody.innerHTML = `
      <table class="calendar-table">
        <thead><tr class="calendar-table-header">${localeDays.map((d) => `<th>${d}</th>`).join('')}</tr></thead>
        <tbody>${rows.join('')}</tbody>
      </table>`
  }
}

function renderYear() {
  const monthYear = document.getElementById('monthYear')
  const calendarBody = document.getElementById('calendarBody')
  const startYear = currentDate.getFullYear() - (currentDate.getFullYear() % 12)
  const endYear = startYear + 11
  if (monthYear) monthYear.innerText = `${startYear} – ${endYear}`

  const html = Array.from({ length: 12 }, (_, i) => {
    const y = startYear + i
    const cls = [
      y === currentDate.getFullYear() ? 'active' : '',
      y === new Date().getFullYear() ? 'current-year' : '',
    ].join(' ')
    return `<div class="year-cell ${cls}" data-year="${y}">${y}</div>`
  }).join('')
  if (calendarBody)
    calendarBody.innerHTML = `<div class="year-grid">${html}</div>`
}

function attachCalendarEvent() {
  const monthYear = document.getElementById('monthYear')
  const calendarBody = document.getElementById('calendarBody')
  if (!calendarBody) return

  calendarBody.onclick = (e) => {
    const cell = e.target.closest('td') || e.target.closest('.year-cell')
    if (!cell) return

    if (mode === 'month') {
      const dateStr = cell.getAttribute('data-date')
      if (!dateStr) return
      const date = startOfDay(new Date(dateStr))
      const isInRange = allowedDates.some((d) => isSameDay(d, date))
      if (!isInRange) return

      const idx = selectedDates.findIndex((d) => isSameDay(d, date))
      if (idx > -1) selectedDates.splice(idx, 1)
      else selectedDates.push(date)

      setTimeout(() => renderMonth(), 0)
    } else {
      const y = parseInt(cell.dataset.year, 10)
      currentDate = new Date(y, currentDate.getMonth(), 1)
      mode = 'month'
      render()
    }
  }

  const prev = document.getElementById('prevMonth')
  const next = document.getElementById('nextMonth')
  if (prev)
    prev.onclick = () => {
      mode === 'month'
        ? (currentDate = addMonths(currentDate, -1))
        : (yearBase -= 12)
      render()
    }
  if (next)
    next.onclick = () => {
      mode === 'month'
        ? (currentDate = addMonths(currentDate, 1))
        : (yearBase += 12)
      render()
    }
  if (monthYear)
    monthYear.onclick = () => {
      mode = mode === 'month' ? 'year' : 'month'
      render()
    }
}

// ------------------------ Time (multi-select) ------------------------ //
function renderTime() {
  const body = document.getElementById('timeBody')
  if (!body) return
  body.innerHTML = timeCon
    .map(
      (t, i) =>
        `<div class="time-text ${selectedTime.some((x) => x.id == t.id) ? 'select' : ''}" data-id="${t.id}" data-index="${i}">${t.name}</div>`
    )
    .join('')

  ensureModalAddButton('.time-container', 'time-btn', () => {
    setTimeInputValue()
  })

  body.onclick = (e) => {
    const el = e.target.closest('.time-text')
    if (!el) return
    const idx = parseInt(el.dataset.index)
    const id = el.dataset.id
    const obj = timeCon[idx]
    const found = selectedTime.findIndex((t) => t.id == id)
    if (found > -1) {
      selectedTime.splice(found, 1)
      el.classList.remove('select')
    } else {
      selectedTime.push(obj)
      el.classList.add('select')
    }
    selectedTime.sort((a, b) => a.id - b.id)
  }
}

// ------------------------ Court (multi-select checkbox) ------------------------ //
function renderCourtCheckboxes() {
  const host = document.querySelector('.coach-booking-book-user .court-list')
  if (!host) return

  const courts = courtsFromCoachProfile()
  if (courts.length === 0) {
    host.innerHTML = '<div class="hint">No courts available</div>'
    setCourtInputValue()
    return
  }

  host.innerHTML = courts
    .map((c, i) => {
      const id = `court-${c.locId}-${c.courtId}-${i}`
      const checked = selectedCourt.some((s) => s.courtId === c.courtId)
        ? 'checked'
        : ''
      return `
      <input class="check" type="checkbox" id="${id}"
             data-court-id="${c.courtId}" data-court-name="${c.name}"
             data-loc-name="${c.locName}" ${checked}/>
      <label class="label" for="${id}">${c.name}</label>
    `
    })
    .join('')

  host.onchange = (e) => {
    const input = e.target.closest('input.check')
    if (!input) return
    const courtId = input.dataset.courtId
    const courtName = input.dataset.courtName
    const locName = input.dataset.locName

    const idx = selectedCourt.findIndex((c) => c.courtId === courtId)
    if (input.checked) {
      if (idx === -1) selectedCourt.push({ courtId, name: courtName, locName })
    } else {
      if (idx > -1) selectedCourt.splice(idx, 1)
    }
    setCourtInputValue()
  }

  setCourtInputValue()
}

// ------------------------ Package (single-select) ------------------------ //
function renderPackage() {
  const body = document.getElementById('packageBody')
  if (!body) return
  const cp = coachState.profile || getCoachProfileFromLocal()
  const rates = Array.isArray(cp?.coachRate) ? cp.coachRate : []

  const html = rates
    .map((r) => {
      const amount = String(r?.amount ?? '0').split('.')[0]
      const type = String(r?.type ?? '')
      const label = type ? `${type} ${amount} Bth./Hr` : `${amount} Bth./Hr`
      return `<div class="package-text" data-label="${label}">${label}</div>`
    })
    .join('')

  body.innerHTML = `<div class="package-divider"></div>${html}`

  ensureModalAddButton('.package-container', 'package-btn', () => {
    const input = document.getElementById('package')
    if (input && selectedPackageLabel) input.value = selectedPackageLabel
  })

  body.onclick = (e) => {
    const opt = e.target.closest('.package-text')
    if (!opt) return
    body
      .querySelectorAll('.package-text.select')
      .forEach((el) => el.classList.remove('select'))
    opt.classList.add('select')
    selectedPackageLabel = opt.dataset.label
  }
}

// ------------------------ Location (multi-select) ------------------------ //
function renderLocationPick() {
  ensureLocationDOM()
  const body = document.getElementById('locationPickBody')
  if (!body) return

  const cp = coachState.profile || getCoachProfileFromLocal()
  const map = new Map()
  ;(cp?.teamCourt || []).forEach((t) => {
    const locId = String(t.locId || '')
    const locName = String(t.locName || '').trim()
    if (!locName) return
    if (!map.has(locId)) map.set(locId, { locId, locName })
  })
  const locs = Array.from(map.values())

  if (locs.length === 0) {
    body.innerHTML = `<div class="empty-hint">No locations available</div>`
    return
  }

  const html = locs
    .map(
      (l) =>
        `<div class="location-text ${selectedLocations.some((x) => x.locId === l.locId) ? 'select' : ''}" data-id="${l.locId}" data-name="${l.locName}">${l.locName}</div>`
    )
    .join('')

  body.innerHTML = `<div class="location-divider"></div>${html}`

  body.onclick = (e) => {
    const it = e.target.closest('.location-text')
    if (!it) return
    const locId = it.dataset.id
    const locName = it.dataset.name
    const idx = selectedLocations.findIndex((x) => x.locId === locId)
    if (idx > -1) {
      selectedLocations.splice(idx, 1)
      it.classList.remove('select')
    } else {
      selectedLocations.push({ locId, locName })
      it.classList.add('select')
    }
  }
}

// ------------------------ Bind "Find your Court" ------------------------ //
function bindFindYourCourtBtn() {
  const btn = document.querySelector('.coach-booking-book-user-btn')
  if (btn && !btn.dataset.bound) {
    btn.addEventListener('click', onFindYourCourtClick)
    btn.dataset.bound = '1'
  }
}

function _datesToStrings(dates) {
  return (dates || []).map((d) => format(d, 'yyyy-MM-dd', { locale: enUS }))
}
function _courtIds() {
  return (selectedCourt || []).map((c) => String(c.courtId)).filter(Boolean)
}
function _locIds() {
  return (selectedLocations || []).map((l) => String(l.locId)).filter(Boolean)
}
function _timeIds() {
  return (selectedTime || []).map((t) => String(t.id)).filter(Boolean)
}

function onFindYourCourtClick() {
  const dateArr = _datesToStrings(selectedDates)
  const courtArr = _courtIds()
  const locArr = _locIds()
  const timeArr = _timeIds()

  if (mobileValue === '' || mobileValue === null || mobileValue === undefined)
    return
  searchBookingData(dateArr, courtArr, locArr, timeArr, 1, 20)
  setBackBtn(3)
}

// ------------------------ Select-All (Suggest step) ------------------------ //
function getAllSlotRows() {
  return document.querySelectorAll(
    '.coach-booking-book-suggest-group-list .book-card-single-row'
  )
}

function updateSelectAllState() {
  const btn = document.querySelector('.coach-booking-book-suggest-select-all')
  if (!btn) return
  const rows = getAllSlotRows()
  const total = rows.length
  const selected = document.querySelectorAll(
    '.coach-booking-book-suggest-group-list .book-card-single-row.select'
  ).length
  const all = total > 0 && selected === total
  btn.dataset.selected = all ? '1' : '0'
  btn.textContent = all ? 'Unselect all' : 'Select all'
}

function selectAllVisibleSlots() {
  const rows = getAllSlotRows()
  rows.forEach((row) => {
    const locId = row.getAttribute('data-loc-id') || row.dataset.locId
    const key = row.getAttribute('data-slot-key') || row.dataset.slotKey
    if (!locId || !key) return
    ensureLocState(locId)

    const selectedSet = selectedSlotKeysByLocId[locId]
    if (selectedSet.has(key)) {
      row.classList.add('select')
      return
    }

    const slot = slotMapByLocId[locId]?.get(key)
    const locMeta = locMetaById[locId] || { locId }
    if (!slot) return

    selectedSet.add(key)
    selectedSlots.push({ ...slot, ...locMeta, __locId: locId, __slotKey: key })
    row.classList.add('select')
  })
  ensureSummaryShown()
  updateSelectAllState()
}

function bindSelectAllButton() {
  const btn = document.querySelector('.coach-booking-book-suggest-select-all')
  if (btn && !btn.dataset.bound) {
    btn.addEventListener('click', () => {
      if (btn.dataset.selected === '1') {
        clearAllSelections()
        updateSelectAllState()
      } else {
        selectAllVisibleSlots()
      }
    })
    btn.dataset.bound = '1'
  }
}

// ------------------------ Suggest / Results helpers ------------------------ //
function ensureSummaryShown() {
  const bottom = document.querySelector('.coach-booking-book-suggest-bottom')
  const listWrap = document.querySelector('.coach-booking-book-suggest-list')
  const selectBtn = document.querySelector(
    '.coach-booking-book-suggest-select-btn'
  )

  if (!bottom || !listWrap || !selectBtn) return

  if (selectedSlots.length === 0) {
    bottom.style.display = 'none'
    listWrap.style.height = 'calc(-49 * var(--perwidth) + 100dvh)'
    if (summaryRowEl) {
      summaryRowEl.remove()
      summaryRowEl = null
      summaryRefs = null
    }
    return
  }

  bottom.style.display = 'block'
  listWrap.style.height = 'calc(-92 * var(--perwidth) + 100dvh)'

  const first = selectedSlots[0]
  const newKey = first.__slotKey || slotKey(first)

  if (!summaryRowEl) {
    summaryRowEl = buildSummaryRowFrom(first)
    bottom.insertBefore(summaryRowEl, selectBtn)
  } else {
    const currentKey = summaryRowEl.dataset.slotKeyDisplayed
    if (currentKey !== newKey) updateSummaryRowFrom(first)
  }

  summaryRowEl.setAttribute('data-count-select', String(selectedSlots.length))
  if (selectedSlots.length > 1) summaryRowEl.classList.add('multi')
  else summaryRowEl.classList.remove('multi')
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

  summaryRow.dataset.locId = slot.__locId || slot.locId || ''
  summaryRow.dataset.slotKeyDisplayed = slot.__slotKey || slotKey(slot)

  const dt = new Date(slot.date)
  const dayLabel = format(dt, 'EEE', { locale: enUS })
  t1.innerHTML = `${format(dt, 'dd MMM.', { locale: enUS })}<span>(${dayLabel})</span>`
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
  summaryRowEl.dataset.locId = slot.__locId || slot.locId || ''
  summaryRowEl.dataset.slotKeyDisplayed = slot.__slotKey || slotKey(slot)

  const dt = new Date(slot.date)
  const dayLabel = format(dt, 'EEE', { locale: enUS })
  summaryRefs.dateEl.innerHTML = `${format(dt, 'dd MMM.', { locale: enUS })}<span>(${dayLabel})</span>`
  summaryRefs.timeEl.textContent = slot.timeName
  summaryRefs.courtEl.textContent = slot.courtName
  summaryRefs.amountEl.textContent = slot.courtAmount
}

function ensureLocState(locId) {
  if (!pagesByLocId[locId]) pagesByLocId[locId] = 1
  if (!(locId in lastPageByLocId)) lastPageByLocId[locId] = false
  if (!seenSlotsByLocId[locId]) seenSlotsByLocId[locId] = new Set()
  if (!slotMapByLocId[locId]) slotMapByLocId[locId] = new Map()
  if (!selectedSlotKeysByLocId[locId])
    selectedSlotKeysByLocId[locId] = new Set()
}

function slotKey(book) {
  return `${book.date}|${book.timeId || book.timeName}|${book.courtId || book.courtName}`
}

function appendSlotsToList(listEl, slots, locId) {
  const seen = seenSlotsByLocId[locId]
  const slotMap = slotMapByLocId[locId]
  const selectedSet = selectedSlotKeysByLocId[locId]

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

    row.dataset.locId = locId
    row.dataset.slotKey = key
    row.tabIndex = 0
    row.setAttribute('role', 'button')

    const dt = new Date(book.date)
    const dayLabel = format(dt, 'EEE', { locale: enUS })
    d1.innerHTML = '|'
    d2.innerHTML = '|'

    t1.innerHTML = `${format(dt, 'dd MMM.', { locale: enUS })}<span>(${dayLabel})</span>`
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
      listEl.querySelector('.coach-booking-book-suggest-group-list-loading')
    )
  })
}

// เคลียร์ selection ของ suggest
function clearAllSelections() {
  selectedSlots.length = 0
  Object.keys(selectedSlotKeysByLocId).forEach((k) =>
    selectedSlotKeysByLocId[k].clear?.()
  )

  document
    .querySelectorAll(
      '.coach-booking-book-suggest-group .book-card-single-row.select'
    )
    .forEach((el) => el.classList.remove('select'))

  const bottom = document.querySelector('.coach-booking-book-suggest-bottom')
  const listWrap = document.querySelector('.coach-booking-book-suggest-list')
  if (bottom && listWrap) {
    bottom.style.display = 'none'
    listWrap.style.height = 'calc(-49 * var(--perwidth) + 100dvh)'
  }

  if (summaryRowEl) {
    summaryRowEl.remove()
    summaryRowEl = null
    summaryRefs = null
  }
  updateSelectAllState()
}

// ------------------------ Search & Paging ------------------------ //
async function searchBookingData(
  date,
  courtId,
  locId,
  timeId,
  page = 1,
  limit = 20
) {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  if (page === 1) {
    Object.keys(pagesByLocId).forEach((k) => delete pagesByLocId[k])
    Object.keys(lastPageByLocId).forEach((k) => delete lastPageByLocId[k])
    Object.keys(seenSlotsByLocId).forEach((k) => delete seenSlotsByLocId[k])
    clearAllSelections()
  }

  lastSearchParams = {
    date: Array.isArray(date) ? date : [],
    courtId: Array.isArray(courtId) ? courtId : [],
    timeId: Array.isArray(timeId) ? timeId : [],
    limit,
  }

  try {
    const response = await service.postMethod({
      api: NetworkAPI.getBookingSearch,
      header: { Authorization: `bearer ${accessToken}` },
      body: {
        page,
        limit,
        date: date && date.length ? date : null,
        courtId: courtId && courtId.length ? courtId : null,
        timeId: timeId && timeId.length ? timeId : null,
        locId: locId && locId.length ? locId : null,
      },
    })

    searchData = response
    initSearchBookingSuggest()
  } catch (error) {
    console.error('Search failed:', error)
    handleApiError(error, { message: 'Load profile failed' })
  }
}

async function fetchBookingPageForLoc(locId, page) {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()
  const { date, courtId, timeId, limit } = lastSearchParams

  const body = {
    page,
    limit,
    date: date && date.length > 0 ? date : null,
    courtId: courtId && courtId.length > 0 ? courtId : null,
    timeId: timeId && timeId.length > 0 ? timeId : null,
    locId: [locId],
  }

  const res = await service.postMethod({
    api: NetworkAPI.getBookingSearch,
    header: { Authorization: `bearer ${accessToken}` },
    body,
  })

  const data = Array.isArray(res)
    ? res.find((r) => r.locId === locId) || res[0]
    : res
  return data
}

// ------------------------ Build Suggest UI ------------------------ //
function initSearchBookingSuggest() {
  const group = document.querySelector('.coach-booking-book-suggest-group')
  if (!group) return

  group
    .querySelectorAll('.coach-booking-book-suggest-group-list')
    .forEach((el) => el.remove())

  let header = group.querySelector('.coach-booking-book-suggest-group-header')
  if (!header) {
    header = document.createElement('div')
    header.className = 'coach-booking-book-suggest-group-header'
    group.appendChild(header)
  }

  const locList = Array.isArray(searchData) ? searchData : [searchData]
  if (locList.length > 1) {
    header.innerHTML = `<div class="icon"></div><span class="place">All Location</span>`
  }

  locList.forEach((loc, idx) => {
    ensureLocState(loc.locId)
    locMetaById[loc.locId] = {
      locId: loc.locId,
      locName: loc.locName,
      locAddress: loc.locAddress,
    }

    const list = document.createElement('div')
    list.classList.add('coach-booking-book-suggest-group-list')

    if (locList.length === 1 && idx === 0) {
      header.innerHTML = `<div class="icon"></div>${loc.locName} <span class="place">${loc.locAddress}</span>`
    } else if (locList.length > 1) {
      const subHeader = document.createElement('div')
      subHeader.classList.add('coach-booking-book-suggest-group-list-header')
      subHeader.innerHTML = `${loc.locName} <span>${loc.locAddress}</span>`
      list.appendChild(subHeader)
    }

    appendSlotsToList(list, loc.slots || [], loc.locId)

    const loadMore = document.createElement('div')
    loadMore.classList.add('coach-booking-book-suggest-group-list-loading')
    loadMore.setAttribute('data-loc-id', loc.locId)
    loadMore.innerHTML = '[Tap Load more]'
    list.appendChild(loadMore)

    pagesByLocId[loc.locId] = loc.currentPage || 1
    lastPageByLocId[loc.locId] = !!loc.lastPage
    if (lastPageByLocId[loc.locId]) loadMore.style.display = 'none'

    group.appendChild(list)
  })

  const bottom = document.querySelector('.coach-booking-book-suggest-bottom')
  const listWrap = document.querySelector('.coach-booking-book-suggest-list')
  if (bottom && listWrap) {
    bottom.style.display = 'none'
    listWrap.style.height = 'calc(-49 * var(--perwidth) + 100dvh)'
  }

  bindSelectAllButton()
  updateSelectAllState()

  if (!group.dataset.boundClick) {
    group.addEventListener(
      'click',
      async (ev) => {
        const clickedRow = ev.target.closest?.('.book-card-single-row')
        if (clickedRow) {
          const locId = clickedRow.dataset.locId
          const key = clickedRow.dataset.slotKey
          if (!locId || !key) return
          ensureLocState(locId)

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
              mobile: mobileValue,
              __locId: locId,
              __slotKey: key,
            })
          }

          ensureSummaryShown()
          updateSelectAllState()
          return
        }

        const btn = ev.target.closest?.(
          '.coach-booking-book-suggest-group-list-loading'
        )
        if (!btn) return

        const locId = btn.getAttribute('data-loc-id')
        if (!locId) return
        ensureLocState(locId)
        if (lastPageByLocId[locId]) return

        const listEl = btn.parentElement
        btn.classList.add('loading')
        const originalText = btn.innerHTML
        btn.innerHTML = 'Loading...'

        try {
          const nextPage = (pagesByLocId[locId] || 1) + 1
          const data = await fetchBookingPageForLoc(locId, nextPage)

          if (!data || !Array.isArray(data.slots)) {
            btn.innerHTML = originalText
            btn.classList.remove('loading')
            return
          }

          appendSlotsToList(listEl, data.slots, locId)

          pagesByLocId[locId] = data.currentPage || nextPage
          if (data.lastPage) {
            lastPageByLocId[locId] = true
            btn.style.display = 'none'
          } else {
            btn.innerHTML = originalText
            btn.classList.remove('loading')
          }

          updateSelectAllState()
        } catch (e) {
          console.error('Load more failed:', e)
          btn.innerHTML = originalText
          btn.classList.remove('loading')
        }
      },
      { passive: true }
    )
    group.dataset.boundClick = '1'
  }

  // ปุ่ม Next -> กลับ Step 1 และใส่รายการลง list (append + กันโดนล้าง)
  if (bottom && !bottom.dataset.boundNext) {
    bottom.addEventListener('click', (ev) => {
      const sendBtn = ev.target.closest?.(
        '.coach-booking-book-suggest-select-btn'
      )
      if (sendBtn) {
        preserveStep1OnReturn = true
        setBackBtn(1)
        requestAnimationFrame(() => {
          const list = document.querySelector('.coach-booking-list-book-list')
          if (!list) return
          renderSelectedIntoBookingList(list, selectedSlots, { append: true })
          ensureStep1ListInteractions()
          bindStep1SelectAllButton()
          updateStep1SelectAllState()
          preserveStep1OnReturn = false
        })
      }
    })
    bottom.dataset.boundNext = '1'
  }
}

// ------------------------ Step 1 List (render/select/close) ------------------------ //
function getCoachNickFromState() {
  return (
    coachState?.profile?.coachNickName || coachState?.profile?.coachName || ''
  )
}
function getPackageTeamText() {
  const txt = (selectedPackageLabel || '').trim()
  if (!txt) return ''
  const m = txt.match(/^(.+?)\s*\d/)
  if (m) return m[1].trim()
  return txt.replace(/\s*Bth\.?\/Hr\.?/i, '').trim()
}

function removeSelectedSlotByKey(slotKey, locId) {
  const idx = selectedSlots.findIndex((s) => {
    const k =
      s.__slotKey ||
      `${s.locId}|${s.date}|${s.timeId || s.timeName}|${s.courtId || s.courtName}`
    return k === slotKey
  })
  if (idx > -1) selectedSlots.splice(idx, 1)

  if (locId && selectedSlotKeysByLocId[locId]) {
    selectedSlotKeysByLocId[locId].delete(slotKey)
  }

  const sugRow = document.querySelector(
    `.coach-booking-book-suggest-group .book-card-single-row[data-loc-id="${locId}"][data-slot-key="${slotKey}"]`
  )
  if (sugRow) sugRow.classList.remove('select')
}

function renderSelectedIntoBookingList(listEl, slots, { append = false } = {}) {
  if (!listEl) return

  // ถ้าไม่ append ให้ล้างเหมือนเดิม
  if (!append) {
    listEl.innerHTML = ''
  } else {
    // ถ้า append: เอาป้าย hint ออกก่อน (ถ้ามี)
    const hint = listEl.querySelector('.hint')
    if (hint) hint.remove()
  }

  if (!Array.isArray(slots) || slots.length === 0) {
    // ถ้าไม่มีของเก่าและไม่ได้ append ให้ใส่ hint
    if (!append || !listEl.querySelector('.booking-summary-card')) {
      const empty = document.createElement('div')
      empty.className = 'hint'
      empty.textContent = 'No selected bookings'
      listEl.appendChild(empty)
    }
    return
  }

  // สร้างเซ็ต key ของรายการที่มีอยู่แล้ว เพื่อป้องกันการซ้ำ
  const existingKeys = new Set(
    Array.from(listEl.querySelectorAll('.booking-summary-card'))
      .map((card) => card.dataset.slotKey)
      .filter(Boolean)
  )

  const coachNick = getCoachNickFromState()
  const teamText = getPackageTeamText()

  slots.forEach((s) => {
    const mobileForThisSlot = s.mobile || mobileValue || ''
    const locId = s.__locId || s.locId || ''
    const baseAmount = intFrom(
      typeof s.totalAmount !== 'undefined' ? s.totalAmount : s.courtAmount
    )

    // คีย์ของการ์ด (ให้ตรงกับ data-slot-key ที่ใช้ลบ/เช็คซ้ำ)
    const key =
      s.__slotKey ||
      `${locId}|${s.date}|${s.timeId || s.timeName}|${s.courtId || s.courtName}`

    // ข้ามถ้าซ้ำ
    if (existingKeys.has(key)) return
    existingKeys.add(key)

    // --- สร้างการ์ดเหมือนของเดิม --- //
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
    const amountEl = document.createElement('div')
    const close = document.createElement('div')

    card.classList.add('booking-summary-card')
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
    amountEl.classList.add('book-card-2-row-amount')
    close.classList.add('book-card-2-row-close')

    card.dataset.slotKey = key
    card.dataset.locId = String(locId)
    card.dataset.date = String(s.date || '')
    card.dataset.timeId = String(s.timeId || '')
    card.dataset.courtId = String(s.courtId || '')
    card.dataset.mobile = mobileForThisSlot
    card.dataset.totalAmount = String(baseAmount)

    // สำหรับ payload ภายหลัง
    card.dataset.coachId = String(coachState.profile?.coachId || '')
    card.dataset.coachType = teamText || ''

    location.textContent = s.locName + (' & ' + mobileForThisSlot ?? '') || ''
    row.appendChild(location)

    header.append('Court : ')
    courtSpan.textContent = s.courtName || ''
    header.appendChild(courtSpan)

    if (coachNick) {
      // if (mobileForThisSlot) {
      coachSpan.textContent = ` & ${coachNick}`
      // coachSpan.textContent = ` & ${mobileForThisSlot}`
      header.appendChild(coachSpan)
    }

    if (teamText) {
      renderTeamIcons(teamSpan, teamText, 'team-icon')
      teamSpan.style.display = 'inline-flex'
      header.appendChild(teamSpan)
    } else {
      teamSpan.style.display = 'none'
    }
    row.appendChild(header)

    try {
      dateEl.textContent = format(new Date(s.date), 'dd MMM yy', {
        locale: enUS,
      })
    } catch {
      dateEl.textContent = s.date || ''
    }
    div1.textContent = '|'
    timeEl.textContent = s.timeName || ''

    timeWrap.appendChild(dateEl)
    timeWrap.appendChild(div1)
    timeWrap.appendChild(timeEl)
    detail.appendChild(timeWrap)

    amountEl.textContent = formatNumber(baseAmount)
    detail.appendChild(amountEl)

    row.appendChild(detail)
    row.appendChild(close)
    card.appendChild(row)

    // default ให้ select ไว้
    row.classList.add('select')

    listEl.appendChild(card)
  })

  // ถ้ายังไม่มีการ์ดเลย ให้แสดง hint
  if (!listEl.querySelector('.booking-summary-card')) {
    const empty = document.createElement('div')
    empty.className = 'hint'
    empty.textContent = 'No selected bookings'
    listEl.appendChild(empty)
  }
}

function ensureStep1ListInteractions() {
  const listEl = document.querySelector('.coach-booking-list-book-list')
  if (!listEl || listEl.dataset.boundClick) return

  listEl.addEventListener(
    'click',
    (ev) => {
      const closeBtn = ev.target.closest('.book-card-2-row-close')
      if (closeBtn) {
        const card = closeBtn.closest('.booking-summary-card')
        if (card) {
          const slotKey = card.dataset.slotKey
          const locId = card.dataset.locId
          removeSelectedSlotByKey(slotKey, locId)
          card.remove()
          if (!listEl.querySelector('.booking-summary-card')) {
            const empty = document.createElement('div')
            empty.className = 'hint'
            empty.textContent = 'No selected bookings'
            listEl.appendChild(empty)
          }
          updateStep1SelectAllState()
        }
        return
      }

      const row = ev.target.closest('.book-card-2-row')
      if (!row) return
      row.classList.toggle('select')
      updateStep1SelectAllState()
    },
    { passive: true }
  )
  listEl.dataset.boundClick = '1'
}

function bindStep1SelectAllButton() {
  const btn = document.querySelector('.coach-booking-list-book-select-all')
  if (!btn || btn.dataset.bound) return
  btn.addEventListener('click', () => {
    const rows = document.querySelectorAll(
      '.coach-booking-list-book-list .book-card-2-row'
    )
    if (!rows.length) return
    const allSel = areStep1AllSelected()
    rows.forEach((r) => r.classList.toggle('select', !allSel))
    updateStep1SelectAllState()
  })
  btn.dataset.bound = '1'
}
function areStep1AllSelected() {
  const rows = document.querySelectorAll(
    '.coach-booking-list-book-list .book-card-2-row'
  )
  const selected = document.querySelectorAll(
    '.coach-booking-list-book-list .book-card-2-row.select'
  )
  return rows.length > 0 && selected.length === rows.length
}
function updateStep1SelectAllState() {
  const btn = document.querySelector('.coach-booking-list-book-select-all')
  if (!btn) return
  btn.textContent = areStep1AllSelected() ? 'Unselect all' : 'Select all'
}

// ------------------------ Step 1 -> Step 4 (Confirm Booking via API) ------------------------ //
function buildBookingPayload() {
  // ใช้เฉพาะรายการที่ select ใน list หน้า Step 1
  const rows = document.querySelectorAll(
    '.coach-booking-list-book-list .book-card-2-row.select'
  )
  if (!rows.length) return []

  const mobile = Storage?.profileData?.mobile || ''
  const pkgVal = document.getElementById('package')?.value?.trim() || ''
  const pkgType = (pkgVal.match(/^(.+?)\s*\d/)?.[1] || pkgVal)
    .replace(/\s*Bth\.?\/Hr\.?/i, '')
    .trim()

  const coachIdFallback = coachState.profile?.coachId
    ? String(coachState.profile.coachId)
    : ''

  const payload = []
  rows.forEach((row) => {
    const card = row.closest('.booking-summary-card')
    if (!card) return
    const obj = {}
    const add = (k, v) => {
      const s = (v ?? '').toString().trim()
      if (s) obj[k] = s
    }
    // add('mobileNo', mobile)
    add('mobileNo', card.dataset.mobile || mobile)
    add('bookingDate', card.dataset.date)
    add('locId', card.dataset.locId)
    add('courtId', card.dataset.courtId)
    add('timeId', card.dataset.timeId)
    add('coachId', card.dataset.coachId || coachIdFallback)
    add('coachType', card.dataset.coachType || pkgType)
    payload.push(obj)
  })
  return payload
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

    console.log(response)

    // const items = Array.isArray(response?.data)
    //   ? response.data
    //   : [response?.data]
    // confirmBookingList = items.filter(Boolean)

    // setBackBtn(4)
    // requestAnimationFrame(() => {
    //   const wrap = document.querySelector('.coach-booking-summary-list')
    //   if (!wrap) return
    //   renderSummaryListStep4(wrap, confirmBookingList)
    //   wireSummaryInteractionsStep4()
    //   bindSummarySelectAllButton()
    //   updateSummaryStep4()
    //   updateSummarySelectAllState()
    // })

    new Alert().setError({
      header: response.header,
      desc: response.message,
      closeFunction: goToHome,
    })
    // goToHome()
  } catch (error) {
    console.error('Confirm booking failed:', error)
    handleApiError(error, { message: 'Load profile failed' })
  }
}

function bindConfirmBookingBtnStep1() {
  const btn = document.querySelector('.coach-booking-list-book-btn.fit')
  if (!btn || btn.dataset.bound) return

  btn.addEventListener('click', async () => {
    const payload = buildBookingPayload()
    if (!payload.length) return
    await confirmBooking(payload)
  })

  btn.dataset.bound = '1'
}

// ------------- Step 4: Summary rendering & interactions ------------- //
function renderSummaryListStep4(listEl, items) {
  listEl.innerHTML = ''
  if (!Array.isArray(items) || items.length === 0) {
    const empty = document.createElement('div')
    empty.className = 'hint'
    empty.textContent = 'No pending bookings'
    listEl.appendChild(empty)
    return
  }

  items.forEach((s) => {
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

    // การ์ด 2 แถว (ใช้คลาสเดิม)
    card.classList.add('booking-summary-card')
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

    card.dataset.transRef = String(s.transRef || '')
    card.dataset.totalAmount = String(intFrom(s.totalAmount))
    card.dataset.courtAmount = String(intFrom(s.courtAmount || s.totalAmount))
    card.dataset.coachAmount = String(intFrom(s.coachAmount || 0))

    location.textContent = s.locName || ''
    row.appendChild(location)

    header.append('Court : ')
    courtSpan.textContent = s.courtName || ''
    header.appendChild(courtSpan)

    // Coach: ใช้จาก API ก่อน ถ้าไม่มีค่อย fallback เป็น coachState
    const coachNick = s.coachNickName || getCoachNickFromState()
    if (coachNick) {
      coachSpan.textContent = ` & Coach ${coachNick}`
      header.appendChild(coachSpan)
    }

    // Team: ใช้ coachType จาก API ก่อน ถ้าไม่มีค่อย fallback เป็น package input
    const teamFromApi = (s.coachType || '').trim()
    if (teamFromApi) {
      renderTeamIcons(teamSpan, teamFromApi, 'team-icon')
      teamSpan.style.display = 'inline-flex'
      header.appendChild(teamSpan)
    } else {
      const teamText = getPackageTeamText()
      if (teamText) {
        renderTeamIcons(teamSpan, teamText, 'team-icon')
        teamSpan.style.display = 'inline-flex'
        header.appendChild(teamSpan)
      }
    }

    row.appendChild(header)

    try {
      const raw = s.bookingDate || s.date
      dateEl.textContent = format(new Date(raw), 'dd MMM yy', { locale: enUS })
    } catch {
      dateEl.textContent = s.bookingDate || s.date || ''
    }
    div1.textContent = '|'
    timeEl.textContent = s.timeName || ''

    timeWrap.appendChild(dateEl)
    timeWrap.appendChild(div1)
    timeWrap.appendChild(timeEl)
    detail.appendChild(timeWrap)

    amount.textContent = formatNumber(intFrom(s.totalAmount))
    detail.appendChild(amount)

    row.appendChild(detail)
    row.appendChild(close)
    card.appendChild(row)

    // default select
    row.classList.add('select')

    listEl.appendChild(card)
  })
}

function areSummaryAllSelected() {
  const rows = document.querySelectorAll(
    '.coach-booking-summary-list .book-card-2-row'
  )
  const selected = document.querySelectorAll(
    '.coach-booking-summary-list .book-card-2-row.select'
  )
  return rows.length > 0 && rows.length === selected.length
}

function updateSummarySelectAllState() {
  const btn = document.querySelector('.coach-booking-summary-select-all')
  if (!btn) return
  btn.textContent = areSummaryAllSelected() ? 'Unselect all' : 'Select all'
}

function bindSummarySelectAllButton() {
  const btn = document.querySelector('.coach-booking-summary-select-all')
  if (!btn || btn.dataset.bound) return

  btn.addEventListener('click', () => {
    const rows = document.querySelectorAll(
      '.coach-booking-summary-list .book-card-2-row'
    )
    if (!rows.length) return
    const all = areSummaryAllSelected()
    rows.forEach((r) => r.classList.toggle('select', !all))
    updateSummaryStep4() // อัปเดตรวมยอด/จำนวน
    updateSummarySelectAllState() // อัปเดตปุ่มให้ตรงสถานะ
  })

  btn.dataset.bound = '1'
}

function getSelectedSummaryCards() {
  return Array.from(
    document.querySelectorAll(
      '.coach-booking-summary-list .booking-summary-card .book-card-2-row.select'
    )
  )
    .map((row) => row.closest('.booking-summary-card'))
    .filter(Boolean)
}

function removeSlotByKeyFromSummary(slotKey) {
  const idx = confirmBookingList.findIndex(
    (s) => String(s.transRef) === String(slotKey)
  )
  if (idx > -1) {
    confirmBookingList.splice(idx, 1)
    return true
  }
  return false
}

function wireSummaryInteractionsStep4() {
  const listEl = document.querySelector('.coach-booking-summary-list')
  const bottom = document.querySelector('.coach-booking-summary-bottom')
  if (!listEl || listEl.dataset.boundClick) {
    // will still bind bottom below
  } else {
    listEl.addEventListener(
      'click',
      async (ev) => {
        const card = ev.target.closest('.booking-summary-card')
        if (!card) return

        // ปุ่ม close -> call API (ถ้ามี transRef จริง) จากนั้นลบการ์ดออก
        if (ev.target.closest('.book-card-2-row-close')) {
          const transRef = card.dataset.transRef
          let ok = true
          if (transRef) {
            const result = await cancelBookingItem({
              transRef,
              bookingCode: 'COURT',
            })
            ok = !!result?.ok
          }
          if (ok) {
            removeSlotByKeyFromSummary(transRef)
            card.remove()
            updateSummaryStep4()
            updateSummarySelectAllState()
          } else {
            console.error('Cancel booking failed')
          }
          return
        }

        // toggle select
        const rowEl = ev.target.closest('.book-card-2-row')
        if (rowEl) {
          rowEl.classList.toggle('select')
          updateSummaryStep4()
          updateSummarySelectAllState()
        }
      },
      { passive: true }
    )
    listEl.dataset.boundClick = '1'
  }

  // Proceed to Payment
  if (bottom && !bottom.dataset.boundProceed) {
    const btnProceed = bottom.querySelector('.coach-booking-summary-btn')
    if (btnProceed) {
      btnProceed.addEventListener(
        'click',
        () => {
          const selectedCards = getSelectedSummaryCards()
          const refs = selectedCards
            .map((c) => c.dataset.transRef)
            .filter(Boolean)
          const uniqueRefs = [...new Set(refs)]
          if (uniqueRefs.length === 0) return
          const query = uniqueRefs
            .map((r) => `transaction=${encodeURIComponent(r)}`)
            .join('&')
          push({ route: `/payment?${query}` })
        },
        { passive: true }
      )
    }
    bottom.dataset.boundProceed = '1'
  }
}

function updateSummaryStep4() {
  const bottom = document.querySelector('.coach-booking-summary-bottom')
  if (!bottom) return

  const selectedCards = getSelectedSummaryCards()
  let total = 0
  selectedCards.forEach((card) => {
    total += intFrom(card.dataset.totalAmount)
  })

  const amountEl = bottom.querySelector('.coach-booking-summary-amount')
  if (amountEl) amountEl.textContent = formatNumber(total)

  const texts = bottom.querySelectorAll('.coach-booking-summary-text')
  if (texts[0]) texts[0].textContent = `${selectedCards.length} bookings`
  updateSummarySelectAllState()
  // texts[1] = "Baht" อยู่แล้วตาม markup
}

// ------------------------ API loads ------------------------ //
async function loadTimeOptions() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()
  const myLocId = Storage?.profileData?.currentLocation?.locId ?? ''
  const qs = myLocId ? NetworkAPI.queryStringFromJson({ locId: myLocId }) : ''
  const resp = await service.getMethod({
    api: qs ? NetworkAPI.getTime + qs : NetworkAPI.getTime,
    header: { Authorization: `bearer ${accessToken}` },
  })
  timeCon = Array.isArray(resp) ? resp : []
}

// ------------------------ Reset Step 2 form ------------------------ //
function resetBookingUserForm() {
  // ล้าง selections
  selectedDates = []
  selectedCourt = []
  selectedTime = []
  selectedPackageLabel = ''
  selectedLocations = []

  // ล้างค่าที่โชว์ใน input (ยกเว้นเบอร์มือถือ)
  const ids = ['date', 'time', 'package', 'location', 'court']
  ids.forEach((id) => {
    const el = document.getElementById(id)
    if (el) el.value = ''
  })
}

// ------------------------ Init (Step 2 form) ------------------------ //
async function initCoachBookingUser() {
  if (!preserveStep2OnReturn) {
    resetBookingUserForm()
  }

  computeAllowedDatesFromProfile()
  setupMobileInput()
  setupInputTriggers()

  await loadTimeOptions()

  ensureCalendarDOM()
  ensureLocationDOM()

  render()
  attachCalendarEvent()

  renderTime()
  renderCourtCheckboxes()
  renderPackage()
  renderLocationPick()

  ensureModalAddButton('.calendar-container', 'calendar-btn', () =>
    syncDateInputFromSelection()
  )
  ensureModalAddButton('.time-container', 'time-btn', () => setTimeInputValue())
  ensureModalAddButton('.package-container', 'package-btn', () => {
    const input = document.getElementById('package')
    if (input && selectedPackageLabel) input.value = selectedPackageLabel
  })
  ensureModalAddButton('.location-container', 'location-btn', () => {
    const input = document.getElementById('location')
    if (input) input.value = selectedLocations.map((x) => x.locName).join(', ')
  })

  const cp = coachState.profile || getCoachProfileFromLocal()
  const firstLocName = cp?.teamCourt?.[0]?.locName || ''
  const firstLocId = cp?.teamCourt?.[0]?.locId || ''
  const locInput = document.getElementById('location')
  if (locInput && !locInput.value && firstLocName) {
    locInput.value = firstLocName
    selectedLocations = [
      { locId: String(firstLocId), locName: String(firstLocName) },
    ]
  }

  bindFindYourCourtBtn()

  preserveStep2OnReturn = false
}

//------------------------ Section Show/Back ------------------------//
function showStep(step) {
  const coachBookingListBook = document.querySelector(
    '.coach-booking-list-book'
  )
  const coachBookingBookUser = document.querySelector(
    '.coach-booking-book-user'
  )
  const coachBookingBookSuggest = document.querySelector(
    '.coach-booking-book-suggest'
  )
  const coachBookingSummaryBook = document.querySelector(
    '.coach-booking-summary-book'
  )
  const backBtn = document.querySelector('.appbar-back')

  if (step === 1) {
    coachBookingListBook.style.display = 'block'
    coachBookingBookUser.style.display = 'none'
    coachBookingBookSuggest.style.display = 'none'
    coachBookingSummaryBook.style.display = 'none'
    if (backBtn) backBtn.onclick = goToHome
    if (!preserveStep1OnReturn) {
      clearBookingList()
    }
    bindListButtons()
    loadProfile()
    bindStep1SelectAllButton()
    ensureStep1ListInteractions()
    updateStep1SelectAllState()
  } else if (step === 2) {
    coachBookingListBook.style.display = 'none'
    coachBookingBookUser.style.display = 'block'
    coachBookingBookSuggest.style.display = 'none'
    coachBookingSummaryBook.style.display = 'none'
    if (backBtn) backBtn.onclick = () => setBackBtn(1)
    renderCoachProfileInStep2()
    initCoachBookingUser()
  } else if (step === 3) {
    coachBookingListBook.style.display = 'none'
    coachBookingBookUser.style.display = 'none'
    coachBookingBookSuggest.style.display = 'block'
    coachBookingSummaryBook.style.display = 'none'
    if (backBtn)
      backBtn.onclick = () => {
        preserveStep2OnReturn = true
        setBackBtn(2)
      }
  } else {
    coachBookingListBook.style.display = 'none'
    coachBookingBookUser.style.display = 'none'
    coachBookingBookSuggest.style.display = 'none'
    coachBookingSummaryBook.style.display = 'block'
    if (backBtn) backBtn.onclick = goToHome
  }
}

function setBackBtn(step) {
  if (step === 1) {
    showStep(1)
  } else if (step === 2) {
    showStep(2)
  } else if (step === 3) {
    showStep(3)
  } else {
    showStep(4)
  }
}

window.addEventListener('DOMContentLoaded', () => {})

export default initCoachBooking
