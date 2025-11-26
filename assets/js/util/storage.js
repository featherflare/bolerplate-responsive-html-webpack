export default class Storage {
  static loginData = {
    mobile: '',
    code: '',
    token: '',
  }

  static profileData = {
    name: '',
    surname: '',
    nickName: '',
    gender: null,
    birthday: '',
    memberNo: null,
    email: '',
    occupations: '',
    coachId: '',
    channel: '',
    lineId: '',
    lineuuid: null,
    maxBookdate: '',
    memberId: '',
    memberTypeId: '',
    mobile: '',
    role: '',
    currentLocation: '',
    topupDays: '',
    totalbooking: null,
    totalcoach: null,
    totalcourse: null,
    totalcourt: null,
    totalreview: null,
    walletBalance: '',
    zipcode: '',
  }

  static contentData = {
    paymentTerm: '',
    privacyLink: '',
    termLink: '',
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
  static setProfile({
    birthday,
    channel,
    currentLocation,
    email,
    gender,
    coachId,
    lineId,
    lineuuid,
    maxBookdate,
    memberId,
    memberNo,
    memberTypeId,
    mobile,
    name,
    nickName,
    occupations,
    role,
    surname,
    topupDays,
    totalbooking,
    totalcoach,
    totalcourse,
    totalcourt,
    totalreview,
    walletBalance,
    zipcode,
  }) {
    Storage.profileData = {
      birthday: birthday,
      channel: channel,
      coachId: coachId,
      currentLocation: currentLocation,
      email: email,
      gender: gender,
      lineId: lineId,
      lineuuid: lineuuid,
      maxBookdate: maxBookdate,
      memberId: memberId,
      memberNo: memberNo,
      memberTypeId: memberTypeId,
      mobile: mobile,
      name: name,
      nickName: nickName,
      occupations: occupations,
      role: role,
      surname: surname,
      topupDays: topupDays,
      totalbooking: totalbooking,
      totalcoach: totalcoach,
      totalcourse: totalcourse,
      totalcourt: totalcourt,
      totalreview: totalreview,
      walletBalance: walletBalance,
      zipcode: zipcode,
    }
  }

  static getProfile() {
    return Storage.profileData
  }

  static setContent({ paymentTerm, privacyLink, termLink }) {
    Storage.contentData = {
      paymentTerm: paymentTerm,
      privacyLink: privacyLink,
      termLink: termLink,
    }
  }

  static getContent() {
    return Storage.contentData
  }
}
