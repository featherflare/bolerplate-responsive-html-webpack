import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Alert from '../util/alert.js'
import Cookie from '../util/cookie.js'
import { goToLogin } from '../util/navigation.js'
import { push } from '../util/router.js'
import Storage from '../util/storage.js'

function initLogin() {
  getContent()
  setLineLogin()
}

async function getContent() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const response = await service.getMethod({
      api: NetworkAPI.getContent,
      header: {},
    })
    console.log('Response:', response)

    Storage.setContent({
      paymentTerm: response.paymentTerm,
      privacyLink: response.privacyLink,
      termLink: response.termLink,
    })

    setTimeout(() => {}, 0)
  } catch (e) {
    goToLogin()
  }
}

function setLineLogin() {
  const backBtn = document.querySelector('.back-btn')
  const loginBottom = document.querySelector('.login-bottom')
  const loginChange = document.querySelector('.login-change.mobile')
  const loginButton = document.querySelector('.login-button.line')
  const privacy = document.querySelector('.privacy')

  

  backBtn.style.display = 'none'
  loginBottom.style.display = 'none'

  loginChange.onclick = (e) => {
    setLogin()
  }

  loginButton.onclick = (e) => {
    lineLogin()
  }
}

window.addEventListener('load', function () {
  const urlParams = new URLSearchParams(window.location.search)
  const sessionid = urlParams.get('sessionid')
  console.log(sessionid)

  if (sessionid) {
    window.history.replaceState({}, document.title, window.location.pathname)
    fetchAccessToken(sessionid)
  }
})

async function lineLogin() {
  const service = new NetworkService()
  const param = NetworkAPI.queryStringFromJson({
    redirectUrl: window.location.href,
  })

  try {
    const response = await service.postMethod({
      api: NetworkAPI.lineLogin + param,
    })

    if (!response.error) {
      console.log(response.data)
      window.location.href = response.data
    }

    console.log('Response:', response)
  } catch (error) {
    console.error('Login failed:', error)
  }
}

async function fetchAccessToken(sessionid) {
  const service = new NetworkService()
  const param = NetworkAPI.queryStringFromJson({
    sessionId: sessionid,
  })

  try {
    const response = await service.postMethod({
      api: NetworkAPI.lineVerify + param,
    })
    if (response.code == 'USR003') {
      Cookie.setCookie({ key: 'accessToken', value: response.data.accessToken })
      push({ route: '/register?login=line' })
    } else {
      Cookie.setCookie({ key: 'accessToken', value: response.data.accessToken })
      pushToHome()
    }
    console.log('Response:', response)
  } catch (error) {
    console.error('Login failed:', error)
  }
}

function setLogin() {
  const backBtn = document.querySelector('.back-btn')
  const inputField = document.querySelector('.input-field')
  const inputDesc = document.querySelector('.input-desc')
  const inputLoginM = document.querySelector('.input-login.mobile')
  const inputLoginL = document.querySelector('.input-login.line')
  const loginInput = document.querySelector('.login-input')
  const loginPolicy = document.querySelector('#policy')
  const loginButton = document.querySelector('.login-button.mobile')
  const loginBottom = document.querySelector('.login-bottom')
  const loginChange = document.querySelector('.login-change.line')

  const otpInput = document.querySelector('.otp-input')
  const otpMobile = document.querySelector('.otp-mobile')
  const otpTimer = document.querySelector('.otp-timer')
  const otpCode = document.querySelector('.otp-code')
  console.log('in login setting')

  // console.log('readOnly:', inputField.readOnly)
  // console.log('disabled:', inputField.disabled)

  var policyVal = false
  var mobileNumber = ''
  inputField.value = ''
  loginPolicy.checked = false

  inputField.removeEventListener
  loginPolicy.removeEventListener
  loginButton.removeEventListener

  backBtn.style.display = 'none'
  inputLoginM.style.display = 'block'
  inputLoginL.style.display = 'none'
  otpMobile.style.display = 'none'
  loginBottom.style.display = 'block'

  loginInput.style.display = 'flex'
  inputDesc.innerHTML = ''
  otpInput.style.display = 'none'
  otpTimer.style.display = 'none'
  otpCode.style.display = 'none'

  loginButton.disabled = true

  console.log(inputField)

  inputField.addEventListener('input', () => {
    inputField.value = inputField.value.replace(/\D/g, '').slice(0, 10)
    mobileNumber = inputField.value
    if (mobileNumber.length === 10) {
      mobileNumber = mobileNumber.slice(1)
    }
    console.log(mobileNumber)
  })

  loginPolicy.onclick = (e) => {
    policyVal = loginPolicy.checked
    loginButton.disabled = false
  }

  loginButton.onclick = async (e) => {
    e.preventDefault()

    if (!policyVal) {
      const alert = new Alert()
      alert.setError({
        header: 'Please accept the policy',
        desc: 'You must accept the Privacy Policy and Terms & Conditions before continuing.',
      })
      return
    }

    console.log('c')
    loginButton.disabled = true
    if (policyVal && mobileNumber.length >= 9) {
      await sendMobileLogin({
        isCheck: policyVal,
        mobileNumber: mobileNumber,
      })

      loginInput.style.display = 'none'
      inputDesc.innerHTML =
        'Please check your sms on your phone \n and verify OTP number 6 digits'
      otpInput.style.display = 'flex'
      otpMobile.innerHTML =
        'Your mobile number : 0' +
        mobileNumber.slice(0, 1) +
        'xxxxx' +
        mobileNumber.slice(mobileNumber.length - 2)
      otpMobile.style.display = 'block'
      loginBottom.style.display = 'none'

      const otpFields = Array.from(document.querySelectorAll('.otp-field'))
      otpFields.forEach((field, index) => {
        field.value = ''
        field.style.border = 'calc((0.3 * var(--perwidth))) solid #dddddd'
      })
      setOTP()
    }
  }

  loginChange.onclick = (e) => {
    inputLoginM.style.display = 'none'
    inputLoginL.style.display = 'block'
    loginBottom.style.display = 'none'
  }
}

