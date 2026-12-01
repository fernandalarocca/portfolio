import type { EducationItem } from '~/types/portfolio'

export const educationData: EducationItem[] = [
  {
    id: 'pos-gestao-publica-uepg',
    degree: {
      'pt-BR': 'Pós-graduação em Gestão Pública',
      'en-US': 'Postgraduate Specialization in Public Management'
    },
    institution: 'Universidade Estadual de Ponta Grossa — UEPG',
    status: 'in-progress',
    period: null,
    description: {
      'pt-BR':
        'Especialização voltada ao fortalecimento de competências em gestão pública, políticas públicas e modernização administrativa, alinhada à atuação em inovação no setor público.',
      'en-US':
        'Specialization focused on strengthening competencies in public management, public policy, and administrative modernization, aligned with public-sector innovation work.'
    },
    activities: null,
    coursework: null
  },
  {
    id: 'ads-guairaca',
    degree: {
      'pt-BR': 'Análise e Desenvolvimento de Sistemas',
      'en-US': 'Systems Analysis and Development'
    },
    institution: 'Centro Universitário Guairacá',
    status: 'completed',
    period: null,
    description: {
      'pt-BR':
        'Formação superior focada em engenharia de software, modelagem de sistemas, bancos de dados, programação web e resolução estruturada de problemas computacionais.',
      'en-US':
        'Undergraduate degree focused on software engineering, systems modeling, databases, web programming, and structured computational problem solving.'
    },
    activities: null,
    coursework: null
  }
]
