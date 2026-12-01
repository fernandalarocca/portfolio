import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  modules: ['@nuxtjs/i18n', '@nuxt/eslint', 'motion-v/nuxt'],

  components: [{ path: '~/components', pathPrefix: false }],

  css: [
    '@fontsource-variable/inter',
    '@fontsource-variable/jetbrains-mono',
    '~/assets/css/main.css'
  ],

  vite: {
    plugins: [tailwindcss()]
  },

  runtimeConfig: {
    resendApiKey: process.env.NUXT_RESEND_API_KEY || '',
    contactToEmail: process.env.NUXT_CONTACT_TO_EMAIL || '',
    contactFromEmail: process.env.NUXT_CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://fernandalarocca.vercel.app'
    }
  },

  i18n: {
    baseUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://fernandalarocca.vercel.app',
    locales: [
      {
        code: 'pt-BR',
        language: 'pt-BR',
        name: 'Português (BR)',
        file: 'pt-BR.json'
      },
      {
        code: 'en-US',
        language: 'en-US',
        name: 'English (US)',
        file: 'en-US.json'
      }
    ],
    defaultLocale: 'pt-BR',
    strategy: 'prefix_except_default',
    langDir: 'locales',
    detectBrowserLanguage: false
  },

  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/favicon.svg' }
      ],
      meta: [
        { name: 'theme-color', content: '#0F172A' },
        { name: 'color-scheme', content: 'dark light' }
      ],
      script: [
        {
          innerHTML:
            "(function(){try{var t=localStorage.getItem('fl_theme');var d=t?t==='dark':true;document.documentElement.classList.toggle('dark',d);document.documentElement.dataset.theme=d?'dark':'light';}catch(e){document.documentElement.classList.add('dark');}})();",
          tagPosition: 'head'
        }
      ]
    }
  },

  typescript: {
    strict: true,
    typeCheck: false
  }
})
