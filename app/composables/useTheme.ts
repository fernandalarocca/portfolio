export type ThemeMode = 'dark' | 'light'

const THEME_STORAGE_KEY = 'fl_theme'

/**
 * Manages the portfolio color theme with Dark mode as the initial default
 * and persistent user preference across sessions.
 */
export function useTheme() {
  const theme = useState<ThemeMode>('fl_theme', () => 'dark')

  const applyTheme = (mode: ThemeMode) => {
    theme.value = mode
    if (import.meta.client) {
      document.documentElement.classList.toggle('dark', mode === 'dark')
      document.documentElement.dataset.theme = mode
      try {
        localStorage.setItem(THEME_STORAGE_KEY, mode)
      } catch {
        // Storage may be unavailable in restricted browser contexts
      }
    }
  }

  const initTheme = () => {
    if (!import.meta.client) return
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY)
      if (saved === 'light' || saved === 'dark') {
        applyTheme(saved)
        return
      }
    } catch {
      // Fall back to dark mode
    }
    applyTheme('dark')
  }

  const toggleTheme = () => {
    applyTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  const isDark = computed(() => theme.value === 'dark')

  return {
    theme: readonly(theme),
    isDark,
    initTheme,
    applyTheme,
    toggleTheme
  }
}
