<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'

const { isDark, toggleTheme } = useTheme()
const { t } = useI18n()

const buttonLabel = computed(() =>
  isDark.value ? t('theme.switchToLight') : t('theme.switchToDark')
)
</script>

<template>
  <button
    type="button"
    data-testid="theme-switcher"
    :aria-label="buttonLabel"
    :title="buttonLabel"
    class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-(--border-subtle) bg-(--bg-surface) text-(--text-secondary) transition-colors duration-200 hover:border-(--border-strong) hover:text-(--text-primary)"
    @click="toggleTheme"
  >
    <Sun v-if="isDark" class="h-4 w-4 text-brand-cyan" aria-hidden="true" />
    <Moon v-else class="h-4 w-4 text-brand-violet" aria-hidden="true" />
  </button>
</template>
