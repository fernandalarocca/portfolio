import type { ExperienceItem } from '~/types/portfolio'

/**
 * Experiências profissionais em ordem cronológica decrescente.
 * Campos opcionais (como empresa e período) permanecem null quando não informados,
 * evitando a exibição de dados fictícios e permitindo edição futura direta.
 */
export const experiencesData: ExperienceItem[] = [
  {
    id: 'residente-tecnico-seia',
    role: {
      'pt-BR': 'Residente Técnico',
      'en-US': 'Technical Resident'
    },
    company: {
      'pt-BR': 'Secretaria de Inovação e Inteligência Artificial do Estado do Paraná (SEIA)',
      'en-US': 'Secretariat of Innovation and Artificial Intelligence of the State of Paraná (SEIA)'
    },
    organizationShort: 'SEIA — PR',
    period: {
      'pt-BR': 'Atual',
      'en-US': 'Current'
    },
    isCurrent: true,
    location: {
      'pt-BR': 'Curitiba, Paraná, Brasil',
      'en-US': 'Curitiba, Paraná, Brazil'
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
    technologies: ['PHP', 'TypeScript', 'HTML5', 'CSS3', 'React.js', 'Next.js', 'Tailwind CSS', 'Blade', 'Leaflet', 'amCharts', 'Laravel', 'Node.js', 'Nodemailer', 'MySQL', 'PostgreSQL', 'Odoo', 'Git', 'GitHub', 'Docker', 'Linux', 'Ubuntu', 'Caddy', 'Hostinger VPS', 'Google Cloud', 'Antigravity IDE', 'Claude Code', 'Codex'],
    projectSlugs: ['vale-das-araucarias', 'ciclo-descomplica-parana']
  },
  {
    id: 'desenvolvedor-full-stack',
    role: {
      'pt-BR': 'Desenvolvedor Full Stack',
      'en-US': 'Full Stack Developer'
    },
    company: {
      'pt-BR': 'FiqOn',
      'en-US': 'FiqOn'
    },
    organizationShort: null,
    period: {
      'pt-BR': 'Mar 2024 - Mai 2024',
      'en-US': 'Mar 2024 - May 2024'
    },
    isCurrent: false,
    location: {
      'pt-BR': 'Guarapuava, Paraná, Brasil',
      'en-US': 'Guarapuava, Paraná, Brazil'
    },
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
    technologies: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Node.js', 'APIs REST', 'Webservices', 'Git', 'GitHub']
  },
  {
    id: 'desenvolvedor-back-end',
    role: {
      'pt-BR': 'Desenvolvedor Back-end',
      'en-US': 'Back-end Developer'
    },
    company: {
      'pt-BR': 'Let\'s',
      'en-US': 'Let\'s'
    },
    organizationShort: null,
    period: {
      'pt-BR': 'Jul 2023 - Mar 2024',
      'en-US': 'Jul 2023 - Mar 2024'
    },
    isCurrent: false,
    location: {
      'pt-BR': 'Guarapuava, Paraná, Brasil',
      'en-US': 'Guarapuava, Paraná, Brazil'
    },
    summary: {
      'pt-BR':
        'Construção e evolução de funcionalidades back-end em PHP e Laravel, com foco em manutenibilidade e versionamento, além da aquisição de conhecimentos básicos em desenvolvimento front-end com Vue.js e Nuxt, e em conteinerização de aplicações com Docker.',
      'en-US':
        'Development and enhancement of back-end features using PHP and Laravel, with a focus on maintainability and version control, alongside the acquisition of foundational knowledge in front-end development with Vue.js and Nuxt, and application containerization with Docker.'
    },
    responsibilities: {
      'pt-BR': [
        'Desenvolvimento utilizando PHP e Laravel;',
        'Desenvolvimento front-end com Vue.js, Nuxt e Bootstrap;',
        'Utilização do template engine Blade;',
        'Versionamento de código com Git e GitHub;',
        'Desenvolvimento e manutenção de funcionalidades;',
        'Conteinerização de aplicações com Docker.'
      ],
      'en-US': [
        'Development using PHP and Laravel;',
        'Front-end development using Vue.js, Nuxt and Bootstrap;',
        'Use of the Blade template engine;',
        'Code versioning with Git and GitHub;',
        'Development and maintenance of features;',
        'Application containerization with Docker.'
      ]
    },
    technologies: ['PHP', 'Vue.js', 'Nuxt', 'Bootstrap', 'Tailwind CSS', 'Blade', 'Laravel', 'MySQL', 'Git', 'GitHub', 'Docker']
  },
  {
    id: 'suporte-tecnico',
    role: {
      'pt-BR': 'Suporte Técnico',
      'en-US': 'Technical Support'
    },
    company: {
      'pt-BR': 'K13 Agência Web',
      'en-US': 'K13 Web Agency'
    },
    organizationShort: null,
    period: {
      'pt-BR': 'Set 2022 - Jul 2023',
      'en-US': 'Sep 2022 - Jul 2023'
    },
    isCurrent: false,
    location: {
      'pt-BR': 'Guarapuava, Paraná, Brasil',
      'en-US': 'Guarapuava, Paraná, Brazil'
    },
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
    technologies: ['HTML5', 'CSS3', 'WordPress', 'Divi', 'cPanel']
  }
]
