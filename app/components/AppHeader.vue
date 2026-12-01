<script setup lang="ts">
import { Menu, X } from '@lucide/vue'
import { navigationItems } from '~/data/navigation'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const sectionIds = navigationItems.map((item) => item.id)
const { activeSection, setActiveSection } = useActiveSection(sectionIds)

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const isHomeRoute = computed(() => {
  const homePath = localePath('/')
  return route.path === homePath || route.path === `${homePath}/`
})

const getNavHref = (href: string) => {
  const baseHome = localePath('/')
  return isHomeRoute.value ? href : `${baseHome}${href}`
}

const handleNavClick = (id: string) => {
  setActiveSection(id)
  isMobileMenuOpen.value = false
}

const onScroll = () => {
  if (!import.meta.client) return
  isScrolled.value = window.scrollY > 24
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && isMobileMenuOpen.value) {
    isMobileMenuOpen.value = false
  }
}

watch(
  () => route.fullPath,
  () => {
    isMobileMenuOpen.value = false
  }
)

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-200"
    :class="
      isScrolled || isMobileMenuOpen
        ? 'border-b border-(--border-subtle) bg-(--bg-surface-elevated) backdrop-blur-md'
        : 'border-b border-transparent bg-transparent'
    "
  >
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <!-- Brand -->
      <NuxtLink
        :to="localePath('/')"
        class="group inline-flex items-center gap-2.5 rounded-lg py-1 pr-2"
        @click="handleNavClick('inicio')"
      >
        <span
          class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-blue/40 bg-brand-navy font-mono text-sm font-bold text-white shadow-sm transition-transform duration-200 group-hover:scale-105"
          aria-hidden="true"
        >
          F<span class="text-brand-cyan">L</span>
        </span>
        <span
          class="sr-only text-sm font-semibold tracking-tight text-(--text-primary) sm:not-sr-only"
        >
          Fernanda Larocca
        </span>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav :aria-label="t('nav.mainLabel')" class="hidden items-center gap-1 lg:flex">
        <a
          v-for="item in navigationItems"
          :key="item.id"
          :href="getNavHref(item.href)"
          :aria-current="isHomeRoute && activeSection === item.id ? 'true' : undefined"
          class="relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors"
          :class="
            isHomeRoute && activeSection === item.id
              ? 'bg-brand-blue/12 text-(--accent-blue) dark:bg-brand-cyan/12'
              : 'text-(--text-secondary) hover:bg-(--bg-surface) hover:text-(--text-primary)'
          "
          @click="handleNavClick(item.id)"
        >
          {{ t(item.labelKey) }}
        </a>
      </nav>

      <!-- Controls -->
      <div class="flex items-center gap-2">
        <LanguageSwitcher />
        <ThemeSwitcher />

        <button
          type="button"
          data-testid="mobile-menu-toggle"
          class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-(--border-subtle) bg-(--bg-surface) text-(--text-primary) transition-colors hover:border-(--border-strong) lg:hidden"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="mobile-nav-drawer"
          :aria-label="isMobileMenuOpen ? t('nav.menuClose') : t('nav.menuOpen')"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <X v-if="isMobileMenuOpen" class="h-5 w-5" aria-hidden="true" />
          <Menu v-else class="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <nav
        v-if="isMobileMenuOpen"
        id="mobile-nav-drawer"
        data-testid="mobile-nav-drawer"
        :aria-label="t('nav.mobileLabel')"
        class="border-t border-(--border-subtle) bg-(--bg-surface) px-4 py-4 shadow-xl lg:hidden"
      >
        <ul class="grid grid-cols-1 gap-1 sm:grid-cols-2">
          <li v-for="item in navigationItems" :key="item.id">
            <a
              :href="getNavHref(item.href)"
              :aria-current="isHomeRoute && activeSection === item.id ? 'true' : undefined"
              class="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
              :class="
                isHomeRoute && activeSection === item.id
                  ? 'bg-brand-blue/12 text-(--accent-blue) dark:bg-brand-cyan/12'
                  : 'text-(--text-secondary) hover:bg-(--bg-canvas) hover:text-(--text-primary)'
              "
              @click="handleNavClick(item.id)"
            >
              <span>{{ t(item.labelKey) }}</span>
              <span
                v-if="isHomeRoute && activeSection === item.id"
                class="h-1.5 w-1.5 rounded-full bg-brand-cyan"
                aria-hidden="true"
              />
            </a>
          </li>
        </ul>
      </nav>
    </Transition>
  </header>
</template>
