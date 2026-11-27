export interface MenuItem {
  label: string
  icon: string
  href?: string
  children?: MenuItem[]
  badge?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const menuSections: MenuSection[] = [
  {
    title: 'Menu',
    items: [
      { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
      { label: 'Medicamentos', icon: 'pill', href: '/medicamentos' },
      { label: 'Receitas', icon: 'clipboard', href: '/receitas', badge: '5' },
    ],
  },
  {
    title: 'Operações',
    items: [
      { label: 'Vendas', icon: 'shopping-bag', href: '/vendas' },
      { label: 'Clientes', icon: 'users', href: '/clientes' },
      { label: 'Fornecedores', icon: 'package', href: '/fornecedores' },
    ],
  },
  {
    title: 'Comunicação',
    items: [
      { label: 'Caixa de entrada', icon: 'mail', href: '/inbox', badge: '3' },
    ],
  },
  {
    title: 'Conta',
    items: [
      { label: 'Perfil', icon: 'user', href: '/profile' },
      { label: 'Configurações', icon: 'settings', href: '/settings' },
    ],
  },
]
