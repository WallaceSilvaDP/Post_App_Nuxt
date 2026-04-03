const BASE_URL = 'https://jsonplaceholder.typicode.com'

export default cachedEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  return $fetch(`${BASE_URL}/albums/${id}/photos`)
}, {
  maxAge: 60 * 5,
  getKey: event => `album-${getRouterParam(event, 'id')}-photos`
})
