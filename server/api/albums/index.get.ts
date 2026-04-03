const BASE_URL = 'https://jsonplaceholder.typicode.com'

export default cachedEventHandler(async (event) => {
  const { userId } = getQuery(event)

  const url = userId
    ? `${BASE_URL}/albums?userId=${userId}`
    : `${BASE_URL}/albums`

  return $fetch(url)
}, {
  maxAge: 60 * 5,
  getKey: (event) => {
    const { userId } = getQuery(event)
    return userId ? `albums-user-${userId}` : 'albums-all'
  }
})
