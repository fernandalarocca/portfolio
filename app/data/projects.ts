import type { ProjectItem } from '~/types/portfolio'

/**
 * Projetos profissionais centralizados.
 * Para adicionar um novo projeto, inclua um novo objeto neste array sem alterar os componentes visuais.
 * Nunca exponha código institucional, credenciais, documentos internos ou informações confidenciais.
 */
export const projectsData: ProjectItem[] = [
  {
    slug: 'vale-das-araucarias',
    title: {
      'pt-BR': 'Vale das Araucárias',
      'en-US': 'Vale das Araucárias'
    },
    category: 'innovation-ecosystem',
    categoryLabel: {
      'pt-BR': 'Ecossistema de Inovação',
      'en-US': 'Innovation Ecosystem'
    },
    shortDescription: {
      'pt-BR':
        'Portal dedicado ao ecossistema de inovação do Estado do Paraná, reunindo startups, ambientes promotores de inovação, indicadores, eventos e notícias.',
      'en-US':
        'Portal dedicated to the innovation ecosystem of the State of Paraná, bringing together startups, innovation-promoting environments, indicators, events, and news.'
    },
    coverImage: {
      src: '/images/projects/vale-das-araucarias-cover.png',
      alt: {
        'pt-BR':
          'Ilustração conceitual da interface do Portal Vale das Araucárias com mapa interativo e indicadores',
        'en-US':
          'Conceptual UI illustration of the Vale das Araucárias Portal with interactive map and indicators'
      },
      caption: {
        'pt-BR': 'Visão geral do portal de ecossistema e mapeamento regional',
        'en-US': 'Overview of the ecosystem portal and regional mapping'
      }
    },
    context: {
      'pt-BR':
        'O ecossistema de inovação do Estado do Paraná demanda visibilidade integrada para conectar startups, instituições, ambientes promotores de inovação e iniciativas regionais em um único ambiente digital.',
      'en-US':
        'The innovation ecosystem of the State of Paraná requires integrated visibility to connect startups, institutions, innovation-promoting environments, and regional initiatives in a single digital hub.'
    },
    problem: {
      'pt-BR':
        'As informações sobre atores do ecossistema, eventos, notícias e indicadores estavam dispersas, dificultando a consulta estruturada, a visualização geográfica e o acompanhamento por cidadãos, empreendedores e gestores.',
      'en-US':
        'Information regarding ecosystem actors, events, news, and indicators was scattered, making structured search, geographic visualization, and monitoring difficult for citizens, entrepreneurs, and managers.'
    },
    solution: {
      'pt-BR':
        'Desenvolvimento de portal web estruturado para centralizar cadastros, disponibilizar mapa interativo, apresentar dashboard de indicadores e oferecer filtros dinâmicos de pesquisa e visualização de dados do ecossistema.',
      'en-US':
        'Development of a structured web portal to centralize registrations, provide an interactive map, display an indicators dashboard, and offer dynamic search filters and ecosystem data visualizations.'
    },
    myRole: {
      'pt-BR':
        'Atuação no desenvolvimento e na evolução de funcionalidades web, estruturando fluxos de cadastro, consultas filtradas, integração com banco de dados MySQL e componentes de apresentação de dados no front-end.',
      'en-US':
        'Work on developing and evolving web features, structuring registration workflows, filtered queries, MySQL database integration, and front-end data presentation components.'
    },
    features: {
      'pt-BR': [
        'Mapeamento de startups;',
        'Mapa interativo;',
        'Dashboard de indicadores;',
        'Cadastro e divulgação de eventos;',
        'Cadastro e divulgação de notícias;',
        'Cadastro de Ambientes Promotores de Inovação;',
        'Organização e apresentação de informações do ecossistema;',
        'Filtros de pesquisa;',
        'Visualização de dados.'
      ],
      'en-US': [
        'Startup mapping;',
        'Interactive map;',
        'Indicators dashboard;',
        'Event registration and publication;',
        'News registration and publication;',
        'Registration of Innovation-Promoting Environments;',
        'Organization and presentation of ecosystem information;',
        'Search filters;',
        'Data visualization.'
      ]
    },
    technologies: ['TypeScript', 'Next.js', 'React.js', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Leaflet', 'amCharts', 'Nodemailer', 'Docker', 'Caddy', 'Ubuntu', 'Linux', 'Hostinger VPS', 'Google Cloud', 'Antigravity IDE', 'Codex', 'Claude Code', 'Git', 'GitHub'],
    technicalChallenges: {
      'pt-BR': [
        'Organizar diferentes entidades do ecossistema (startups, ambientes promotores, eventos e notícias) em fluxos claros de consulta e cadastro;',
        'Combinar filtros de pesquisa com atualização consistente da visualização geográfica e dos indicadores;',
        'Garantir clareza na apresentação de dados públicos para diferentes perfis de usuários.'
      ],
      'en-US': [
        'Organizing distinct ecosystem entities (startups, innovation environments, events, and news) into clear search and registration flows;',
        'Combining search filters with consistent updates across the geographic view and indicator charts;',
        'Ensuring clarity in presenting public ecosystem data to diverse user profiles.'
      ]
    },
    results: null,
    gallery: [
      {
        src: '/images/projects/vale-das-araucarias-cover.png',
        alt: {
          'pt-BR':
            'Visualização conceitual do mapa interativo e painel de ecossistema do Vale das Araucárias',
          'en-US':
            'Conceptual view of the interactive map and ecosystem panel of Vale das Araucárias'
        },
        caption: {
          'pt-BR': 'Página inicial do portal',
          'en-US': 'Portal\'s home page'
        }
      },
      {
        src: '/images/projects/vale-das-araucarias-mapa.png',
        alt: {
          'pt-BR':
            'Visualização conceitual do dashboard de indicadores, eventos e filtros de pesquisa',
          'en-US': 'Conceptual view of the indicators dashboard, events, and search filters'
        },
        caption: {
          'pt-BR': 'Mapa das startups do Paraná',
          'en-US': 'Paraná\'s startups map'
        }
      }
    ],
    demoUrl: 'https://portalvaledasaraucarias.com.br/',
    repoUrl: null,
    experienceIds: ['residente-tecnico-seia'],
    featured: true,
    year: null
  },
  {
    slug: 'ciclo-descomplica-parana',
    title: {
      'pt-BR': 'Ciclo do Programa Descomplica Paraná',
      'en-US': 'Descomplica Paraná Program Cycle'
    },
    category: 'public-management',
    categoryLabel: {
      'pt-BR': 'Gestão Pública & Sistemas Web',
      'en-US': 'Public Management & Web Systems'
    },
    shortDescription: {
      'pt-BR':
        'Sistema web desenvolvido para organizar e acompanhar as etapas do ciclo do programa, com CRUD completo, filtros, logs de auditoria e relatórios em PDF.',
      'en-US':
        'Web system built to organize and track program cycle stages, featuring full CRUD operations, filtering, audit logging, and PDF report generation.'
    },
    coverImage: {
      src: '/images/projects/descomplica-parana-cover.svg',
      alt: {
        'pt-BR':
          'Ilustração conceitual do sistema Ciclo do Programa Descomplica Paraná com gestão de etapas',
        'en-US':
          'Conceptual illustration of the Descomplica Paraná Program Cycle system with stage management'
      },
      caption: {
        'pt-BR': 'Painel de acompanhamento das etapas do ciclo e relatórios',
        'en-US': 'Program cycle stage tracking panel and reporting'
      }
    },
    context: {
      'pt-BR':
        'Programas voltados à melhoria e desburocratização de processos públicos exigem rastreabilidade das etapas de cada ciclo, organização estruturada de registros e geração ágil de relatórios gerenciais.',
      'en-US':
        'Public-sector programs aimed at process simplification require stage-by-stage traceability, structured record organization, and agile generation of management reports.'
    },
    problem: {
      'pt-BR':
        'Acompanhar múltiplas etapas de um ciclo sem um sistema centralizado dificulta o controle de histórico, a localização rápida de registros e a consolidação de documentos em formato padronizado.',
      'en-US':
        'Tracking multiple cycle stages without a centralized web system makes history auditing, rapid record retrieval, and standardized report generation challenging.'
    },
    solution: {
      'pt-BR':
        'Construção de aplicação web em PHP e Laravel com views Blade, implementando gerenciamento completo das etapas do ciclo, pesquisa com ordenação e paginação, registro de logs e exportação de relatórios em PDF em interface responsiva.',
      'en-US':
        'Development of a PHP and Laravel web application with Blade templates, implementing full cycle stage management, search with sorting and pagination, audit logging, and PDF report export within a responsive interface.'
    },
    myRole: {
      'pt-BR':
        'Desenvolvimento de funcionalidades back-end e front-end com PHP, Laravel, Blade e JavaScript, modelagem de consultas em MySQL, implementação de registros de logs e geração de relatórios em PDF.',
      'en-US':
        'Development of back-end and front-end features using PHP, Laravel, Blade, and JavaScript, MySQL query structuring, log recording implementation, and PDF report generation.'
    },
    features: {
      'pt-BR': [
        'Gerenciamento das etapas do ciclo;',
        'Operações CRUD;',
        'Pesquisa e filtros;',
        'Ordenação e paginação;',
        'Registro de logs;',
        'Geração de relatórios em PDF;',
        'Organização das informações;',
        'Interface responsiva.'
      ],
      'en-US': [
        'Cycle stage management;',
        'CRUD operations;',
        'Search and filters;',
        'Sorting and pagination;',
        'Activity log recording;',
        'PDF report generation;',
        'Structured information organization;',
        'Responsive interface.'
      ]
    },
    technologies: ['PHP', 'JavaScript', 'Bootstrap', 'Blade', 'Laravel', 'PostgreSQL', 'Git', 'GitHub'],
    technicalChallenges: {
      'pt-BR': [
        'Manter consistência entre filtros, ordenação e paginação em listagens com múltiplos critérios;',
        'Estruturar o registro de logs para garantir rastreabilidade das alterações realizadas nas etapas;',
        'Padronizar a geração de relatórios em PDF preservando legibilidade e fidelidade aos dados filtrados.'
      ],
      'en-US': [
        'Maintaining consistency across combined search filters, sorting, and pagination;',
        'Structuring audit logs to ensure traceability of changes made across cycle stages;',
        'Standardizing PDF report generation while preserving readability and fidelity to filtered records.'
      ]
    },
    results: null,
    disclaimer: {
      'pt-BR': 'Por se tratar de um sistema institucional que contém informações sensíveis e de acesso restrito, não são disponibilizadas capturas de tela reais da aplicação. As imagens apresentadas são representações meramente ilustrativas, destinadas à demonstração visual das funcionalidades do sistema, preservando a confidencialidade dos dados institucionais.',
      'en-US': 'As this is an institutional system containing sensitive and restricted-access information, actual screenshots of the application are not publicly available. The images presented are for illustrative purposes only, intended to demonstrate the system\'s functionality while preserving the confidentiality of institutional data.'
    },
    gallery: [
      {
        src: '/images/projects/descomplica-parana-cover.svg',
        alt: {
          'pt-BR':
            'Visualização conceitual do fluxo de etapas e filtros do Ciclo do Programa Descomplica Paraná',
          'en-US':
            'Conceptual view of the stage workflow and filters of Descomplica Paraná Program Cycle'
        },
        caption: {
          'pt-BR': 'Fluxo de gerenciamento das etapas do ciclo e filtros avançados',
          'en-US': 'Cycle stage management workflow and advanced filtering'
        }
      },
      {
        src: '/images/projects/descomplica-parana-reports.svg',
        alt: {
          'pt-BR': 'Visualização conceitual de logs de auditoria e geração de relatórios em PDF',
          'en-US': 'Conceptual view of audit logs and PDF report generation'
        },
        caption: {
          'pt-BR': 'Trilha de logs e exportação estruturada em PDF',
          'en-US': 'Audit log trail and structured PDF export'
        }
      }
    ],
    demoUrl: null,
    repoUrl: null,
    experienceIds: ['residente-tecnica-seia', 'desenvolvedora-back-end'],
    featured: true,
    year: null
  },
  {
  slug: 'portfolio-profissional',
  title: {
    'pt-BR': 'Portfólio Profissional',
    'en-US': 'Professional Portfolio'
  },
  category: 'web-development',
  categoryLabel: {
    'pt-BR': 'Desenvolvimento Web & Portfólio',
    'en-US': 'Web Development & Portfolio'
  },
  shortDescription: {
    'pt-BR':
      'Portfólio profissional bilíngue desenvolvido para apresentar experiências, competências técnicas, formação acadêmica e projetos de software, com interface responsiva, animações e formulário de contato.',
    'en-US':
      'Bilingual professional portfolio designed to showcase work experience, technical skills, academic background, and software projects, featuring a responsive interface, animations, and a contact form.'
  },
  coverImage: {
    src: '/images/projects/portfolio-cover.png',
    alt: {
      'pt-BR':
        'Página inicial do portfólio profissional desenvolvido com Nuxt, TypeScript e Tailwind CSS',
      'en-US':
        'Homepage of the professional portfolio built with Nuxt, TypeScript, and Tailwind CSS'
    },
    caption: {
      'pt-BR': 'Página inicial e apresentação profissional',
      'en-US': 'Homepage and professional introduction'
    }
  },
  context: {
    'pt-BR':
      'A construção de uma presença digital profissional permite apresentar experiências, conhecimentos técnicos e projetos de maneira mais abrangente e personalizada, complementando plataformas tradicionais de recrutamento e networking profissional.',
    'en-US':
      'Building a professional digital presence enables a more comprehensive and personalized presentation of work experience, technical knowledge, and projects, complementing traditional recruitment and professional networking platforms.'
  },
  problem: {
    'pt-BR':
      'Currículos tradicionais e plataformas profissionais possuem limitações na apresentação de projetos, funcionalidades desenvolvidas, desafios técnicos e contribuições individuais, dificultando uma demonstração mais aprofundada das competências profissionais.',
    'en-US':
      'Traditional resumes and professional platforms have limitations when presenting projects, implemented features, technical challenges, and individual contributions, making it difficult to provide a more comprehensive demonstration of professional skills.'
  },
  solution: {
    'pt-BR':
      'Desenvolvimento de uma aplicação web utilizando Nuxt 4, TypeScript e Tailwind CSS, com arquitetura baseada em componentes reutilizáveis, internacionalização, organização estruturada de conteúdos, páginas individuais de projetos, galerias interativas, animações e integração com serviço de envio de e-mails.',
    'en-US':
      'Development of a web application using Nuxt 4, TypeScript, and Tailwind CSS, featuring a reusable component-based architecture, internationalization, structured content organization, individual project pages, interactive galleries, animations, and email service integration.'
  },
  myRole: {
    'pt-BR':
      'Planejamento, desenvolvimento e implementação do portfólio, incluindo definição da arquitetura da aplicação, organização e tipagem dos dados, desenvolvimento de componentes, internacionalização, construção da interface responsiva, integração de serviços externos, versionamento e publicação da aplicação.',
    'en-US':
      'Planning, development, and implementation of the portfolio, including application architecture definition, data organization and typing, component development, internationalization, responsive interface development, external service integration, version control, and application deployment.'
  },
  features: {
    'pt-BR': [
      'Apresentação profissional personalizada;',
      'Histórico de experiências profissionais;',
      'Apresentação da formação acadêmica;',
      'Organização de competências técnicas;',
      'Catálogo de projetos desenvolvidos;',
      'Páginas individuais de detalhamento dos projetos;',
      'Galerias interativas com visualização ampliada de imagens;',
      'Internacionalização em português e inglês;',
      'Componentes reutilizáveis;',
      'Tipagem estática dos dados;',
      'Animações e transições de interface;',
      'Formulário de contato com integração de e-mail;',
      'Gerenciamento de variáveis de ambiente;',
      'Interface responsiva;',
      'Versionamento de código;',
      'Publicação em ambiente de produção.'
    ],
    'en-US': [
      'Personalized professional introduction;',
      'Professional experience history;',
      'Academic background presentation;',
      'Technical skills organization;',
      'Developed project catalog;',
      'Individual project detail pages;',
      'Interactive galleries with enlarged image viewing;',
      'Portuguese and English internationalization;',
      'Reusable components;',
      'Static data typing;',
      'Interface animations and transitions;',
      'Contact form with email integration;',
      'Environment variable management;',
      'Responsive interface;',
      'Source code version control;',
      'Production deployment.'
    ]
  },
  technologies: [
    'TypeScript',
    'JavaScript',
    'HTML5',
    'CSS3',
    'Vue.js',
    'Nuxt',
    'Tailwind CSS',
    'Motion for Vue',
    'Nuxt i18n',
    'Lucide',
    'Resend',
    'Node.js',
    'ESLint',
    'Vite',
    'Git',
    'GitHub',
    'Vercel'
  ],
  technicalChallenges: {
    'pt-BR': [
      'Estruturar uma arquitetura modular com componentes reutilizáveis, facilitando a manutenção e a expansão da aplicação;',
      'Modelar e tipar os dados dos projetos, experiências profissionais e competências técnicas utilizando TypeScript;',
      'Implementar a internacionalização dos conteúdos estáticos e dinâmicos, mantendo a consistência entre as versões em português e inglês;',
      'Desenvolver galerias interativas com navegação e ampliação de imagens;',
      'Integrar o formulário de contato a um serviço externo de envio de e-mails, preservando a segurança das credenciais por meio de variáveis de ambiente;',
      'Garantir a responsividade e a consistência visual da aplicação em diferentes dispositivos e resoluções;',
      'Configurar o versionamento e a publicação da aplicação utilizando GitHub e Vercel;',
      'Apresentar projetos institucionais preservando a confidencialidade de informações sensíveis.'
    ],
    'en-US': [
      'Structuring a modular architecture with reusable components to facilitate application maintenance and expansion;',
      'Modeling and typing project, professional experience, and technical skill data using TypeScript;',
      'Implementing internationalization for static and dynamic content while maintaining consistency between Portuguese and English versions;',
      'Developing interactive galleries with image navigation and enlargement;',
      'Integrating the contact form with an external email service while protecting credentials through environment variables;',
      'Ensuring application responsiveness and visual consistency across different devices and screen resolutions;',
      'Configuring version control and application deployment using GitHub and Vercel;',
      'Presenting institutional projects while preserving the confidentiality of sensitive information.'
    ]
  },
  results: {
    'pt-BR': [
      'Centralização das informações profissionais, acadêmicas e técnicas em uma única plataforma;',
      'Apresentação detalhada dos projetos, tecnologias utilizadas e desafios enfrentados durante o desenvolvimento;',
      'Disponibilização de conteúdo bilíngue para oportunidades nacionais e internacionais;',
      'Construção de uma arquitetura modular que facilita a manutenção e a inclusão de novos conteúdos;',
      'Disponibilização pública do portfólio em ambiente de produção;',
      'Demonstração prática de competências em desenvolvimento web moderno.'
    ],
    'en-US': [
      'Centralization of professional, academic, and technical information within a single platform;',
      'Detailed presentation of projects, technologies used, and challenges encountered during development;',
      'Availability of bilingual content for national and international opportunities;',
      'Development of a modular architecture that facilitates maintenance and the addition of new content;',
      'Public availability of the portfolio in a production environment;',
      'Practical demonstration of modern web development skills.'
    ]
  },
  disclaimer: null,
  gallery: [
    {
      src: '/images/projects/portfolio-cover.png',
      alt: {
        'pt-BR': 'Página inicial do portfólio profissional',
        'en-US': 'Professional portfolio homepage'
      },
      caption: {
        'pt-BR': 'Página inicial e identidade visual',
        'en-US': 'Homepage and visual identity'
      }
    },
    {
      src: '/images/projects/portfolio-experience.png',
      alt: {
        'pt-BR': 'Seção de experiências profissionais',
        'en-US': 'Professional experience section'
      },
      caption: {
        'pt-BR': 'Apresentação da trajetória profissional',
        'en-US': 'Professional career overview'
      }
    },
    {
      src: '/images/projects/portfolio-skills.png',
      alt: {
        'pt-BR': 'Seção de competências técnicas e tecnologias',
        'en-US': 'Technical skills and technologies section'
      },
      caption: {
        'pt-BR': 'Organização das competências técnicas',
        'en-US': 'Technical skills organization'
      }
    },
    {
      src: '/images/projects/portfolio-projects.png',
      alt: {
        'pt-BR': 'Catálogo de projetos desenvolvidos',
        'en-US': 'Developed project catalog'
      },
      caption: {
        'pt-BR': 'Apresentação dos projetos de software',
        'en-US': 'Software project showcase'
      }
    },
    {
      src: '/images/projects/portfolio-project-details.png',
      alt: {
        'pt-BR': 'Página de detalhamento individual de um projeto',
        'en-US': 'Individual project detail page'
      },
      caption: {
        'pt-BR': 'Detalhamento de funcionalidades, tecnologias e desafios técnicos',
        'en-US': 'Detailed overview of features, technologies, and technical challenges'
      }
    },
    {
      src: '/images/projects/portfolio-english.png',
      alt: {
        'pt-BR': 'Versão em inglês do portfólio profissional',
        'en-US': 'English version of the professional portfolio'
      },
      caption: {
        'pt-BR': 'Internacionalização da aplicação',
        'en-US': 'Application internationalization'
      }
    },
    {
      src: '/images/projects/portfolio-contact.png',
      alt: {
        'pt-BR': 'Seção de contato do portfólio profissional',
        'en-US': 'Professional portfolio contact section'
      },
      caption: {
        'pt-BR': 'Interface de contato profissional',
        'en-US': 'Professional contact interface'
      }
    },
    {
      src: '/images/projects/portfolio-mobile.png',
      alt: {
        'pt-BR': 'Versão responsiva do portfólio em dispositivos móveis',
        'en-US': 'Responsive portfolio version on mobile devices'
      },
      caption: {
        'pt-BR': 'Responsividade e adaptação a dispositivos móveis',
        'en-US': 'Responsiveness and mobile device adaptation'
      }
    }
  ],
  demoUrl: 'https://portfolio-nu-steel-35.vercel.app/',
  repoUrl: null,
  experienceIds: [],
  featured: true,
  year: '2026'
  }
]
