# Portfólio Web Profissional — Fernanda Larocca

Portfólio profissional desenvolvido com **Nuxt 4**, **Vue 3 (Composition API)**, **TypeScript** e **Tailwind CSS v4**, projetado para apresentar trajetória, competências técnicas, projetos, formação acadêmica, certificações e canais de contato de **Fernanda Larocca** (Desenvolvedora de Software | Analista de Sistemas | Residente Técnica na SEIA/PR).

## Tecnologias Utilizadas

- **Framework:** Nuxt 4 (`nuxt@^4.7.1`)
- **UI & Linguagem:** Vue 3 (Composition API) & TypeScript (`strict: true`)
- **Estilização:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Tipografia:** `@fontsource-variable/inter` e `@fontsource-variable/jetbrains-mono`
- **Ícones:** `@lucide/vue`
- **Animações:** `motion-v` + `@vueuse/core` (com suporte a `prefers-reduced-motion`)
- **Internacionalização:** `@nuxtjs/i18n` (`pt-BR` padrão e `en-US`)
- **Qualidade:** ESLint (`@nuxt/eslint`), Prettier (`eslint-config-prettier`)
- **Testes:** Vitest (`@nuxt/test-utils`, `happy-dom`), Playwright e `@axe-core/playwright`
- **Deploy:** Preparado para Vercel (`vercel.json` + rotas Nitro)

## Pré-requisitos

- **Node.js:** `>= 20.19` (testado com `v23.11.0`)
- **npm:** `>= 10`
- **Git**

## Instalação

```bash
git clone <url-do-repositorio>
cd fernanda-larocca-portfolio
npm install
```

## Configuração de Ambiente

Copie `.env.example` para `.env` e ajuste as variáveis conforme necessário:

```bash
cp .env.example .env
```

Variáveis disponíveis:

- `NUXT_PUBLIC_SITE_URL`: URL pública do site (usada em canonical, Open Graph, `sitemap.xml` e `robots.txt`).
- `NUXT_RESEND_API_KEY`: Chave opcional da API do [Resend](https://resend.com) para envio real de e-mails pelo formulário de contato.
- `NUXT_CONTACT_TO_EMAIL`: E-mail de destino das mensagens recebidas pelo formulário.
- `NUXT_CONTACT_FROM_EMAIL`: Remetente autorizado no Resend.

> **Importante:** Quando `NUXT_RESEND_API_KEY` e `NUXT_CONTACT_TO_EMAIL` não estiverem configurados, o formulário informa honestamente que o envio automático não está habilitado e retorna HTTP `503` sem simular envios fictícios.

## Comandos Principais

```bash
# Servidor de desenvolvimento
npm run dev

# Build de produção
npm run build

# Pré-visualização do build de produção
npm run preview

# Verificação de tipos TypeScript
npm run typecheck

# Lint e formatação
npm run lint
npm run format:check

# Testes unitários (Vitest)
npm run test:unit

# Testes E2E e acessibilidade (Playwright + Axe)
npm run test:e2e
```

## Estrutura de Diretórios

```text
fernanda-larocca-portfolio/
├── app/
│   ├── assets/css/main.css        # Tokens de design, tema dark/light e Tailwind v4
│   ├── components/                # Componentes reutilizáveis e seções
│   ├── composables/               # Hooks reativos (tema, seção ativa, currículo, dados)
│   ├── data/                      # Conteúdo centralizado e editável em TypeScript
│   ├── layouts/                   # Layout padrão acessível (skip-link, header, footer)
│   ├── pages/                     # Página inicial e rotas /projetos/[slug]
│   ├── plugins/                   # Persistência de idioma entre sessões
│   ├── types/                     # Contratos TypeScript
│   ├── utils/                     # Validação de formulário, filtros e sanitização
│   ├── app.vue
│   └── error.vue
├── i18n/locales/                  # Traduções pt-BR.json e en-US.json
├── public/                        # Favicon, ilustrações dos projetos e diretório /docs
├── server/                        # Rotas Nitro (/api/contact, /sitemap.xml, /robots.txt)
└── tests/                         # Testes unitários (Vitest) e E2E (Playwright)
```

## Como Atualizar Conteúdo sem Alterar Componentes

Todo o conteúdo profissional está centralizado na pasta `app/data/`:

- **Links externos, GitHub, e-mail público e foto profissional:** edite `app/data/site.config.ts`.
  - Para habilitar fotografia real, adicione a imagem otimizada em `public/images/` (ex.: `fernanda-larocca.webp`) e informe o caminho em `avatar.src`.
- **Currículos em PDF (PT-BR e EN-US):**
  1. Salve os arquivos PDF em `public/docs/` (ex.: `curriculo-fernanda-larocca-pt.pdf`).
  2. Em `app/data/site.config.ts`, preencha `resume['pt-BR'].path` / `resume['en-US'].path` e altere `available: true`.
- **Experiências, Tecnologias, Projetos, Formação e Certificações:** edite `experiences.ts`, `skills.ts`, `projects.ts`, `education.ts` e `certifications.ts`.

## Publicação na Vercel

1. Faça push do repositório para o GitHub/GitLab/Bitbucket.
2. Importe o projeto no painel da **Vercel** (o framework **NuxtJS** é detectado automaticamente via `vercel.json`).
3. Configure as variáveis de ambiente (`NUXT_PUBLIC_SITE_URL` e, se desejar ativar o formulário por e-mail, `NUXT_RESEND_API_KEY`, `NUXT_CONTACT_TO_EMAIL`, `NUXT_CONTACT_FROM_EMAIL`).
4. Clique em **Deploy**.
