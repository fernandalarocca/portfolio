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
    'pt-BR': 'Residente Técnica — SEIA-PR',
    'en-US': 'Technical Resident — SEIA-PR'
  },
  codeSnippet: {
    filename: 'fernanda.profile.ts',
    roleValue: 'Software Developer & Systems Analyst',
    focusAreas: [
      'Software Engineering',
      'Back-end & APIs',
      'AI & Innovation',
      'Digital Transformation'
    ],
    status: 'SEIA — Secretaria de Inovação e Inteligência Artificial do Paraná)'
  },
  about: {
    paragraphs: {
      'pt-BR': [
        'Sou formada em Análise e Desenvolvimento de Sistemas, pós-graduanda em Gestão Pública e atualmente atuo como Residente Técnica na Secretaria de Inovação e Inteligência Artificial do Estado do Paraná (SEIA). Minha trajetória profissional é marcada pela combinação de conhecimentos técnicos em desenvolvimento de software, resolução de problemas e interesse pela inovação e transformação digital.',
        'Ao longo da minha carreira, adquiri experiência em diferentes áreas da tecnologia, desde o suporte técnico e gerenciamento de ambientes web até o desenvolvimento de sistemas e soluções personalizadas. Atuei como Desenvolvedora Back-end e Full Stack, trabalhando com tecnologias como PHP, Laravel, JavaScript, HTML, CSS, MySQL e bancos de dados, além da integração de sistemas por meio de APIs REST e webservices.',
        'Também possuo experiência com WordPress, Elementor, Divi, Bootstrap, Nuxt, Odoo, Linux e ferramentas de versionamento como Git e GitHub. Essa diversidade de conhecimentos me proporcionou uma visão abrangente do ciclo de desenvolvimento de software, permitindo compreender tanto os aspectos técnicos quanto as necessidades dos usuários e clientes.',
        'Entre as experiências que contribuíram para meu desenvolvimento profissional, destaco a oportunidade de ministrar, em conjunto com colegas de trabalho, uma palestra para estudantes do Centro Universitário Campo Real, abordando as etapas do desenvolvimento de software, desde o primeiro contato com o cliente e o levantamento de requisitos até a implementação e o deploy da solução.',
        'Atualmente, busco ampliar meus conhecimentos na interseção entre tecnologia, inovação e gestão pública, explorando como soluções digitais e novas abordagens tecnológicas podem contribuir para a modernização de processos, a eficiência administrativa e a melhoria dos serviços oferecidos à sociedade.',
        'Possuo inglês avançado e valorizo o aprendizado contínuo, a colaboração e a busca por soluções que gerem impacto positivo. Meu objetivo é continuar evoluindo profissionalmente, conectando minha experiência técnica a iniciativas de inovação e transformação digital.'
      ],
      'en-US': [
        'I hold a degree in Systems Analysis and Development, am currently pursuing a postgraduate specialization in Public Management, and work as a Technical Resident at the Secretariat of Innovation and Artificial Intelligence of the State of Paraná (SEIA). My professional background combines technical expertise in software development, problem-solving skills, and a strong interest in innovation and digital transformation.',
        'Throughout my career, I have gained experience in different areas of technology, ranging from technical support and web environment management to the development of systems and customized solutions. I have worked as a Back-End and Full-Stack Developer, using technologies such as PHP, Laravel, JavaScript, HTML, CSS, MySQL, and other database technologies, as well as integrating systems through REST APIs and web services.',
        'I also have experience with WordPress, Elementor, Divi, Bootstrap, Nuxt, Odoo, Linux, and version control tools such as Git and GitHub. This diverse technical background has given me a comprehensive understanding of the software development lifecycle, enabling me to understand both technical requirements and the needs of users and clients.',
        'Among the experiences that have contributed to my professional development, I would highlight the opportunity to deliver a presentation alongside my colleagues to students at Campo Real University Center, covering the stages of software development, from initial client contact and requirements gathering to solution implementation and deployment.',
        'I am currently seeking to expand my knowledge at the intersection of technology, innovation, and public management, exploring how digital solutions and emerging technological approaches can contribute to process modernization, administrative efficiency, and the improvement of public services.',
        'I have advanced English proficiency and value continuous learning, collaboration, and the pursuit of solutions that create a positive impact. My goal is to continue growing professionally by connecting my technical expertise with innovation and digital transformation initiatives.'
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
