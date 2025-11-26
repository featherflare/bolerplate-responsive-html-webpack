import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Cookie from '../util/cookie.js'
import Storage from '../util/storage.js'
import SnapQRImage from '../util/snapQrImg.js'
import { goToHome } from '../util/navigation.js'
import { handleApiError } from '../util/errorHandler.js'
import { formatNumber, formatThaiDateTime } from '../util/formatters.js'
import { createBookingCard } from '../util/bookingCard.js'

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
  const paymentMethodCardWalletAmount = document.querySelector(
    '.payment-method-card-wallet-amount'
  )

  const paymentmethod = document.querySelector('.payment-method')
  const paymentQR = document.querySelector('.payment-QR')
  const paymentMethodBTN = document.querySelector('.payment-method-btn')

  const paymentMethodCard = document.querySelector('.payment-method-card')
  const paymentModal = document.getElementById('paymentModal')
  const paymentBody = document.getElementById('paymentBody')
  const paymentMethodRemark = document.querySelector('.payment-method-remark')

  console.log(Storage.getContent())

  paymentMethodRemark.innerHTML = Storage.getContent().paymentTerm

  if (paymentMethodCard && paymentModal) {
    if (!paymentMethodCard.dataset.modalBound) {
      paymentMethodCard.addEventListener('click', () => {
        paymentModal.classList.add('show')
      })
      paymentMethodCard.dataset.modalBound = 'true'
    }
  }

  if (paymentModal && !paymentModal.dataset.backdropBound) {
    paymentModal.addEventListener('click', (e) => {
      if (!e.target.closest('.payment-container')) {
        paymentModal.classList.remove('show')
      }
    })
    paymentModal.dataset.backdropBound = 'true'
  }

  paymentmethod.style.display = 'flex'
  paymentQR.style.display = 'none'

  const newBackBtn = backBtn.cloneNode(true)
  backBtn.parentNode.replaceChild(newBackBtn, backBtn)
  newBackBtn.addEventListener('click', goToHome)

  paymentMethodCardText.innerHTML =
    transDetail.data.description + ' : ' + transDetail.data.totalTrans
  paymentMethodCardAmount.innerHTML = formatNumber(
    transDetail.data.amount ?? transDetail.data.totalAmount
  )
  paymentMethodCardWalletAmount.innerHTML = formatNumber(
    Storage.profileData.walletBalance
  )

  if (paymentBody && transDetail?.data?.transactions) {
    paymentBody.innerHTML = ``
    const list = document.createElement('div')
    const btn = document.createElement('div')
    list.classList = 'payment-list'
    btn.classList = 'payment-btn'
    btn.innerHTML = 'Next'
    paymentBody.appendChild(list)
    paymentBody.appendChild(btn)
    transDetail.data.transactions.forEach((item) => {
      const card = createBookingCard(item, {
        classPrefix: 'payment-detail',
        defaultSelected: false,
        removable: false,
        showCoach: false,
      })
      list.appendChild(card)
    })
    btn.addEventListener('click', () => {
      paymentModal.classList.remove('show')
    })
  }

  const paymentMethodsHTML = paymentMethod
    .map(
      (
        pack
      ) => `<div class="payment-method-type-box ${pack.name == selectBox ? 'selected' : ''}" data-id="${pack.name}">
                <div class="payment-method-type-box-row">
                  <div class="payment-method-type-box-title"></div>
                  <div class="payment-method-type-box-icon">
                  ${pack.icon}</div>
                </div>
                <div class="payment-method-type-box-amount">${pack.name}</div>
              </div>`
    )
    .join('')
  paymentMethodType.innerHTML = paymentMethodsHTML

  paymentMethodType.addEventListener('click', (e) => {
    const typeBox = e.target.closest('.payment-method-type-box')
    if (!typeBox) return
    selectBox = typeBox.getAttribute('data-id')
    selectedPackage()
  })

  paymentMethodBTN.addEventListener('click', () => {
    console.log(transRef)
    console.log(transDetail.data.amount)
    console.log(selectBox)
    sendPaymentGen({
      amount: transDetail.data.amount ?? transDetail.data.totalAmount,
      payRef: paymentRef ?? transDetail.data.paymentRef,
    })
  })
}

function initQRGen({ qrData }) {
  const backBtn = document.querySelector('.appbar-back')

  const newBackBtn = backBtn.cloneNode(true)
  backBtn.parentNode.replaceChild(newBackBtn, backBtn)
  newBackBtn.addEventListener('click', goToHome)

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
  paymentQRamount.innerHTML = `${formatNumber(qrData.amount)} บาท`
  paymentQRexpireSpan.innerHTML = `${formatThaiDateTime({ input: qrData.expireDate })}`

  paymentQRBtn.addEventListener('click', () => {
    new SnapQRImage({
      qrImg: `data:image/png;base64,${qrData.qrImage}`,
      amount: `${formatNumber(qrData.amount)} บาท`,
      expireTime: `คิวอาร์นี้มีอายุถึง ${formatThaiDateTime({ input: qrData.expireDate })}`,
      payTo: `${qrData.payto}`,
      bgColor: `${qrData.bgColor ?? '#10183f'}`,
      header: `${qrData.header ?? '/assets/images/appicon.svg'}`,
    })
  })
}

function selectedPackage() {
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
    console.error('Load payment status failed:', error)
    handleApiError(error, { message: 'Load payment status failed' })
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

  console.log(transRef)
  console.log(paymentRef)

  window.history.replaceState({}, document.title, window.location.pathname)
  if (paymentRef) {
    try {
      const response = await service.postMethod({
        api: NetworkAPI.getPaymentStatus,
        header: { Authorization: `bearer ${accessToken}` },
        body: { paymentRef: paymentRef },
      })
      console.log('Response:', response)

      selectBox = response.data.paymentType
      response.data.transactions.forEach((trans) => {
        transRef.push(trans.transRef)
      })
      console.log(transRef)

      setTimeout(async () => {
        initPayment({ paymentMethod: paymentMethod, transDetail: response })
        sendPaymentGen({
          amount: response.data.amount,
          payRef: paymentRef ?? response.data.paymentRef,
        })
      }, 0)
    } catch (error) {
      console.error('Generate payment failed:', error)
      handleApiError(error, { message: 'Generate payment failed' })
    }
  } else {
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
      handleApiError(error, { message: 'Load payment method failed' })
    }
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
        if (response.data.paymentType === 'Wallet') {
          if (response.error) {
            new Alert().setError({
              header: 'เกิดข้อผิดพลาด',
              desc: response.message,
            })
          } else {
            goToHome()
          }
        } else {
          window.location.href = response.data.paymentLink
          // testupdatepayment()
        }
      } else {
        console.log(response.data.paymentType)
        initQRGen({ qrData: response.data })
      }
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    //
    handleApiError(error, { message: 'Load payment method failed' })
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

    handleApiError(error, { message: 'Load payment method failed' })
  }
}

export default loadPaymentMethod
