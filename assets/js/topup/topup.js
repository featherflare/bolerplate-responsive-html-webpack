import { push } from '../util/router.js'
import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Cookie from '../util/cookie.js'
import Storage from '../util/storage.js'
import { format } from 'date-fns'
import { enUS } from 'date-fns/locale'
import { goToHome } from '../util/navigation.js'
import { handleApiError } from '../util/errorHandler.js'
import { formatNumber } from '../util/formatters.js'

let selectBox = 'P0'
let amountTopup = 0
let myWalletTotal = 0

const rememberedAmounts = Object.create(null)

function parsePackAmount(pack) {
  const raw = (pack?.desc || '').replace(/[^0-9.]/g, '')
  return raw ? parseInt(raw.split('.')[0], 10) : 0
}

function initTopup({ topupPackage }) {
  const backBtn = document.querySelector('.appbar-back')
  const topupSelectType = document.querySelector('.topup-select-type')
  const topupSelect = document.querySelector('.topup-select')
  const topupSum = document.querySelector('.topup-sum')
  topupSelect.style.display = 'flex'
  topupSum.style.display = 'none'

  const newBackBtn = backBtn.cloneNode(true)
  backBtn.parentNode.replaceChild(newBackBtn, backBtn)
  newBackBtn.addEventListener('click', goToHome)

  const packageHTML = topupPackage
    .map((pack) => {
      const amount = pack.desc.replace('Baht', '')
      return `<div class="topup-select-type-box ${pack.code == selectBox ? 'selected' : ''}" data-id="${pack.code}">
                <div class="topup-select-type-box-row">
                  <div class="topup-select-type-box-title">${pack.name}</div>
                  <div class="topup-select-type-box-icon"></div>
                </div>
                <div class="topup-select-type-box-amount">${amount}</div>
              </div>`
    })
    .join('')
  topupSelectType.innerHTML = packageHTML

  topupSelectType.addEventListener('click', (e) => {
    const typeBox = e.target.closest('.topup-select-type-box')
    if (!typeBox) return

    const code = typeBox.getAttribute('data-id')
    selectBox = code

    const currentPack = topupPackage.find((p) => p.code === code)

    if (rememberedAmounts[code] != null) {
      amountTopup = rememberedAmounts[code]
    } else if (code !== 'P0') {
      amountTopup = parsePackAmount(currentPack)
      rememberedAmounts[code] = amountTopup
    } else {
      amountTopup = rememberedAmounts['P0'] ?? amountTopup ?? 0
    }
    selectedPackage()
  })

  const topupSelectAddBox = document.querySelectorAll('.topup-select-add-box')
  topupSelectAddBox.forEach((addBox) => {
    let selectAmount = addBox.getAttribute('data-amount')
    addBox.addEventListener('click', () => {
      addAmount(selectAmount)
    })
  })

  const topupSelectBtn = document.querySelector('.topup-select-btn')
  topupSelectBtn.addEventListener('click', () => {
    console.log(myWalletTotal)
    console.log(topupPackage)
    console.log(selectBox)
    initSummary(topupPackage.find((pack) => pack.code === selectBox))
  })

  checkedPackageType()
}

function initSummary(pack) {
  const backBtn = document.querySelector('.appbar-back')
  const topupSelect = document.querySelector('.topup-select')
  const topupSum = document.querySelector('.topup-sum')
  const topupSumBodyPackHeader = document.querySelector(
    '.topup-sum-body-pack-header'
  )
  const headerSpan = topupSumBodyPackHeader.querySelector('span')
  const topupSumBodyAmount = document.querySelector('.topup-sum-body-amount')
  const topupSumBodyDate = document.querySelector('.topup-sum-body-date')
  const topupSumBodyTime = document.querySelector('.topup-sum-body-time')
  const topupSumBodyWalletAmount = document.querySelector(
    '.topup-sum-body-wallet-amount'
  )

  topupSelect.style.display = 'none'
  topupSum.style.display = 'flex'

  console.log(pack)
  headerSpan.innerText = pack.name
  topupSumBodyAmount.innerText = formatNumber(amountTopup) + ' B.'
  topupSumBodyWalletAmount.innerText = myWalletTotal
  topupSumBodyDate.innerText = format(new Date(), 'dd MMMM yy', {
    locale: enUS,
  })
  topupSumBodyTime.innerText = format(new Date(), 'HH.mm', { locale: enUS })

  backBtn.removeEventListener('click', goToHome)
  const newBackBtn = backBtn.cloneNode(true)
  backBtn.parentNode.replaceChild(newBackBtn, backBtn)
  newBackBtn.addEventListener('click', initSelect)

  const topupSumBtn = document.querySelector('.topup-sum-btn')
  topupSumBtn.addEventListener('click', () => {
    sendTopup()
  })
}

