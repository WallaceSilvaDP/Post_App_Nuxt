# Post App — Nuxt

Aplicação Nuxt que consome a API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com), com foco em SSR, performance e organização de código.

## Funcionalidades

- Listagem de posts com infinite scroll
- Detalhamento de post com comentários
- Criação de post e comentário via API

## Técnico

- **SSR** com `useAsyncData` — dados renderizados no servidor
- **Server routes** em `server/api/` — a URL da API externa nunca é exposta ao cliente
- **Cache server-side** com `cachedEventHandler` do Nitro (5–10 min)
- **Composable `useAuthors`** — cache de autores compartilhado entre páginas
- **Loading states** em todas as buscas assíncronas
- **SEO** com `useSeoMeta`
- **TypeScript** end-to-end

## Stack

- [Nuxt 4](https://nuxt.com)
- [Nuxt UI 4](https://ui.nuxt.com)
- [Tailwind CSS 4](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)

## Instalação

```bash
pnpm install
pnpm dev
```

## Estrutura

```
server/api/         # Server routes com cache (Nitro)
  posts/
  users/
  albums/
app/
  pages/
    posts/          # Listagem e detalhamento (escopo principal)
    about.vue       # Extra: perfil de usuário
    album.vue       # Extra: galeria de álbuns
  composables/
    useAuthors.ts   # Cache de autores
  types/            # Interfaces TypeScript
```

## Extra

Como complementação e prática além do escopo, foram implementadas:

- **Perfil de usuário** (`/about`) — exibe dados, posts e álbuns de qualquer usuário da API, com seletor de perfil
- **Álbuns** (`/album`) — navegação de álbuns com galeria de fotos paginada