async function sendMobileLogin({ isCheck, mobileNumber }) {
  mobileNumber = '+66' + mobileNumber

  const service = new NetworkService()

  try {
    const response = await service.postMethod({
      api: NetworkAPI.mobileLogin,
      body: { mobileNo: mobileNumber },
    })

    console.log('Response:', response)
    Storage.setLogin({
      mobile: mobileNumber,
      code: response.data.otp.refno,
      token: response.data.otp.token,
    })
  } catch (error) {
    console.error('Login failed:', error)
    goToLogin()
  }

  console.log(isCheck, mobileNumber)
}

let remaining = 60

function setOTP() {
  const backBtn = document.querySelector('.back-btn')
  const otpTimer = document.querySelector('.otp-timer')
  const otpCode = document.querySelector('.otp-code')
  const otpFields = Array.from(document.querySelectorAll('.otp-field'))
  backBtn.style.display = 'block'
  otpTimer.style.display = 'block'
  otpCode.style.display = 'block'

  remaining = 60
  const loginData = Storage.getLogin()
  otpCode.innerHTML = 'Ref Code : ' + loginData.code
  otpTimer.innerHTML = 'Expire in ' + remaining + ' sec'

  const interval = setInterval(() => {
    remaining--
    otpTimer.innerHTML = 'Expire in ' + remaining + ' sec'

    if (remaining <= 0) {
      clearInterval(interval)
      otpTimer.innerHTML = 'Code expired <span>Resend code</span>'
      const handleResend = async () => {
        const mobile = loginData.mobile.slice(3)

        await sendMobileLogin({
          isCheck: true,
          mobileNumber: mobile,
        })

        remaining = 60
        setOTP()
        otpTimer.removeEventListener('click', handleResend)
      }

      otpTimer.addEventListener('click', handleResend)
    }
  }, 1000)

  backBtn.addEventListener('click', () => {
    setLogin()
  })

  otpFields.forEach((field, index) => {
    field.removeEventListener
    field.addEventListener('input', (e) => {
      const value = e.target.value
      field.value = value.slice(0, 1)

      if (value.length === 1 && index < otpFields.length - 1) {
        otpFields[index + 1].focus()
      }

      const otpValue = otpFields.map((f) => f.value).join('')

      if (
        otpValue.length === otpFields.length &&
        otpFields.every((f) => f.value.length === 1)
      ) {
        handleOtpSubmit(otpValue)
      }
    })

    field.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
        otpFields[index - 1].focus()
      }
    })
  })
}

async function handleOtpSubmit(otpValue) {
  const otpFields = Array.from(document.querySelectorAll('.otp-field'))
  console.log('OTP Submitted:', otpValue)

  const service = new NetworkService()
  const loginData = Storage.getLogin()

  try {
    const response = await service.postMethod({
      api: NetworkAPI.mobileVerify,
      body: {
        mobileNo: loginData.mobile,
        token: loginData.token,
        pin: `${otpValue}`,
      },
    })

    console.log('Response:', response)
    if (response.code == 'USR001') {
      otpFields.forEach((field, index) => {
        field.value = ''
      })
      Cookie.setCookie({ key: 'accessToken', value: response.data.accessToken })
      push({ route: '/register?login=mobile' })
    } else if (response.code == 'OTP002') {
      otpFields.forEach((field, index) => {
        field.style.border = 'calc((0.3 * var(--perwidth))) solid #ef1414'
      })

      const alert = new Alert()
      alert.setError({ header: 'Error Topic', desc: response.message })
    } else {
      Cookie.setCookie({ key: 'accessToken', value: response.data.accessToken })
      pushToHome()
    }
  } catch (error) {
    console.error('Login failed:', error)
  }
}

function pushToHome() {
  window.scrollTo(0, 0)
  push({ route: '/' })
}

window.addEventListener('DOMContentLoaded', () => {
  console.log('b')
  initLogin()
})

export default initLogin
