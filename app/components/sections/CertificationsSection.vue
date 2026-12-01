<script setup lang="ts">
import type { CertificationCategoryId } from '~/types/portfolio'

const { t } = useI18n()
const { certificationsData, certificationCategories, localizeText } = usePortfolioData()

const selectedCategory = ref<CertificationCategoryId | 'all'>('all')

const getCategoryLabel = (categoryId: CertificationCategoryId) => {
  const found = certificationCategories.find((cat) => cat.id === categoryId)
  return found ? localizeText(found.label) : categoryId
}

const filteredCertifications = computed(() => {
  if (selectedCategory.value === 'all') return certificationsData
  return certificationsData.filter((item) => item.category === selectedCategory.value)
})
</script>

<template>
  <section
    id="certificacoes"
    aria-labelledby="certifications-heading"
    class="border-t border-(--border-subtle) py-20 sm:py-24"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionTitle
        heading-id="certifications-heading"
        :eyebrow="t('certifications.eyebrow')"
        :title="t('certifications.title')"
        :subtitle="t('certifications.subtitle')"
      />

      <!-- Category Filter Tabs -->
      <div role="group" :aria-label="t('certifications.title')" class="mb-8 flex flex-wrap gap-2">
        <button
          type="button"
          data-testid="cert-filter-all"
          :aria-pressed="selectedCategory === 'all'"
          class="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
          :class="
            selectedCategory === 'all'
              ? 'border-brand-blue bg-brand-blue text-white'
              : 'border-(--border-subtle) bg-(--bg-surface) text-(--text-secondary) hover:text-(--text-primary)'
          "
          @click="selectedCategory = 'all'"
        >
          {{ t('certifications.allCategories') }} ({{ certificationsData.length }})
        </button>

        <button
          v-for="cat in certificationCategories"
          :key="cat.id"
          type="button"
          :data-testid="`cert-filter-${cat.id}`"
          :aria-pressed="selectedCategory === cat.id"
          class="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
          :class="
            selectedCategory === cat.id
              ? 'border-brand-blue bg-brand-blue text-white'
              : 'border-(--border-subtle) bg-(--bg-surface) text-(--text-secondary) hover:text-(--text-primary)'
          "
          @click="selectedCategory = cat.id"
        >
          {{ localizeText(cat.label) }}
        </button>
      </div>

      <div
        v-if="filteredCertifications.length > 0"
        class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <CertificateCard
          v-for="cert in filteredCertifications"
          :key="cert.id"
          :certificate="cert"
          :category-label="getCategoryLabel(cert.category)"
        />
      </div>

      <div v-else class="surface-card rounded-2xl p-8 text-center text-sm text-(--text-secondary)">
        {{ t('certifications.emptyCategory') }}
      </div>
    </div>
  </section>
</template>
