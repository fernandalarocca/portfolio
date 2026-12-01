export default defineNuxtPlugin(() => {
  const nuxtApp = useNuxtApp()
  const savedLocale = useCookie<'pt-BR' | 'en-US' | null>('fernanda_locale', {
    default: () => null,
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax'
  })

  nuxtApp.hook('app:mounted', async () => {
    const i18n = nuxtApp.$i18n as {
      locale: Ref<string>
      setLocale: (code: 'pt-BR' | 'en-US') => Promise<void>
    }
    if (!i18n) return

    if (
      (savedLocale.value === 'en-US' || savedLocale.value === 'pt-BR') &&
      savedLocale.value !== i18n.locale.value &&
      window.location.pathname === '/'
    ) {
      await i18n.setLocale(savedLocale.value)
    }
  })
})
