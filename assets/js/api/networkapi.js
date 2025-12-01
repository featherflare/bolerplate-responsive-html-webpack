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
        return 'https'
      default:
        return ''
    }
  }

  //Content
  static getContent = '/api/v2/content'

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
