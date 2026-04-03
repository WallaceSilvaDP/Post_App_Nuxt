<script setup lang="ts">
import type { User } from '~/types/user'

const currentUserId = useCurrentUser()

const { data: users } = await useAsyncData<User[]>('users', () =>
  $fetch('/api/users')
)

const options = computed(() =>
  (users.value ?? []).map(u => ({ label: u.name, value: u.id }))
)
</script>

<template>
  <USelect
    v-model="currentUserId"
    :items="options"
    value-key="value"
    label-key="label"
  />
</template>
