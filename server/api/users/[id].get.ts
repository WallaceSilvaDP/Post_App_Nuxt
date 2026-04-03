const BASE_URL = 'https://jsonplaceholder.typicode.com'

export default cachedEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  return $fetch(`${BASE_URL}/users/${id}`)
}, {
  maxAge: 60 * 10,
  getKey: event => `user-${getRouterParam(event, 'id')}`
})
