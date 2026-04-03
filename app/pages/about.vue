<script setup lang="ts">
import type { User } from '~/types/user'
import type { Post } from '~/types/post'

const currentUserId = useCurrentUser()

const [{ data: user }, { data: posts }] = await Promise.all([
  useAsyncData<User>('user', () =>
    $fetch(`/api/users/${currentUserId.value}`),
  { watch: [currentUserId] }
  ),
  useAsyncData<Post[]>('user-posts', () =>
    $fetch(`/api/posts?userId=${currentUserId.value}`),
  { watch: [currentUserId] }
  )
])

useSeoMeta({ title: user.value?.name || 'Perfil' })
</script>

<template>
  <UPage v-if="user">
    <div class="flex justify-end pt-6">
      <UserSelect />
    </div>
    <UPageHero orientation="horizontal">
      <UAvatar
        :src="`https://i.pravatar.cc/150?img=${currentUserId.valueOf()}`"
        class="w-64 h-64 mx-auto"
      />
      <div class="flex flex-col gap-2">
        <h1 class="text-3xl font-bold">
          {{ user.name }}
        </h1>
        <span class="text-muted">@{{ user.username }}</span>
        <div class="flex flex-col gap-1 text-sm">
          <span><UIcon name="lucide:mail" /> {{ user.email }}</span>
          <span><UIcon name="lucide:phone" /> {{ user.phone }}</span>
          <span><UIcon name="lucide:map-pin" /> {{ user.address.city }}</span>
          <span><UIcon name="lucide:building-2" /> {{ user.company.name }}</span>
        </div>
      </div>
    </UPageHero>
    <UPageSection :ui="{ container: '!pt-4' }">
      <UTabs
        color="neutral"
        :items="[
          { label: 'Posts', slot: 'posts' },
          { label: 'Álbuns', slot: 'albums' }
        ]"
        class="pt-0"
      >
        <template #posts>
          <div class="flex flex-col gap-3 mt-4">
            <UCard
              v-for="post in posts"
              :key="post.id"
            >
              <NuxtLink :to="`/posts/${post.id}`">
                <h3 class="font-semibold capitalize">{{ post.title }}</h3>
                <p class="text-sm text-muted line-clamp-2">{{ post.body }}</p>
              </NuxtLink>
            </UCard>
          </div>
        </template>

        <template #albums>
          <div class="mt-4">
            <AlbumViewer :user-id="currentUserId.valueOf()" />
          </div>
        </template>
      </UTabs>
    </UPageSection>
  </UPage>
</template>
