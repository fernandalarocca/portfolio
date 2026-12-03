import type { SkillCategory } from '~/types/portfolio'

export const skillCategoriesData: SkillCategory[] = [
  {
    id: 'languages',
    title: {
      'pt-BR': 'Linguagens de programação e marcação',
      'en-US': 'Programming & Markup Languages'
    },
    icon: 'Terminal',
    skills: [
      { id: 'php', name: 'PHP', category: 'languages' },
      { id: 'javascript', name: 'JavaScript', category: 'languages' },
      { id: 'typescript', name: 'TypeScript', category: 'languages' },
      { id: 'python', name: 'Python', category: 'languages' },
      { id: 'html5', name: 'HTML5', category: 'languages' },
      { id: 'css3', name: 'CSS3', category: 'languages' }
    ]
  },
  {
    id: 'frontend',
    title: {
      'pt-BR': 'Front-end',
      'en-US': 'Front-end'
    },
    icon: 'Layout',
    skills: [
      { id: 'vuejs', name: 'Vue.js', category: 'frontend' },
      { id: 'nuxt', name: 'Nuxt', category: 'frontend' },
      { id: 'angular', name: 'Angular', category: 'frontend' },
      { id: 'ionic', name: 'Ionic', category: 'frontend' },
      { id: 'reactjs', name: 'React.js', category: 'frontend'},
      { id: 'nextjs', name: 'Next.js', category: 'frontend' },
      { id: 'bootstrap', name: 'Bootstrap', category: 'frontend' },
      { id: 'tailwindcss', name: 'Tailwind CSS', category: 'frontend' },
      { id: 'blade', name: 'Blade', category: 'frontend' },
      { id: 'amcharts', name: 'amCharts', category: 'frontend'},
      { id: 'leaflet', name: 'Leaflet', category: 'frontend'},
      { id: 'motionforvue', name: 'Motion for Vue', category: 'frontend'},
      { id: 'nuxti18n', name: 'Nuxt i18n', category: 'frontend'},
      { id: 'Lucide', name: 'Lucide', category: 'frontend'}
    ]
  },
  {
    id: 'backend',
    title: {
      'pt-BR': 'Back-end',
      'en-US': 'Back-end'
    },
    icon: 'Server',
    skills: [
      { id: 'laravel', name: 'Laravel', category: 'backend' },
      { id: 'nodejs', name: 'Node.js', category: 'backend' },
      { id: 'apis-rest', name: 'APIs REST', category: 'backend' },
      { id: 'webservices', name: 'Webservices', category: 'backend' },
      {id: 'nodemailer', name: 'Nodemailer', category: 'backend'},
      {id: 'resend', name: 'Resend', category: 'backend'}
    ]
  },
  {
    id: 'databases',
    title: {
      'pt-BR': 'Banco de dados',
      'en-US': 'Databases'
    },
    icon: 'Database',
    skills: [
      { id: 'mysql', name: 'MySQL', category: 'databases' },
      { id: 'postgresql', name: 'PostgreSQL', category: 'databases' }
    ]
  },
  {
    id: 'cms',
    title: {
      'pt-BR': 'CMS e plataformas',
      'en-US': 'CMS & Platforms'
    },
    icon: 'Blocks',
    skills: [
      { id: 'wordpress', name: 'WordPress', category: 'cms' },
      { id: 'elementor', name: 'Elementor', category: 'cms' },
      { id: 'divi', name: 'Divi', category: 'cms' },
      { id: 'odoo', name: 'Odoo', category: 'cms' }
    ]
  },
  {
    id: 'tools',
    title: {
      'pt-BR': 'Ferramentas e infraestrutura',
      'en-US': 'Tools & Infrastructure'
    },
    icon: 'Wrench',
    skills: [
      { id: 'git', name: 'Git', category: 'tools' },
      { id: 'github', name: 'GitHub', category: 'tools' },
      { id: 'docker', name: 'Docker', category: 'tools' },
      { id: 'linux', name: 'Linux', category: 'tools' },
      {id: 'ubuntu', name: 'Ubuntu', category: 'tools'},
      { id: 'cpanel', name: 'cPanel', category: 'tools' },
      { id: 'caddy', name: 'Caddy', category: 'tools' },
      { id: 'googlecloud', name: 'Google Cloud', category: 'tools' },
      { id: 'hostingervps', name: 'Hostinger VPS', category: 'tools' },
      { id: 'eslint', name: 'ESLint', category: 'tools' },
      { id: 'vite', name: 'Vite', category: 'tools' },
      { id: 'vercel', name: 'Vercel', category: 'tools' }
    ]
  },
  {
    id: 'ai',
    title: {
      'pt-BR': 'Inteligência artificial e desenvolvimento assistido',
      'en-US': 'Artificial intelligence & assisted development'
    },
    icon: 'BrainCircuit',
    skills: [
      { id: 'antigravityide', name: 'Antigravity IDE', category: 'ai' },
      { id: 'claudecode', name: 'Claude Code', category: 'ai' },
      { id: 'codex', name: 'Codex', category: 'ai' }
    ]
  }
]
