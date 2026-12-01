import type { ProfileData } from '~/types/portfolio'

export const profileData: ProfileData = {
  name: 'Fernanda Larocca',
  role: {
    'pt-BR': 'Desenvolvedora de Software | Analista de Sistemas',
    'en-US': 'Software Developer | Systems Analyst'
  },
  headline: {
    'pt-BR':
      'Desenvolvo soluções tecnológicas que conectam código, inovação e necessidades reais, com foco na construção de sistemas eficientes, funcionais e preparados para evoluir.',
    'en-US':
      'I build technological solutions that connect code, innovation, and real-world needs, focused on creating efficient, functional systems ready to evolve.'
  },
  location: {
    'pt-BR': 'Paraná, Brasil',
    'en-US': 'Paraná, Brazil'
  },
  currentPosition: {
    'pt-BR': 'Residente Técnica — SEIA/PR',
    'en-US': 'Technical Resident — SEIA/PR'
  },
  codeSnippet: {
    filename: 'fernanda.profile.ts',
    roleValue: 'Full Stack Developer & Systems Analyst',
    focusAreas: [
      'Software Engineering',
      'Back-end & APIs',
      'AI & Innovation',
      'Digital Transformation'
    ],
    status: 'SEIA — Inovação & IA (PR)'
  },
  about: {
    paragraphs: {
      'pt-BR': [
        'Sou formada em Análise e Desenvolvimento de Sistemas e pós-graduanda em Gestão Pública. Atualmente, atuo como Residente Técnica na Secretaria de Inovação e Inteligência Artificial do Estado do Paraná.',
        'Possuo experiência em suporte técnico, desenvolvimento Back-end, desenvolvimento Full Stack, integração de sistemas, desenvolvimento de aplicações web e gerenciamento de ambientes web.',
        'Minha trajetória profissional combina conhecimentos técnicos em desenvolvimento de software com interesse pela inovação, inteligência artificial e transformação digital.'
      ],
      'en-US': [
        'I hold a degree in Systems Analysis and Development and am currently pursuing a postgraduate specialization in Public Management. Today, I work as a Technical Resident at the Secretariat of Innovation and Artificial Intelligence of the State of Paraná.',
        'I have experience in technical support, Back-end development, Full Stack development, systems integration, web application development, and web environment management.',
        'My professional journey combines solid technical software development expertise with a strong interest in innovation, artificial intelligence, and digital transformation.'
      ]
    },
    pillars: [
      {
        id: 'engineering',
        icon: 'Code2',
        title: {
          'pt-BR': 'Engenharia & Sistemas Web',
          'en-US': 'Web Systems & Engineering'
        },
        description: {
          'pt-BR':
            'Atuação em desenvolvimento Back-end e Full Stack, APIs REST, integração de sistemas e sustentação de ambientes web.',
          'en-US':
            'Experience across Back-end and Full Stack development, REST APIs, systems integration, and web environment management.'
        }
      },
      {
        id: 'innovation',
        icon: 'Sparkles',
        title: {
          'pt-BR': 'Inovação & Transformação Digital',
          'en-US': 'Innovation & Digital Transformation'
        },
        description: {
          'pt-BR':
            'Participação em iniciativas públicas voltadas a ecossistemas de inovação, inteligência artificial e modernização de serviços.',
          'en-US':
            'Involvement in public-sector initiatives dedicated to innovation ecosystems, artificial intelligence, and service modernization.'
        }
      },
      {
        id: 'analysis',
        icon: 'Layers',
        title: {
          'pt-BR': 'Análise & Foco no Usuário',
          'en-US': 'Analysis & User Focus'
        },
        description: {
          'pt-BR':
            'Visão analítica orientada à compreensão das necessidades reais dos usuários e à evolução contínua das soluções.',
          'en-US':
            'Analytical mindset focused on understanding real user needs and supporting the continuous evolution of digital solutions.'
        }
      }
    ],
    softSkills: {
      'pt-BR': [
        'Resolução de problemas',
        'Aprendizagem contínua',
        'Organização',
        'Colaboração',
        'Compreensão das necessidades dos usuários'
      ],
      'en-US': [
        'Problem solving',
        'Continuous learning',
        'Organization',
        'Collaboration',
        'Understanding user needs'
      ]
    }
  }
}
