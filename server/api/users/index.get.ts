const BASE_URL = 'https://jsonplaceholder.typicode.com'

export default cachedEventHandler(async () => {
  return $fetch(`${BASE_URL}/users`)
}, {
  maxAge: 60 * 10
})
