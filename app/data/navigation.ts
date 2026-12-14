
import type { NavItem } from '~/types/portfolio'

export const navigationItems: NavItem[] = [
  { id: 'inicio', href: '#inicio', labelKey: 'nav.home' },
  { id: 'sobre', href: '#sobre', labelKey: 'nav.about' },
  { id: 'experiencia', href: '#experiencia', labelKey: 'nav.experience' },
  { id: 'tecnologias', href: '#tecnologias', labelKey: 'nav.skills' },
  { id: 'projetos', href: '#projetos', labelKey: 'nav.projects' },
  { id: 'github', href: '#github', labelKey: 'nav.github' },
  { id: 'formacao', href: '#formacao', labelKey: 'nav.education' },
  { id: 'certificacoes', href: '#certificacoes', labelKey: 'nav.certifications' },
  { id: 'contato', href: '#contato', labelKey: 'nav.contact' }
]
