<script setup lang="ts">
import type { Post } from '~/types/post'

const limit = 5
const newTitle = ref('')
const newBody = ref('')
const visiblePosts = ref(limit)
const loadMoreTrigger = ref<HTMLElement | null>(null)
const creatingPost = ref(false)
const toast = useToast()
const { authors, loadAuthorsForPosts } = useAuthors()

const { data: posts } = await useAsyncData<Post[]>('posts', () =>
  $fetch<Post[]>('/api/posts')
)

if (!posts.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Posts not found',
    fatal: true
  })
}

const displayedPosts = computed(() =>
  posts.value?.slice(0, visiblePosts.value)
)

async function loadAuthorsForVisiblePosts() {
  if (!displayedPosts.value) return
  await loadAuthorsForPosts(displayedPosts.value)
}

const loadMore = async () => {
  if (!posts.value)
    return
  if (visiblePosts.value >= posts.value.length)
    return
  visiblePosts.value += limit
  await loadAuthorsForVisiblePosts()
}

onMounted(async () => {
  await loadAuthorsForVisiblePosts()
  const observer = new IntersectionObserver((entries) => {
    const entry = entries[0]
    if (!entry)
      return

    if (entry.isIntersecting) {
      loadMore()
    }
  })

  if (loadMoreTrigger.value) {
    observer.observe(loadMoreTrigger.value)
  }
})

useSeoMeta({
  title: 'Posts',
  description: 'Lista de posts'
})

async function createPost() {
  if (!newTitle.value || !newBody.value) return
  creatingPost.value = true

  try {
    const newPost = await $fetch<Post>(
      '/api/posts',
      {
        method: 'POST',
        body: {
          title: newTitle.value,
          body: newBody.value,
          userId: 1
        }
      }
    )

    // adiciona no topo da lista
    posts.value?.unshift({
      ...newPost
    })

    // importante
    visiblePosts.value++
    loadAuthorsForVisiblePosts()

    newTitle.value = ''
    newBody.value = ''

    toast.add({
      title: 'Postagem criada',
      description: 'Seu post foi adicionado com sucesso.',
      color: 'success'
    })
  } catch (error) {
    console.error('Erro ao criar post', error)
  } finally {
    creatingPost.value = false
  }
}
</script>

<template>
  <UPage>
    <UPageHero>
      <div class="w-full max-w-2xl mx-auto flex flex-col gap-4">
        <h1 class="text-2xl font-bold">
          Criar Postagem
        </h1>

        <UInput
          v-model="newTitle"
          placeholder="Titulo"
          size="lg"
          class="w-full"
        />

        <UTextarea
          v-model="newBody"
          placeholder="Postagem"
          :rows="4"
          class="w-full"
        />

        <UButton
          block
          size="lg"
          color="neutral"
          :loading="creatingPost"
          @click="createPost"
        >
          Adicionar Postagem
        </UButton>
      </div>
    </UPageHero>
    <UPageSection
      :ui="{ container: '!pt-4' }"
      class="mx-auto max-w-3xl space-y-8"
    >
      <Motion
        v-for="post in displayedPosts"
        :key="post.id"
      >
        <UBlogPost
          variant="naked"
          orientation="vertical"
          :to="{
            name: 'posts-id', // nome da rota
            params: { id: post.id }
          }"
          :title="post.title"
          :description="post.body"
          :authors="[
            {
              name: authors[post.userId]?.name || 'Carregando...',
              avatar: {
                src: `https://i.pravatar.cc/150?img=${post.userId}`
              }
            }
          ]"
          class="whitespace-pre-line"
        />
      </Motion>

      <!-- Trigger do infinite scroll -->
      <div
        ref="loadMoreTrigger"
        class="h-10"
      />
    </UPageSection>
  </UPage>
</template>
