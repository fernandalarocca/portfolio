<script setup lang="ts">
import { ArrowUp } from '@lucide/vue'

const { t } = useI18n()
const isVisible = ref(false)

const handleScroll = () => {
  if (!import.meta.client) return
  isVisible.value = window.scrollY > 480
}

const scrollToTop = () => {
  if (!import.meta.client) return
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0 translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-2"
  >
    <button
      v-if="isVisible"
      type="button"
      data-testid="back-to-top"
      :aria-label="t('footer.backToTop')"
      :title="t('footer.backToTop')"
      class="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-(--border-strong) bg-(--bg-surface-elevated) text-(--text-primary) shadow-lg backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 hover:border-brand-cyan hover:text-brand-cyan"
      @click="scrollToTop"
    >
      <ArrowUp class="h-5 w-5" aria-hidden="true" />
    </button>
  </Transition>
</template>
