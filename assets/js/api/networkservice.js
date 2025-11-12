import { apiKey } from '../util/constant.js'
import { handleApiError } from '../util/errorHandler.js'
import { goToLogin } from '../util/navigation.js'
import NetworkAPI from './networkapi.js'

class NetworkService {
  constructor() {
    this.apiKey = apiKey
  }

  async postMethod({ api, header = {}, body = {} }) {
    console.log(api)
    console.log(header)
    console.log(body)

    try {
      const response = await fetch(NetworkAPI.baseUrl() + api, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ApiKey: `${this.apiKey}`,
          ...header,
        },
        body: JSON.stringify(body),
      })

      console.log(response.url)

      console.log(`HTTP Status: ${response.status}`)
      if (!response.ok) {
        if (response.status === 401) {
          handleApiError(error, { message: 'Get profile failed' })
        }
        return handleApiError(error, { message: 'Get profile failed' })
      }

      const text = await response.text()
      if (!text) {
        console.warn('Response body is empty')
        return null
      }

      return JSON.parse(text)
    } catch (error) {
      handleApiError(error, { message: 'Get profile failed' })
    }
  }

  async getMethod({ api, header = {} }) {
    console.log(api)
    console.log(header)

    try {
      const response = await fetch(NetworkAPI.baseUrl() + api, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ApiKey: `${this.apiKey}`,
          ...header,
        },
      })

      console.log(`HTTP Status: ${response.status}`)

      if (!response.ok) {
        if (response.status === 401) {
          return handleApiError(error, { message: 'Get profile failed' })
        }
        return handleApiError(error, { message: 'Get profile failed' })
      }

      return await response.json()
    } catch (error) {
      handleApiError(error, { message: 'Get profile failed' })
    }
  }
}

export default NetworkService
