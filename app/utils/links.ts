import type { NavigationMenuItem } from '@nuxt/ui'

export const navLinks: NavigationMenuItem[] = [{
  label: 'Início',
  // icon: 'i-lucide-home',
  to: '/'
}, {
  label: 'Postagens',
  // icon: 'i-lucide-file-text',
  to: '/posts'
}, {
  label: 'Álbum',
  // icon: 'i-lucide-mic',
  to: '/album'
}, {
  label: 'Perfil',
  // icon: 'i-lucide-user',
  to: '/about'
}]
