<script setup lang="ts">
const { t } = useI18n()
const { experiencesData } = usePortfolioData()
</script>

<template>
  <section
    id="experiencia"
    aria-labelledby="experience-heading"
    class="border-t border-(--border-subtle) py-20 sm:py-24"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionTitle
        heading-id="experience-heading"
        :eyebrow="t('experience.eyebrow')"
        :title="t('experience.title')"
        :subtitle="t('experience.subtitle')"
      />

      <ExperienceTimeline :experiences="experiencesData" />
    </div>
  </section>
</template>
