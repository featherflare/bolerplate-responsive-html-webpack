const ENVIRONMENTS = {
  PROD: 'prod',
  DEV: 'dev',
}

class NetworkAPI {
  static baseUrl = (env = ENVIRONMENTS.DEV) => {
    switch (env) {
      case ENVIRONMENTS.PROD:
        return ''
      case ENVIRONMENTS.DEV:
        return 'https://stgapi-crystalsport.kegroup.co.th'
      default:
        return ''
    }
  }

  //Auth
  static mobileLogin = '/api/v2/auth/mobilelogin'
  static mobileVerify = '/api/v2/auth/mobileverify'
  static lineLogin = '/api/v2/auth/linelogin'
  static lineVerify = '/api/v2/auth/lineverify'
  static lineConnect = '/api/v2/auth/lineconnect'

  //Member
  static register = '/api/v2/member/register'
  static registerCon = '/api/v2/cons/register'
  static profile = '/api/v2/member/profile'
  static updateprofile = '/api/v2/member/updateprofile'
  static changelocation = '/api/v2/member/changelocation'

  //Booking
  static getCourt = '/api/v2/booking/court'
  static getTime = '/api/v2/booking/time'
  static getLocation = '/api/v2/booking/location'
  static getSearch = '/api/v2/booking/search'
  static getBooking = '/api/v2/booking'

  //Topup
  static getPackage = '/api/v2/topup/packages'
  static setTopup = '/api/v2/topup'

  //Payment
  static getPaymentMethod = '/api/v2/payment/method'
  static getPaymentDetail = '/api/v2/payment/detail'
  static getPaymentGenerate = '/api/v2/payment/generate'
  static getPaymentCheckstatus = '/api/v2/payment/checkstatus'
  static testupdatepayment = '/api/v2/payment/testupdatepayment'

  static queryStringFromJson = (json) => {
    const queryParts = []

    for (const key in json) {
      const value = json[key]

      if (value == null) continue // skip null or undefined

      if (Array.isArray(value)) {
        value.forEach((item, index) => {
          queryParts.push(
            `${encodeURIComponent(`${key}[${index}]`)}=${encodeURIComponent(item)}`
          )
        })
      } else {
        queryParts.push(
          `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
        )
      }
    }

    return '?' + queryParts.join('&')
  }
}

export default NetworkAPI
