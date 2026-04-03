import type { User } from '~/types/user'

export function useAuthors() {
  const authors = reactive<Record<number, User>>({})

  async function loadAuthor(userId: number) {
    if (authors[userId]) return

    const user = await $fetch<User>(`/api/users/${userId}`)
    authors[userId] = user
  }

  async function loadAuthorsForPosts(posts: { userId: number }[]) {
    for (const post of posts) {
      await loadAuthor(post.userId)
    }
  }

  return { authors, loadAuthor, loadAuthorsForPosts }
}
