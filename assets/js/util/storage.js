export default class Storage {
  static loginData = {
    mobile: '',
    code: '',
    token: '',
  }
  static setLogin({ mobile, code, token }) {
    Storage.loginData = {
      mobile: mobile,
      code: code,
      token: token,
    }
  }

  static getLogin() {
    return Storage.loginData
  }
}
