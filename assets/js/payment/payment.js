import { push } from '../util/router.js'
import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Cookie from '../util/cookie.js'
import Storage from '../util/storage.js'
import { currencyConvert, formatThaiDateTime } from '../util/math.js'
import SnapQRImage from '../util/snapQrImg.js'

let selectBox = 'QR'
let transRef
let paymentRef

function initPayment({ paymentMethod, transDetail }) {
  const backBtn = document.querySelector('.appbar-back')
  const paymentMethodType = document.querySelector('.payment-method-type')
  const paymentMethodCardText = document.querySelector(
    '.payment-method-card-text'
  )
  const paymentMethodCardAmount = document.querySelector(
    '.payment-method-card-amount'
  )

  const paymentmethod = document.querySelector('.payment-method')
  const paymentQR = document.querySelector('.payment-QR')
  const paymentMethodBTN = document.querySelector('.payment-method-btn')

  paymentmethod.style.display = 'flex'
  paymentQR.style.display = 'none'

  backBtn.addEventListener('click', pushToHome)

  paymentMethodType.innerHTML = ''
  paymentMethodCardText.innerHTML =
    transDetail.data.description + ' : ' + transDetail.data.totalTrans
  paymentMethodCardAmount.innerHTML = currencyConvert(
    transDetail.data.totalAmount
  )
  paymentMethod.forEach((pack) => {
    paymentMethodType.innerHTML += `<div class="payment-method-type-box ${pack.name == selectBox ? 'selected' : ''}" data-id="${pack.name}">
                <div class="payment-method-type-box-row">
                  <div class="payment-method-type-box-title"></div>
                  <div class="payment-method-type-box-icon">
                  ${pack.icon}</div>
                </div>
                <div class="payment-method-type-box-amount">${pack.name}</div>
              </div>
              `
  })

  const paymentMethodTypeBoxs = document.querySelectorAll(
    '.payment-method-type-box'
  )

  paymentMethodTypeBoxs.forEach((typeBox) => {
    function handleClick(e) {
      selectBox = typeBox.getAttribute('data-id')
      selectedPackage(e)
    }
    typeBox.removeEventListener('click', handleClick)

    typeBox.addEventListener('click', handleClick)
  })

  paymentMethodBTN.addEventListener('click', () => {
    console.log(transRef)
    console.log(transDetail.data.totalAmount)
    console.log(selectBox)
    sendPaymentGen({
      amount: transDetail.data.totalAmount,
      payRef: paymentRef ?? transDetail.data.paymentRef,
    })
  })
}

function initQRGen({ qrData }) {
  const backBtn = document.querySelector('.appbar-back')

  backBtn.addEventListener('click', pushToHome)

  const paymentmethod = document.querySelector('.payment-method')
  const paymentQR = document.querySelector('.payment-QR')

  paymentmethod.style.display = 'none'
  paymentQR.style.display = 'flex'

  const paymentQRimg = document.querySelector('.payment-QR-img')
  const paymentQRheader = document.querySelector('.payment-QR-header')
  const paymentQRamount = document.querySelector('.payment-QR-amount')
  const paymentQRexpire = document.querySelector('.payment-QR-expire')
  const paymentQRexpireSpan = paymentQRexpire.querySelector('span')
  const paymentQRBtn = document.querySelector('.payment-QR-btn')

  paymentQRimg.style.backgroundImage = `url('data:image/png;base64,${qrData.qrImage}')`
  paymentQRheader.innerHTML = `${qrData.payto}`
  paymentQRamount.innerHTML = `${currencyConvert(qrData.amount)} บาท`
  paymentQRexpireSpan.innerHTML = `${formatThaiDateTime({ input: qrData.expireDate })}`

  paymentQRBtn.addEventListener('click', () => {
    const snapImg = new SnapQRImage({
      qrImg: `data:image/png;base64,${qrData.qrImage}`,
      amount: `${currencyConvert(qrData.amount)} บาท`,
      expireTime: `คิวอาร์นี้มีอายุถึง ${formatThaiDateTime({ input: qrData.expireDate })}`,
      payTo: `${qrData.payto}`,
      bgColor: `${qrData.bgColor ?? '#10183f'}`,
      header: `${qrData.header ?? '/assets/images/appicon.svg'}`,
    })

    snapImg
  })
}

function selectedPackage(e) {
  const paymentMethodTypeBoxs = document.querySelectorAll(
    '.payment-method-type-box'
  )

  paymentMethodTypeBoxs.forEach((typeBox) => {
    typeBox.classList.remove('selected')
    if (typeBox.getAttribute('data-id') == selectBox) {
      typeBox.classList.add('selected')
    }
  })
}

async function loadPaymentMethod() {
  console.log('✅ index.js default function running')
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const response = await service.getMethod({
      api: NetworkAPI.getPaymentMethod,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    setTimeout(async () => {
      loadPaymentDetail({ paymentMethod: response })
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    pushToLogin()
  }
}

async function loadPaymentDetail({ paymentMethod }) {
  console.log('✅ index.js default function running')
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()
  const params = new URLSearchParams(window.location.search)
  transRef = Array.from(
    new Set(
      params
        .getAll('transaction')
        .map((v) => String(v).trim())
        .filter(Boolean)
    )
  )
  paymentRef = params.get('paymentRef')

  try {
    const response = await service.postMethod({
      api: NetworkAPI.getPaymentDetail,
      header: { Authorization: `bearer ${accessToken}` },
      body: { transRef: transRef, mobileNo: Storage.profileData.mobile },
    })
    console.log('Response:', response)

    setTimeout(async () => {
      initPayment({ paymentMethod: paymentMethod, transDetail: response })
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    pushToLogin()
  }
}

async function sendPaymentGen({ amount, payRef }) {
  console.log('✅ index.js default function running')
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const response = await service.postMethod({
      api: NetworkAPI.getPaymentGenerate,
      header: { Authorization: `bearer ${accessToken}` },
      body: {
        mobileNo: Storage.profileData.mobile,
        transRef: transRef,
        paymentRef: payRef,
        paymentType: selectBox,
        amount: amount,
        callbackUrl: window.location.href,
      },
    })
    console.log('Response:', response)

    setTimeout(async () => {
      if (response.data.paymentType != 'QR') {
        window.location.href = response.data.paymentLink
        // testupdatepayment()
      } else {
        console.log(response.data.paymentType)
        initQRGen({ qrData: response.data })
      }
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    // pushToLogin()
  }
}

async function testupdatepayment() {
  console.log('✅ index.js default function running')
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const param = NetworkAPI.queryStringFromJson({
      transRef: transRef,
      success: true,
    })
    const response = await service.postMethod({
      api: NetworkAPI.testupdatepayment + param,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    setTimeout(async () => {
      //   if (response.data.paymentType != 'QR') {
      //     window.location.href = response.data.paymentLink
      //   } else {
      //     console.log(response.data.paymentType)
      //   }
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    // pushToLogin()
  }
}

function pushToHome() {
  window.scrollTo(0, 0)
  push({ route: '/' })
}

function pushToLogin() {
  push({ route: '/login' })
}

export default loadPaymentMethod
