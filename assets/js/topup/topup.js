import { push } from '../util/router.js'
import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Cookie from '../util/cookie.js'
import { currencyConvert } from '../util/math.js'
import Storage from '../util/storage.js'
import { format } from 'date-fns'
import { enUS } from 'date-fns/locale'

let selectBox = 'P0'
let amountTopup = 0
let myWalletTotal = 0

function initTopup({ topupPackage }) {
  const backBtn = document.querySelector('.appbar-back')
  const topupSelectType = document.querySelector('.topup-select-type')
  const topupSelect = document.querySelector('.topup-select')
  const topupSum = document.querySelector('.topup-sum')
  topupSelect.style.display = 'flex'
  topupSum.style.display = 'none'

  backBtn.removeEventListener('click', initSelect)
  backBtn.addEventListener('click', pushToHome)

  topupSelectType.innerHTML = ''
  topupPackage.forEach((pack) => {
    let amount = pack.desc.replace(' THB', '').split(', ').join('/ ')
    topupSelectType.innerHTML += `<div class="topup-select-type-box ${pack.code == selectBox ? 'selected' : ''}" data-id="${pack.code}">
                <div class="topup-select-type-box-row">
                  <div class="topup-select-type-box-title">${pack.name}</div>
                  <div class="topup-select-type-box-icon"></div>
                </div>
                <div class="topup-select-type-box-amount">${amount}</div>
              </div>
              `
  })

  const topupSelectTypeBoxs = document.querySelectorAll(
    '.topup-select-type-box'
  )

  topupSelectTypeBoxs.forEach((typeBox) => {
    function handleClick(e) {
      selectBox = typeBox.getAttribute('data-id')
      selectedPackage(e)
    }
    typeBox.removeEventListener('click', handleClick)

    typeBox.addEventListener('click', handleClick)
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
  topupSumBodyAmount.innerText = currencyConvert(amountTopup) + ' B.'
  topupSumBodyWalletAmount.innerText = myWalletTotal
  topupSumBodyDate.innerText = format(new Date(), 'dd MMMM yy', {
    locale: enUS,
  })
  topupSumBodyTime.innerText = format(new Date(), 'HH.mm', { locale: enUS })

  backBtn.removeEventListener('click', pushToHome)
  backBtn.addEventListener('click', initSelect)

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
    // pushToLogin()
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

  backBtn.removeEventListener('click', initSelect)
  backBtn.addEventListener('click', pushToHome)
}

function addAmount(selectAmount) {
  console.log(selectAmount)
  amountTopup = amountTopup + parseInt(selectAmount)
  const inputField = document.querySelector('.input-field')
  const topupSelectCardAmount = document.querySelector(
    '.topup-select-card-amount'
  )
  let currency = currencyConvert(amountTopup)

  inputField.value = `+${currency}`

  const myWallet = parseInt(Storage.profileData.walletBalance.split('.')[0])
  myWalletTotal = currencyConvert(myWallet + amountTopup)
  console.log(myWalletTotal)
  topupSelectCardAmount.innerHTML = currency
}

function selectedPackage(e) {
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

  if (selectBox == 'P0') {
    topupSelectAdd.style.display = 'flex'
    inputField.value = '+000'
    topupSelectCardAmount.innerHTML = '0'
    myWalletTotal = '0'
  } else {
    topupSelectAdd.style.display = 'none'
    inputField.value = '+50,000'
    topupSelectCardAmount.innerHTML = '50,000'
    myWalletTotal = '50,000'
  }
}

async function loadPackage() {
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
      initTopup({ topupPackage: response })
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    pushToLogin()
  }
}

function pushToHome() {
  window.scrollTo(0, 0)
  push({ route: '/' })
}

function pushToLogin() {
  push({ route: '/login' })
}

// window.addEventListener('DOMContentLoaded', async () => {
//   await loadPackage()
// })

export default loadPackage
