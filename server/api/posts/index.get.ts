const BASE_URL = 'https://jsonplaceholder.typicode.com'

export default cachedEventHandler(async (event) => {
  const { userId } = getQuery(event)

  const url = userId
    ? `${BASE_URL}/posts?userId=${userId}`
    : `${BASE_URL}/posts`

  return $fetch(url)
}, {
  maxAge: 60 * 5,
  getKey: (event) => {
    const { userId } = getQuery(event)
    return userId ? `posts-user-${userId}` : 'posts-all'
  }
})
