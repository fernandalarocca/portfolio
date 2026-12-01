import type { ExperienceItem } from '~/types/portfolio'

/**
 * Experiências profissionais em ordem cronológica decrescente.
 * Campos opcionais (como empresa e período) permanecem null quando não informados,
 * evitando a exibição de dados fictícios e permitindo edição futura direta.
 */
export const experiencesData: ExperienceItem[] = [
  {
    id: 'residente-tecnica-seia',
    role: {
      'pt-BR': 'Residente Técnica',
      'en-US': 'Technical Resident'
    },
    company: {
      'pt-BR': 'Secretaria de Inovação e Inteligência Artificial do Estado do Paraná (SEIA)',
      'en-US': 'Secretariat of Innovation and Artificial Intelligence of the State of Paraná (SEIA)'
    },
    organizationShort: 'SEIA — Paraná',
    period: {
      'pt-BR': 'Atual',
      'en-US': 'Current'
    },
    isCurrent: true,
    location: {
      'pt-BR': 'Paraná, Brasil',
      'en-US': 'Paraná, Brazil'
    },
    summary: {
      'pt-BR':
        'Atuação técnica em iniciativas estratégicas de inovação tecnológica, inteligência artificial e transformação digital no setor público paranaense.',
      'en-US':
        'Technical work on strategic initiatives for technological innovation, artificial intelligence, and digital transformation in the Paraná public sector.'
    },
    responsibilities: {
      'pt-BR': [
        'Atuação em iniciativas relacionadas à inovação e transformação digital;',
        'Desenvolvimento de soluções tecnológicas;',
        'Participação em projetos voltados à gestão pública e aos ecossistemas de inovação.'
      ],
      'en-US': [
        'Work on initiatives related to innovation and digital transformation;',
        'Development of technological solutions;',
        'Participation in projects focused on public management and innovation ecosystems.'
      ]
    },
    technologies: ['PHP', 'Laravel', 'Blade', 'JavaScript', 'HTML5', 'CSS3', 'MySQL', 'Git'],
    projectSlugs: ['vale-das-araucarias', 'ciclo-descomplica-parana']
  },
  {
    id: 'desenvolvedora-full-stack',
    role: {
      'pt-BR': 'Desenvolvedora Full Stack',
      'en-US': 'Full Stack Developer'
    },
    company: null,
    organizationShort: null,
    period: null,
    isCurrent: false,
    location: null,
    summary: {
      'pt-BR':
        'Desenvolvimento ponta a ponta de aplicações web e integração entre sistemas por meio de serviços e APIs.',
      'en-US':
        'End-to-end development of web applications and systems integration through services and APIs.'
    },
    responsibilities: {
      'pt-BR': [
        'Desenvolvimento de aplicações web;',
        'Integração de sistemas;',
        'Consumo e implementação de APIs REST;',
        'Utilização de JavaScript e webservices.'
      ],
      'en-US': [
        'Development of web applications;',
        'Systems integration;',
        'Consumption and implementation of REST APIs;',
        'Use of JavaScript and webservices.'
      ]
    },
    technologies: ['JavaScript', 'APIs REST', 'Webservices', 'HTML5', 'CSS3', 'Git']
  },
  {
    id: 'desenvolvedora-back-end',
    role: {
      'pt-BR': 'Desenvolvedora Back-end',
      'en-US': 'Back-end Developer'
    },
    company: null,
    organizationShort: null,
    period: null,
    isCurrent: false,
    location: null,
    summary: {
      'pt-BR':
        'Construção e evolução de funcionalidades back-end em PHP e Laravel com foco em manutenibilidade e versionamento.',
      'en-US':
        'Development and maintenance of back-end features using PHP and Laravel with focus on maintainability and version control.'
    },
    responsibilities: {
      'pt-BR': [
        'Desenvolvimento utilizando PHP e Laravel;',
        'Utilização do template engine Blade;',
        'Versionamento de código com Git e GitHub;',
        'Desenvolvimento e manutenção de funcionalidades.'
      ],
      'en-US': [
        'Development using PHP and Laravel;',
        'Use of the Blade template engine;',
        'Code versioning with Git and GitHub;',
        'Development and maintenance of features.'
      ]
    },
    technologies: ['PHP', 'Laravel', 'Blade', 'MySQL', 'Git', 'GitHub'],
    projectSlugs: ['ciclo-descomplica-parana']
  },
  {
    id: 'suporte-tecnico',
    role: {
      'pt-BR': 'Suporte Técnico',
      'en-US': 'Technical Support'
    },
    company: null,
    organizationShort: null,
    period: null,
    isCurrent: false,
    location: null,
    summary: {
      'pt-BR':
        'Atendimento técnico, diagnóstico de incidentes, administração de hospedagem e sustentação de sites WordPress.',
      'en-US':
        'Technical support, incident diagnosis, hosting environment administration, and WordPress website maintenance.'
    },
    responsibilities: {
      'pt-BR': [
        'Atendimento e diagnóstico de problemas técnicos;',
        'Gerenciamento de ambientes web;',
        'Administração de e-mails por meio do cPanel;',
        'Manutenção de sites WordPress;',
        'Desenvolvimento de sites utilizando Divi.'
      ],
      'en-US': [
        'Customer support and diagnosis of technical issues;',
        'Management of web environments;',
        'Email administration via cPanel;',
        'Maintenance of WordPress websites;',
        'Website development using Divi.'
      ]
    },
    technologies: ['WordPress', 'Divi', 'cPanel', 'HTML5', 'CSS3']
  }
]
