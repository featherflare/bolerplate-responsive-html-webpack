import NetworkAPI from '../api/networkapi.js'
import NetworkService from '../api/networkservice.js'
import Cookie from '../util/cookie.js'
import { handleApiError } from '../util/errorHandler.js'

export async function cancelBookingItem({ transRef, bookingCode, paymentRef }) {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  if (!accessToken) {
    handleApiError(error, { message: 'Send topup failed' })
    return { ok: false, error: new Error('Not authenticated') }
  }
  const service = new NetworkService()

  try {
    let apiUrl = ''
    let param
    if (paymentRef) {
      param = NetworkAPI.queryStringFromJson({ paymentRef })
      apiUrl = NetworkAPI.sendCancelPayment + param
    } else {
      param = NetworkAPI.queryStringFromJson({ transRef, bookingCode })
      apiUrl = NetworkAPI.sendCancelBooking + param
    }
    const response = await service.postMethod({
      api: apiUrl,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Cancel Response:', response)
    return { ok: true, response }
  } catch (error) {
    console.error('Cancel failed:', error)
    return { ok: false, error }
  }
}
