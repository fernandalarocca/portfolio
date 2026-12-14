import type { SiteConfig } from '~/types/portfolio'

export const siteConfig: SiteConfig = {
  siteName: 'Fernanda Larocca — Portfólio',
  defaultSiteUrl: 'https://fernandalarocca.vercel.app',
  authorName: 'Fernanda Larocca',
  localeDefault: 'pt-BR',

  links: {
    linkedin: 'https://www.linkedin.com/in/fernanda-larocca',
    github: 'https://github.com/fernandalarocca',
    email: 'fernandacolacovaz@hotmail.com'
  },

  resume: {
    'pt-BR': {
      label: 'Currículo (PT-BR)',
      path: null,
      fileName: 'Fernanda-Larocca-Curriculo-PT.pdf',
      available: true
    },
    'en-US': {
      label: 'Resume (EN-US)',
      path: null,
      fileName: 'Fernanda-Larocca-Resume-EN.pdf',
      available: true
    }
  },

  avatar: {
    src: '/images/fernanda-larocca.png',
    alt: {
      'pt-BR': 'Retrato profissional de Fernanda Larocca',
      'en-US': 'Professional portrait of Fernanda Larocca'
    }
  },

  seo: {
    titleTemplate: '%s | Fernanda Larocca',
    defaultTitle: {
      'pt-BR': 'Fernanda Larocca | Desenvolvedora de Software & Analista de Sistemas',
      'en-US': 'Fernanda Larocca | Software Developer & Systems Analyst'
    },
    defaultDescription: {
      'pt-BR':
        'Portfólio de Fernanda Larocca: Desenvolvimento de Software, Full Stack, Back-end (PHP, Laravel), Análise de Sistemas, Inovação Tecnológica, Inteligência Artificial e Transformação Digital.',
      'en-US':
        'Portfolio of Fernanda Larocca: Software Development, Full Stack, Back-end (PHP, Laravel), Systems Analysis, Technological Innovation, Artificial Intelligence, and Digital Transformation.'
    },
    keywords: {
      'pt-BR': [
        'Fernanda Larocca',
        'Desenvolvedora de Software',
        'Analista de Sistemas',
        'Desenvolvimento Full Stack',
        'Desenvolvimento Back-end',
        'PHP',
        'Laravel',
        'Vue.js',
        'Nuxt',
        'Inovação Tecnológica',
        'Inteligência Artificial',
        'Transformação Digital',
        'SEIA Paraná'
      ],
      'en-US': [
        'Fernanda Larocca',
        'Software Developer',
        'Systems Analyst',
        'Full Stack Development',
        'Back-end Development',
        'PHP',
        'Laravel',
        'Vue.js',
        'Nuxt',
        'Technological Innovation',
        'Artificial Intelligence',
        'Digital Transformation'
      ]
    },
    ogImage: '/images/og-cover.svg'
  }
}
