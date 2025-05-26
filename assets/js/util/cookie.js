export default class Cookie {
  static setCookie({ key, value, days = 3650, secure = true }) {
    const maxAge = days * 24 * 60 * 60
    let cookie = `${encodeURIComponent(key)}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}`
    if (secure) cookie += '; Secure; SameSite=Strict'
    document.cookie = cookie
  }

  static getCookie({ key }) {
    const match = document.cookie.match(
      new RegExp('(?:^|; )' + encodeURIComponent(key) + '=([^;]*)')
    )
    return match ? decodeURIComponent(match[1]) : null
  }

  static deleteCookie({ key }) {
    document.cookie = `${encodeURIComponent(key)}=; path=/; max-age=0`
  }
}
