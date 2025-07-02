import NetworkAPI from '../assets/js/api/networkapi.js'
import NetworkService from '../assets/js/api/networkservice.js'
import Cookie from '../assets/js/util/cookie.js'
import { push } from '../assets/js/util/router.js'
import Storage from '../assets/js/util/storage.js'

console.log('test')

export default async function init() {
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

    setTimeout(() => {
      initHome()
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    push({ route: '/login' })
  }
}

function initHome() {
  const headerProfile = document.querySelector('.header-profile')
  const walletTotalBtn = document.querySelector('.wallet-total-btn')
  const bookingCourt = document.querySelector('.booking-court')
  const dashboardHeader = document.querySelector('.dashboard-header')

  headerProfile.addEventListener('click', () => {
    push({ route: '/updateprofile' })
  })

  walletTotalBtn.addEventListener('click', () => {
    push({ route: '/topup' })
  })

  bookingCourt.addEventListener('click', () => {
    push({ route: '/booking' })
  })

  if (
    Storage.profileData.currentLocation != null &&
    Storage.profileData.currentLocation != ''
  ) {
    dashboardHeader.innerHTML = `<div><span class="location-icon"></span>  ${Storage.profileData.currentLocation}</div>`
  }

  dashboardHeader.addEventListener('click', () => {
    getLocation()
  })
}

async function getLocation() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const response = await service.getMethod({
      api: NetworkAPI.getLocation,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)
    setTimeout(async () => {}, 0)
  } catch (error) {
    console.error('Login failed:', error)
    push({ route: '/login' })
  }
}

window.addEventListener('DOMContentLoaded', async () => {
  // init()
})
