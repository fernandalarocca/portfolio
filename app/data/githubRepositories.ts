import type { LocalizedText } from '~/types/portfolio'

export const githubFallbackRepositories: readonly string[] = [
  'biblioteca-tcc',
  'portfolio',
  'api-hotel',
  'apiFilme',
  'financas',
  'sistema-combate-rpg'
]

export const githubRepositoryDescriptions: Record<
  string,
  LocalizedText | undefined
> = {
  'biblioteca-tcc': {
    'pt-BR':
      'Sistema web de gerenciamento de bibliotecas desenvolvido com PHP, Laravel e MySQL, com controle de acervo, empréstimos, devoluções e logs de auditoria.',
    'en-US':
      'Web-based library management system developed with PHP, Laravel and MySQL, featuring collection management, loans, returns and audit logs.'
  },

  portfolio: {
    'pt-BR':
      'Portfólio profissional bilíngue desenvolvido com Nuxt 4, Vue 3, TypeScript e Tailwind CSS, apresentando projetos, competências e trajetória profissional.',
    'en-US':
      'Professional bilingual portfolio built with Nuxt 4, Vue 3, TypeScript and Tailwind CSS, showcasing projects, technical skills and professional experience.'
  },

  'api-hotel': {
    'pt-BR':
      'API REST de gerenciamento hoteleiro desenvolvida com PHP e Laravel, com autenticação Sanctum, controle de acesso e operações de gestão de quartos, hóspedes e locações.',
    'en-US':
      'Hotel management REST API built with PHP and Laravel, featuring Sanctum authentication, access control and room, guest and rental management.'
  },

  apifilme: {
    'pt-BR':
      'Aplicativo híbrido desenvolvido com Angular, Ionic, TypeScript e Capacitor, utilizando a API OMDb para pesquisar filmes, séries e jogos.',
    'en-US':
      'Hybrid mobile application built with Angular, Ionic, TypeScript and Capacitor, integrating the OMDb API to search for movies, TV series and games.'
  },

  financas: {
    'pt-BR':
      'Aplicação web de gestão financeira desenvolvida com Angular, TypeScript e PrimeNG, com gerenciamento de contas a pagar, contas a receber e produtos.',
    'en-US':
      'Financial management web application developed with Angular, TypeScript and PrimeNG, featuring accounts payable, accounts receivable and product management.'
  },

  'sistema-combate-rpg': {
    'pt-BR':
      'Ferramenta de gerenciamento de RPG de mesa desenvolvida com JavaScript, HTML e CSS, com controle de personagens, iniciativa, pontos de vida e conversão monetária.',
    'en-US':
      'Tabletop RPG management tool built with JavaScript, HTML and CSS, featuring character management, initiative tracking, hit points and currency conversion.'
  }
}
