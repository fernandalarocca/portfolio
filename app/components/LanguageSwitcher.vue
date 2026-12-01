<script setup lang="ts">
import { Globe } from '@lucide/vue'
import type { LocaleCode } from '~/types/portfolio'

const { locale, setLocale, t } = useI18n()

const savedLocaleCookie = useCookie<LocaleCode | null>('fernanda_locale', {
  default: () => null,
  maxAge: 60 * 60 * 24 * 365,
  sameSite: 'lax'
})

const switchLanguage = async (target: LocaleCode) => {
  if (locale.value === target) return
  savedLocaleCookie.value = target
  await setLocale(target)
}
</script>

<template>
  <div
    role="group"
    :aria-label="t('language.label')"
    data-testid="language-switcher"
    class="inline-flex items-center gap-0.5 rounded-lg border border-(--border-subtle) bg-(--bg-surface) p-0.5"
  >
    <span class="hidden pl-2 pr-1 text-(--text-muted) sm:inline-flex" aria-hidden="true">
      <Globe class="h-3.5 w-3.5" />
    </span>
    <button
      type="button"
      data-testid="lang-pt-BR"
      :aria-pressed="locale === 'pt-BR'"
      class="rounded-md px-2 py-1 font-mono text-xs font-medium transition-colors"
      :class="
        locale === 'pt-BR'
          ? 'bg-brand-blue text-white'
          : 'text-(--text-secondary) hover:text-(--text-primary)'
      "
      @click="switchLanguage('pt-BR')"
    >
      PT
    </button>
    <button
      type="button"
      data-testid="lang-en-US"
      :aria-pressed="locale === 'en-US'"
      class="rounded-md px-2 py-1 font-mono text-xs font-medium transition-colors"
      :class="
        locale === 'en-US'
          ? 'bg-brand-blue text-white'
          : 'text-(--text-secondary) hover:text-(--text-primary)'
      "
      @click="switchLanguage('en-US')"
    >
      EN
    </button>
  </div>
</template>
