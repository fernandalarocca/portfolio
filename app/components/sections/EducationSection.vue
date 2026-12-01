<script setup lang="ts">
const { t } = useI18n()
const { educationData } = usePortfolioData()
</script>

<template>
  <section
    id="formacao"
    aria-labelledby="education-heading"
    class="border-t border-(--border-subtle) py-20 sm:py-24"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionTitle
        heading-id="education-heading"
        :eyebrow="t('education.eyebrow')"
        :title="t('education.title')"
        :subtitle="t('education.subtitle')"
      />

      <div class="grid gap-6 md:grid-cols-2">
        <EducationCard v-for="item in educationData" :key="item.id" :item="item" />
      </div>
    </div>
  </section>
</template>
