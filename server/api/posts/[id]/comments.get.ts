const BASE_URL = 'https://jsonplaceholder.typicode.com'

export default cachedEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  return $fetch(`${BASE_URL}/posts/${id}/comments`)
}, {
  maxAge: 60 * 5,
  getKey: event => `post-${getRouterParam(event, 'id')}-comments`
})
