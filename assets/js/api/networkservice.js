import { apiKey } from '../util/constant.js'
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

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      const text = await response.text()
      if (!text) {
        console.warn('Response body is empty')
        return null
      }

      return JSON.parse(text)
    } catch (error) {
      console.error('POST request failed:', error)
      throw error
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

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('GET request failed:', error)
      throw error
    }
  }
}

export default NetworkService
