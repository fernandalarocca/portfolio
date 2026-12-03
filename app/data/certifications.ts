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
  },
  {
    id: 'culture',
    label: { 'pt-BR': 'Cultura', 'en-US': 'Culture'}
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
      'pt-BR': 'Curso Paraná AI-FIRST',
      'en-US': 'Class Paraná AI-FIRST'
    },
    category: 'artificial-intelligence',
    issuer: {
      'pt-BR': 'Escola de Gestão em parceria com SEIA, Gentrop e Google',
      'en-US': 'Paraná School of Management, in partnership with com SEIA, Gentrop and Google'
    },
    issuedAt: {
      'pt-BR': 'Centro Cultural Teatro Guaíra',
      'en-US': 'Teatro Guaíra Cultural Center'
    },
    workloadHours: 5,
    skills: {
      'pt-BR': ['Inteligência Artificial', 'Inovação', 'Transformação Digital'],
      'en-US': ['Artificial Intelligence', 'Innovation', 'Digital Transformation']
    },
    certificateUrl: null
  },
  {
    id: 'museu-holocausto',
    title: {
      'pt-BR': 'Visita Guiada: Memória, História e Direitos Humanos - Museu do Holocausto',
      'en-US': 'Guided Tour: Memory, History, and Human Rights - Holocaust Museum'
    },
    category: 'culture',
    issuer: {
      'pt-BR':'Escola de Gestão do Paraná em parceria com Secretaria da Mulher, Igualdade Racial e Pessoa Idosa',
      'en-US': 'Paraná School of Management, in partnership with the Secretariat for Women, Racial Equality, and the Elderly'
    },
    issuedAt: {
      'pt-BR': 'Museu do Holocausto de Curitiba',
      'en-US': 'Curitiba Holocaust Museum'
    },
    workloadHours: 2,
    skills: {
      'pt-BR': ['Aprendizado Histórico', 'Conscientização'],
      'en-US': ['Historical Learning', 'Awareness']
    },
    certificateUrl: null
  },
  {
    id: 'java-basico',
    title: {
      'pt-BR': 'Linguagem de Programação Java - Básico',
      'en-US': 'Java Programming Language - Basic'
    },
    category: 'programming-languages',
    issuer: {
      'pt-BR': 'Fundação Bradesco',
      'en-US': 'Bradesco Foundation'
    },
    issuedAt: null,
    workloadHours: 5,
    skills: {
      'pt-BR': ['Java', 'Lógica de Programação'],
      'en-US': ['Java', 'Programming Logic']
    },
    certificateUrl: null
  },
  {
    id: 'pior-empreendedor',
    title: {
      'pt-BR': 'Palestra - O Pior Empreendedor do Mundo',
      'en-US': 'Lecture - The Worlds Worst Entrepreneur'
    },
    category: 'professional-development',
    issuer: {
      'pt-BR': 'SEBRAE e UniGuairacá',
      'en-US': 'SEBRAE and UniGuairacá'
    },
    issuedAt: {
      'pt-BR': 'UniGuairacá',
      'en-US': 'UniGuairacá'
    },
    workloadHours: 2,
    skills: {
      'pt-BR': ['Empreendedorismo', 'Comunicação'],
      'en-US': ['Entrepreneurship', 'Communication']
    },
    certificateUrl: null
  },
  {
    id: 'workshop-sensibilizacao',
    title: {
      'pt-BR': 'Workshop e Sensibilização Garage',
      'en-US': 'Garage Workshop and Awareness Session'
    },
    category: 'professional-development',
    issuer: {
      'pt-BR': 'SEBRAE e UniGuairacá',
      'en-US': 'SEBRAE and UniGuairacá'
    },
    issuedAt: {
      'pt-BR': 'UniGuairacá',
      'en-US': 'UniGuairacá'
    },
    workloadHours: 2,
    skills: {
      'pt-BR': ['Empreendedorismo', 'Comunicação'],
      'en-US': ['Entrepreneurship', 'Communication']
    },
    certificateUrl: null
  },
  {
    id: 'hackaton-gestao',
    title: {
      'pt-BR': 'Hackaton Gestão',
      'en-US': 'Management Hackathon'
    },
    category: 'public-management',
    issuer: {
      'pt-BR': 'SEBRAE e UniGuairacá',
      'en-US': 'SEBRAE and UniGuairacá'
    },
    issuedAt: {
      'pt-BR': 'UniGuairacá',
      'en-US': 'UniGuairacá'
    },
    workloadHours: 12,
    skills: {
      'pt-BR': ['Empreendedorismo', 'Comunicação'],
      'en-US': ['Entrepreneurship', 'Communication']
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
    issuer: {
      'pt-BR': 'Alura',
      'en-US': 'Alura'
    },
    issuedAt: null,
    workloadHours: 8,
    skills: {
      'pt-BR': ['PHP', 'Estruturas de Dados', 'Arrays'],
      'en-US': ['PHP', 'Data Structures', 'Arrays']
    },
    certificateUrl: null
  },
  {
    id: 'php-poo',
    title: {
      'pt-BR': 'Orientação a Objetos com PHP: Classes, Métodos e Atributos',
      'en-US': 'Object-Oriented Programming with PHP: Classes, Methods, and Attributes'
    },
    category: 'programming-languages',
    issuer: {
      'pt-BR': 'Alura',
      'en-US': 'Alura'
    },
    issuedAt: null,
    workloadHours: 8,
    skills: {
      'pt-BR': ['PHP', 'Classes', 'Métodos', 'Atributos'],
      'en-US': ['PHP', 'Classes', 'Methods', 'Attributes']
    },
    certificateUrl: null
  },
  {
    id: 'php-strings',
    title: {
      'pt-BR': 'PHP Strings: Manipulando Textos com PHP',
      'en-US': 'PHP Strings: Manipulating Text with PHP'
    },
    category: 'programming-languages',
    issuer: {
      'pt-BR': 'Alura',
      'en-US': 'Alura'
    },
    issuedAt: null,
    workloadHours: 8,
    skills: {
      'pt-BR': ['PHP', 'Strings'],
      'en-US': ['PHP', 'Strings']
    },
    certificateUrl: null
  },
  {
    id: 'php-conceitos',
    title: {
      'pt-BR': 'PHP: Conceitos, Lidando com Dados, Loops e Mais',
      'en-US': 'PHP: Concepts, Handling Data, Loops, and More'
    },
    category: 'programming-languages',
    issuer: {
      'pt-BR': 'Alura',
      'en-US': 'Alura'
    },
    issuedAt: null,
    workloadHours: 6,
    skills: {
      'pt-BR': ['PHP', 'Conceitos', 'Dados', 'Loops'],
      'en-US': ['PHP', 'Concepts', 'Data', 'Loops']
    },
    certificateUrl: null
  },
  {
    id: 'js-linguagem-web',
    title: {
      'pt-BR': 'JavaScript: Programando na Linguagem da Web',
      'en-US': 'JavaScript: Programming in the Language of the Web'
    },
    category: 'programming-languages',
    issuer: {
      'pt-BR': 'Alura',
      'en-US': 'Alura'
    },
    issuedAt: null,
    workloadHours: 20,
    skills: {
      'pt-BR': ['JavaScript', 'DOM', 'Front-end'],
      'en-US': ['JavaScript', 'DOM', 'Front-end']
    },
    certificateUrl: null
  },
  {
    id: 'html5-css3-pt1',
    title: {
      'pt-BR': 'HTML5 e CSS3 Parte 1: Crie uma Página da Web',
      'en-US': 'HTML5 and CSS3 Part 1: Build a Web Page'
    },
    category: 'software-development',
    issuer: {
      'pt-BR': 'Alura',
      'en-US': 'Alura'
    },
    issuedAt: null,
    workloadHours: 8,
    skills: {
      'pt-BR': ['HTML5', 'CSS3', 'Semântica Web', 'Responsividade'],
      'en-US': ['HTML5', 'CSS3', 'Web Semantics', 'Responsiveness']
    },
    certificateUrl: null
  },
  {
    id: 'html5-css3-pt2',
    title: {
      'pt-BR': 'HTML5 e CSS3 Parte 2: Posicionamento, Listas e Navegação',
      'en-US': 'HTML5 and CSS3 Part 2: Positioning, Lists, and Navigation'
    },
    category: 'software-development',
    issuer: {
      'pt-BR': 'Alura',
      'en-US': 'Alura'
    },
    issuedAt: null,
    workloadHours: 8,
    skills: {
      'pt-BR': ['HTML5', 'CSS3', 'Semântica Web', 'Responsividade'],
      'en-US': ['HTML5', 'CSS3', 'Web Semantics', 'Responsiveness']
    },
    certificateUrl: null
  },
  {
    id: 'html5-css3-pt3',
    title: {
      'pt-BR': 'HTML5 e CSS3 Parte 3: Trabalhando com Formulários e Tabelas',
      'en-US': 'HTML5 and CSS3 Part 3: Working with Forms and Tables'
    },
    category: 'software-development',
    issuer: {
      'pt-BR': 'Alura',
      'en-US': 'Alura'
    },
    issuedAt: null,
    workloadHours: 8,
    skills: {
      'pt-BR': ['HTML5', 'CSS3', 'Semântica Web', 'Responsividade'],
      'en-US': ['HTML5', 'CSS3', 'Web Semantics', 'Responsiveness']
    },
    certificateUrl: null
  },
  {
    id: 'html5-css3-pt4',
    title: {
      'pt-BR': 'HTML5 e CSS3 Parte 4: Avançando no CSS',
      'en-US': 'HTML5 and CSS3 Part 4: Advancing in CSS'
    },
    category: 'software-development',
    issuer: {
      'pt-BR': 'Alura',
      'en-US': 'Alura'
    },
    issuedAt: null,
    workloadHours: 8,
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
    issuer: {
      'pt-BR': 'Prime Cursos',
      'en-US': 'Prime Cursos'
    },
    issuedAt: null,
    workloadHours: 50,
    skills: {
      'pt-BR': ['Inglês', 'Comunicação'],
      'en-US': ['English', 'Communication']
    },
    certificateUrl: null
  },
  {
    id: 'sap-to-work',
    title: {
      'pt-BR': 'SAP to Work',
      'en-US': 'SAP to Work'
    },
    category: 'professional-development',
    issuer: {
      'pt-BR': 'AC International Group e UniGuairacá',
      'en-US': 'AC International Group and UniGuairacá'
    },
    issuedAt: {
      'pt-BR': 'UniGuairacá',
      'en-US': 'UniGuairacá'
    },
    workloadHours: 50,
    skills: {
      'pt-BR': ['Inglês', 'Comunicação'],
      'en-US': ['English', 'Communication']
    },
    certificateUrl: null
  },
]