async function sendTopup() {
  console.log('✅ index.js default function running')
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const response = await service.postMethod({
      api: NetworkAPI.setTopup,
      header: { Authorization: `bearer ${accessToken}` },
      body: {
        mobileNo: Storage.profileData.mobile,
        amount: amountTopup,
        packageCode: selectBox,
      },
    })
    console.log('Response:', response)
    push({ route: `/payment?transaction=${response.data.transRef}` })
  } catch (error) {
    console.error('Login failed:', error)

    handleApiError(error, { message: 'Send topup failed' })
  }
}

function initSelect() {
  const backBtn = document.querySelector('.appbar-back')
  const topupSelect = document.querySelector('.topup-select')
  const topupSum = document.querySelector('.topup-sum')
  topupSelect.style.display = 'flex'
  topupSum.style.display = 'none'

  selectBox = 'P0'
  amountTopup = 0
  rememberedAmounts['P0'] = 0

  const inputField = document.querySelector('.input-field')
  const topupSelectCardAmount = document.querySelector(
    '.topup-select-card-amount'
  )
  if (inputField) inputField.value = '+000'
  if (topupSelectCardAmount) topupSelectCardAmount.innerHTML = '0'
  myWalletTotal = formatNumber(
    parseInt(
      (Storage?.profileData?.walletBalance || '0').toString().split('.')[0]
    ) || 0
  )

  const newBackBtn = backBtn.cloneNode(true)
  backBtn.parentNode.replaceChild(newBackBtn, backBtn)
  newBackBtn.addEventListener('click', goToHome)
}

function addAmount(selectAmount) {
  console.log(selectAmount)
  amountTopup = (amountTopup || 0) + parseInt(selectAmount || '0', 10)

  rememberedAmounts[selectBox] = amountTopup

  const inputField = document.querySelector('.input-field')
  const topupSelectCardAmount = document.querySelector(
    '.topup-select-card-amount'
  )
  const currency = formatNumber(amountTopup)

  if (inputField) inputField.value = `+${currency}`
  if (topupSelectCardAmount) topupSelectCardAmount.innerHTML = currency

  const myWallet =
    parseInt(
      (Storage?.profileData?.walletBalance || '0').toString().split('.')[0]
    ) || 0
  myWalletTotal = formatNumber(myWallet + amountTopup)
}

function selectedPackage() {
  const topupSelectTypeBoxs = document.querySelectorAll(
    '.topup-select-type-box'
  )

  topupSelectTypeBoxs.forEach((typeBox) => {
    typeBox.classList.remove('selected')
    if (typeBox.getAttribute('data-id') == selectBox) {
      typeBox.classList.add('selected')
    }
  })

  checkedPackageType()
}

function checkedPackageType() {
  const inputField = document.querySelector('.input-field')
  const topupSelectAdd = document.querySelector('.topup-select-add')
  const topupSelectCardAmount = document.querySelector(
    '.topup-select-card-amount'
  )

  console.log(topupSelectCardAmount)
  if (selectBox === 'P0') {
    topupSelectAdd.style.display = 'flex'
  } else {
    topupSelectAdd.style.display = 'none'
  }

  const currency = formatNumber(amountTopup)
  if (inputField) inputField.value = `+${currency}`
  if (topupSelectCardAmount) topupSelectCardAmount.innerHTML = currency

  const myWallet =
    parseInt(
      (Storage?.profileData?.walletBalance || '0').toString().split('.')[0]
    ) || 0
  myWalletTotal = formatNumber(myWallet + amountTopup)
}

async function getprofile() {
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
      coachId: response.coachId,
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

    setTimeout(() => {}, 0)
  } catch (error) {
    handleApiError(error, { message: 'Send topup failed' })
  }
}

async function loadPackage() {
  await getprofile()
  console.log('✅ index.js default function running')
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const response = await service.getMethod({
      api: NetworkAPI.getPackage,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    setTimeout(async () => {
      amountTopup = 0
      initTopup({ topupPackage: response })
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    handleApiError(error, { message: 'Load package failed' })
  }
}

// window.addEventListener('DOMContentLoaded', async () => {
//   await loadPackage()
// })

export default loadPackage
