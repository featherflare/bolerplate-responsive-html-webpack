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

  //Content
  static getContent = '/api/v2/content'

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
  static getBooking = '/api/v2/booking'
  static getBookingSearch = '/api/v2/booking/search'
  static getBookingSearchbycoach = '/api/v2/booking/searchbycoach'
  // static getBookingRecommendation = '/api/v2/booking/recommendation'
  static getBookingPreference = '/api/v2/booking/preference'

  static getBookingUnpaid = '/api/v2/booking/unpaid'
  static getBookingPending = '/api/v2/booking/pending'
  static getBookingHistory = '/api/v2/booking/history'

  static getBookingUpcoming = '/api/v2/booking/upcoming'

  static sendCancelBooking = '/api/v2/booking/cancel'
  static sendCancelPayment = '/api/v2/payment/cancel'

  static getBookingReview = '/api/v2/booking/review'
  static sendBookingSubmitReview = '/api/v2/booking/submitreview'

  //CoachBooking
  static getCoachList = '/api/v2/coach/list'
  static getCoachAvailable = '/api/v2/coach/available'
  static getCoachSetAvailable = '/api/v2/coach/setavailable'
  static getCoachProfile = '/api/v2/coach/profile'

  static getCoachCourt = '/api/v2/coach/teamcourt'
  static getCoachTime = '/api/v2/coach/inserttimetable'
  static getCoachBooking = '/api/v2/coach/booking'
  static getCoachInfo = '/api/v2/coach/info'
  static getCoachBookingHistory = '/api/v2/coach/bookinghistory'
  static getCoachTimetable = '/api/v2/coach/timetable'
  static getCoachSchedule = '/api/v2/coach/schedule'

  static fetchCoachCheckIn = '/api/v2/coach/checkin'

  //Topup
  static getPackage = '/api/v2/topup/packages'
  static setTopup = '/api/v2/topup'

  //Payment
  static getPaymentMethod = '/api/v2/payment/method'
  static getPaymentDetail = '/api/v2/payment/detail'
  static getPaymentGenerate = '/api/v2/payment/generate'
  static getPaymentStatus = '/api/v2/payment/status'
  static testupdatepayment = '/api/v2/payment/testupdatepayment'

  static queryStringFromJson = (json) => {
    const queryParts = []
    for (const key in json) {
      const value = json[key]
      if (value == null) continue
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
    return queryParts.length ? '?' + queryParts.join('&') : ''
  }
}

export default NetworkAPI
