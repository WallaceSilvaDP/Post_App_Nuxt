<script setup lang="ts">
import type { Album, Photo } from '~/types/album'

const props = defineProps<{ userId?: number }>()

// Simula o usuário logado com id=1
const loggedUserId = 1

const selectedAlbum = ref<Album | null>(null)

const { data: albums } = await useAsyncData(
  `albums-${props.userId ?? 'all'}`,
  () => $fetch<Album[]>(
    props.userId
      ? `/api/albums?userId=${props.userId}`
      : `/api/albums?userId=${loggedUserId}`
  )
)

if (albums.value?.length) {
  selectedAlbum.value = albums.value[0] ?? null
}

const { data: photos, pending } = await useAsyncData(
  () => `photos-${selectedAlbum.value?.id}`,
  () => selectedAlbum.value
    ? $fetch<Photo[]>(`/api/albums/${selectedAlbum.value.id}/photos`)
    : Promise.resolve([]),
  { watch: [selectedAlbum] }
)

const page = ref(1)
const pageSize = 6

const paginatedPhotos = computed(() => {
  const start = (page.value - 1) * pageSize
  return (photos.value ?? []).slice(start, start + pageSize)
})

watch(selectedAlbum, () => {
  page.value = 1
})
</script>

<template>
  <div class="flex gap-4">
    <div class="w-64 shrink-0 flex flex-col gap-2 overflow-y-auto max-h-[600px]">
      <div
        v-for="album in albums"
        :key="album.id"
        class="cursor-pointer p-3 rounded-lg border"
        :class="selectedAlbum?.id === album.id ? 'bg-primary/10 border-primary' : ''"
        @click="selectedAlbum = album"
      >
        <span class="text-sm capitalize line-clamp-2">{{ album.title }}</span>
      </div>
    </div>

    <div class="flex-1">
      <div
        v-if="!selectedAlbum"
        class="text-muted text-sm"
      >
        Selecione um álbum
      </div>
      <div
        v-else-if="pending"
        class="text-sm"
      >
        Carregando fotos...
      </div>

      <div
        v-else
        class="grid grid-cols-2 gap-3"
      >
        <img
          v-for="photo in paginatedPhotos"
          :key="photo.id"
          :src="photo.thumbnailUrl"
          :alt="photo.title"
          class="rounded-lg w-full aspect-square object-cover"
        >
      </div>
      <div class="flex justify-center mt-4">
        <UPagination
          v-model:page="page"
          :total="photos?.length ?? 0"
          :page-size="pageSize"
          active-color="neutral"
        />
      </div>
    </div>
  </div>
</template>
