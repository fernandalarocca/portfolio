import type { CertificationCategoryId, CertificationItem } from '~/types/portfolio'

export const certificationCategories: Array<{
  id: CertificationCategoryId
  label: { 'pt-BR': string; 'en-US': string }
}> = [
  {
    id: 'software-development',
    label: { 'pt-BR': 'Desenvolvimento de Software', 'en-US': 'Software Development' }
  },
  {
    id: 'programming-languages',
    label: { 'pt-BR': 'Linguagens de Programação', 'en-US': 'Programming Languages' }
  },
  {
    id: 'artificial-intelligence',
    label: { 'pt-BR': 'Inteligência Artificial', 'en-US': 'Artificial Intelligence' }
  },
  {
    id: 'innovation',
    label: { 'pt-BR': 'Inovação', 'en-US': 'Innovation' }
  },
  {
    id: 'public-management',
    label: { 'pt-BR': 'Gestão Pública', 'en-US': 'Public Management' }
  },
  {
    id: 'professional-development',
    label: { 'pt-BR': 'Desenvolvimento Profissional', 'en-US': 'Professional Development' }
  },
  {
    id: 'languages',
    label: { 'pt-BR': 'Idiomas', 'en-US': 'Languages' }
  }
]

/**
 * Certificados e cursos complementares.
 * Campos não informados (instituição, data, carga horária, link do certificado)
 * permanecem null para edição futura sem exibição de dados inventados.
 */
export const certificationsData: CertificationItem[] = [
  {
    id: 'parana-ai-first',
    title: {
      'pt-BR': 'Paraná AI-FIRST',
      'en-US': 'Paraná AI-FIRST'
    },
    category: 'artificial-intelligence',
    issuer: null,
    issuedAt: null,
    workloadHours: null,
    skills: {
      'pt-BR': ['Inteligência Artificial', 'Inovação', 'Transformação Digital'],
      'en-US': ['Artificial Intelligence', 'Innovation', 'Digital Transformation']
    },
    certificateUrl: null
  },
  {
    id: 'php-primeiros-passos',
    title: {
      'pt-BR': 'PHP: Primeiros Passos',
      'en-US': 'PHP: First Steps'
    },
    category: 'programming-languages',
    issuer: null,
    issuedAt: null,
    workloadHours: null,
    skills: {
      'pt-BR': ['PHP', 'Lógica de Programação'],
      'en-US': ['PHP', 'Programming Logic']
    },
    certificateUrl: null
  },
  {
    id: 'php-poo',
    title: {
      'pt-BR': 'PHP: Programação Orientada a Objetos',
      'en-US': 'PHP: Object-Oriented Programming'
    },
    category: 'programming-languages',
    issuer: null,
    issuedAt: null,
    workloadHours: null,
    skills: {
      'pt-BR': ['PHP', 'Orientação a Objetos', 'Arquitetura de Código'],
      'en-US': ['PHP', 'Object-Oriented Programming', 'Code Architecture']
    },
    certificateUrl: null
  },
  {
    id: 'php-strings',
    title: {
      'pt-BR': 'PHP: Manipulação de Strings',
      'en-US': 'PHP: String Manipulation'
    },
    category: 'programming-languages',
    issuer: null,
    issuedAt: null,
    workloadHours: null,
    skills: {
      'pt-BR': ['PHP', 'Manipulação de Strings'],
      'en-US': ['PHP', 'String Manipulation']
    },
    certificateUrl: null
  },
  {
    id: 'php-colecoes-arrays',
    title: {
      'pt-BR': 'PHP: Manipulação de Coleções e Arrays',
      'en-US': 'PHP: Collections and Arrays Manipulation'
    },
    category: 'programming-languages',
    issuer: null,
    issuedAt: null,
    workloadHours: null,
    skills: {
      'pt-BR': ['PHP', 'Estruturas de Dados', 'Arrays'],
      'en-US': ['PHP', 'Data Structures', 'Arrays']
    },
    certificateUrl: null
  },
  {
    id: 'js-linguagem-web',
    title: {
      'pt-BR': 'JavaScript: Programando na Linguagem Web',
      'en-US': 'JavaScript: Programming for the Web'
    },
    category: 'programming-languages',
    issuer: null,
    issuedAt: null,
    workloadHours: null,
    skills: {
      'pt-BR': ['JavaScript', 'DOM', 'Front-end'],
      'en-US': ['JavaScript', 'DOM', 'Front-end']
    },
    certificateUrl: null
  },
  {
    id: 'html5-css3',
    title: {
      'pt-BR': 'HTML5 e CSS3',
      'en-US': 'HTML5 and CSS3'
    },
    category: 'software-development',
    issuer: null,
    issuedAt: null,
    workloadHours: null,
    skills: {
      'pt-BR': ['HTML5', 'CSS3', 'Semântica Web', 'Responsividade'],
      'en-US': ['HTML5', 'CSS3', 'Web Semantics', 'Responsiveness']
    },
    certificateUrl: null
  },
  {
    id: 'ingles-basico',
    title: {
      'pt-BR': 'Inglês Básico',
      'en-US': 'Basic English'
    },
    category: 'languages',
    issuer: null,
    issuedAt: null,
    workloadHours: null,
    skills: {
      'pt-BR': ['Inglês', 'Comunicação'],
      'en-US': ['English', 'Communication']
    },
    certificateUrl: null
  },
  {
    id: 'memoria-historia-direitos-humanos',
    title: {
      'pt-BR': 'Memória, História e Direitos Humanos',
      'en-US': 'Memory, History and Human Rights'
    },
    category: 'professional-development',
    issuer: 'Museu do Holocausto',
    issuedAt: null,
    workloadHours: null,
    skills: {
      'pt-BR': ['Direitos Humanos', 'Formação Cidadã', 'Ética'],
      'en-US': ['Human Rights', 'Civic Education', 'Ethics']
    },
    certificateUrl: null
  }
]
