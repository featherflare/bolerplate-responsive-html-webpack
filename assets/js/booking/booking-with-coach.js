async function getCoachList() {
  const accessToken = Cookie.getCookie({ key: 'accessToken' })
  const service = new NetworkService()

  try {
    const response = await service.getMethod({
      api: NetworkAPI.getCoachList,
      header: { Authorization: `bearer ${accessToken}` },
    })
    console.log('Response:', response)

    coachCon = response
    setTimeout(() => {
      initHome()
    }, 0)
  } catch (error) {
    console.error('Login failed:', error)
    push({ route: '/login' })
  }
}

function initBookingWithCoach() {}

export default initBookingWithCoach
