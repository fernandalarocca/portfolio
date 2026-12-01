import type { SiteConfig } from '~/types/portfolio'

/**
 * Configuração centralizada do portfólio.
 * Edite links externos, caminhos de currículo (PDF em /public/docs) e foto profissional aqui,
 * sem precisar alterar componentes visuais.
 */
export const siteConfig: SiteConfig = {
  siteName: 'Fernanda Larocca — Portfólio',
  defaultSiteUrl: 'https://fernandalarocca.vercel.app',
  authorName: 'Fernanda Larocca',
  localeDefault: 'pt-BR',

  links: {
    linkedin: 'https://www.linkedin.com/in/fernanda-larocca',
    // Preencha com a URL completa quando desejar exibir o link no site (ex.: 'https://github.com/usuario')
    github: null,
    // Preencha com o e-mail profissional público quando desejar exibi-lo diretamente (ex.: 'contato@dominio.com')
    email: null
  },

  resume: {
    'pt-BR': {
      label: 'Currículo (PT-BR)',
      // Coloque o PDF em public/docs/curriculo-fernanda-larocca-pt.pdf e defina available: true
      path: null,
      fileName: 'Fernanda-Larocca-Curriculo-PT.pdf',
      available: false
    },
    'en-US': {
      label: 'Resume (EN-US)',
      // Coloque o PDF em public/docs/resume-fernanda-larocca-en.pdf e defina available: true
      path: null,
      fileName: 'Fernanda-Larocca-Resume-EN.pdf',
      available: false
    }
  },

  avatar: {
    // Coloque uma imagem otimizada em public/images/fernanda-larocca.webp e informe '/images/fernanda-larocca.webp'
    src: null,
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
