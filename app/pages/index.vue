<template>
  <UPage>
    <UPageHero
      title="Aplicativo de Postagem"
      description="Aplicação Nuxt que consome a API pública JSONPlaceholder, com foco em SSR, performance e organização de código."
    />

    <UPageSection :ui="{ container: '!pt-4' }">
      <div class="max-w-2xl mx-auto flex flex-col gap-10">
        <div class="flex flex-col gap-3">
          <h2 class="text-xl font-semibold">
            Escopo
          </h2>
          <ul class="flex flex-col gap-2 text-sm text-muted list-disc list-inside">
            <li>Listagem de posts com infinite scroll</li>
            <li>Detalhamento de post com comentários</li>
            <li>Criação de post e comentário via API</li>
          </ul>
        </div>

        <div class="flex flex-col gap-3">
          <h2 class="text-xl font-semibold">
            Técnico
          </h2>
          <ul class="flex flex-col gap-2 text-sm text-muted list-disc list-inside">
            <li>SSR com <code>useAsyncData</code> — dados renderizados no servidor</li>
            <li>Server routes em <code>server/api/</code> — API externa nunca exposta ao cliente</li>
            <li>Cache server-side com <code>cachedEventHandler</code> do Nitro</li>
            <li>Composable <code>useAuthors</code> — cache de autores compartilhado entre páginas</li>
            <li>Loading states em todas as buscas</li>
            <li>SEO com <code>useSeoMeta</code></li>
          </ul>
        </div>

        <div class="flex flex-col gap-3">
          <h2 class="text-xl font-semibold">
            Extra
          </h2>
          <p class="text-sm text-muted">
            Como complementação e prática, foram implementadas duas páginas além do escopo:
          </p>
          <ul class="flex flex-col gap-2 text-sm text-muted list-disc list-inside">
            <li>
              <NuxtLink
                to="/about"
                class="underline"
              >Perfil de usuário</NuxtLink>
              — exibe dados, posts e álbuns de qualquer usuário da API
            </li>
            <li>
              <NuxtLink
                to="/album"
                class="underline"
              >Álbuns</NuxtLink>
              — navegação de álbuns com galeria de fotos e paginação
            </li>
          </ul>
        </div>

        <UButton
          to="/posts"
          color="neutral"
          size="lg"
          class="w-full justify-center"
        >
          Ver posts
        </UButton>
      </div>
    </UPageSection>
  </UPage>
</template>
