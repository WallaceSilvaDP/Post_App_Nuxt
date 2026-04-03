<script setup lang="ts">
import type { Post, Comment } from '~/types/post'

const toast = useToast()
const route = useRoute()

const { authors, loadAuthor } = useAuthors()

const newComment = reactive({ name: '', email: '', body: '' })
const submitting = ref(false)

const { data: post, pending, error } = await useAsyncData<Post>('post', () =>
  $fetch(`/api/posts/${route.params.id}`)
)

const { data: comments, pending: commentsPending } = await useAsyncData(
  `post-${route.params.id}-comments`,
  () => $fetch<Comment[]>(`/api/posts/${route.params.id}/comments`),
  { lazy: true }
)

if (error.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Post não encontrado',
    fatal: true
  })
}

async function submitComment() {
  submitting.value = true
  try {
    const created = await $fetch<Comment>(
      `/api/posts/${route.params.id}/comments`,
      {
        method: 'POST',
        body: newComment
      }
    )
    // JSONPlaceholder não persiste, mas simula o retorno
    comments.value = [...(comments.value ?? []), created]
    newComment.name = ''
    newComment.email = ''
    newComment.body = ''
    toast.add({
      title: 'Comentário criado',
      description: 'Seu comentário foi adicionado com sucesso.',
      color: 'success'
    })
  } catch (error) {
    toast.add({
      title: 'Erro ao criar comentário',
      description: 'Ocorreu um erro ao adicionar seu comentário: ' + error,
      color: 'error'
    })
  } finally {
    submitting.value = false
  }
}

watchEffect(() => {
  if (post.value) {
    loadAuthor(post.value.userId)
  }
})

useSeoMeta({
  title: post.value?.title || 'Post',
  description: post.value?.body
})
</script>

<template>
  <UPage>
    <UPageHero class="py-8">
      <div
        v-if="pending"
        class="text-center"
      >
        Carregando postagem...
      </div>

      <div
        v-else-if="post"
        class="max-w-3xl mx-auto flex flex-col gap-6"
      >
        <ULink
          to="/"
          class="text-sm flex items-center gap-1"
        >
          <UIcon name="lucide:chevron-left" />
          Voltar
        </ULink>

        <h1 class="text-3xl font-bold">
          {{ post.title }}
        </h1>

        <div class="flex items-center gap-3">
          <UAvatar
            :src="`https://i.pravatar.cc/150?img=${post.userId}`"
          />
          <span>
            {{ authors[post.userId]?.name || 'Carregando autor...' }}
          </span>
        </div>

        <p class="whitespace-pre-line text-lg">
          {{ post.body }}
        </p>
      </div>
      <div class="flex flex-col gap-4">
        <h2 class="text-xl font-semibold">
          Comentários
        </h2>

        <div
          v-if="commentsPending"
          class="text-sm text-muted"
        >
          Carregando comentários...
        </div>
        <div class="flex flex-col gap-4 max-h-[370px] overflow-y-auto pr-2 scrollbar-hide">
          <div
            v-for="comment in comments"
            :key="comment.id"
            class="border rounded-lg p-4 flex flex-col gap-1"
          >
            <div class="flex items-center gap-2">
              <UIcon
                name="lucide:user"
                class="text-muted"
              />
              <UBadge
                variant="subtle"
                color="neutral"
                size="lg"
              >
                {{ comment.name }}
              </UBadge>
            </div>
            <span class="text-xs text-muted">{{ comment.email }}</span>
            <p class="text-sm whitespace-pre-line">
              {{ comment.body }}
            </p>
          </div>
        </div>
        <div class="flex flex-col gap-3 rounded-lg p-4">
          <h3 class="font-semibold">
            Adicionar comentário
          </h3>

          <UInput
            v-model="newComment.name"
            placeholder="Seu nome"
          />
          <UInput
            v-model="newComment.email"
            placeholder="Seu e-mail"
            type="email"
          />
          <UTextarea
            v-model="newComment.body"
            placeholder="Escreva seu comentário..."
            :rows="4"
          />

          <UButton
            :loading="submitting"
            :disabled="!newComment.name || !newComment.email || !newComment.body"
            color="neutral"
            class="w-full justify-center"
            @click="submitComment"
          >
            Enviar
          </UButton>
        </div>
      </div>
    </UPageHero>
  </UPage>
</template>
