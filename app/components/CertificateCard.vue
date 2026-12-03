<script setup lang="ts">
import { Award, Building, Calendar, Clock, ExternalLink } from '@lucide/vue'
import type { CertificationItem } from '~/types/portfolio'
import { isSafeUrl } from '~/utils/sanitize'

interface Props {
  certificate: CertificationItem
  categoryLabel: string
}

const props = defineProps<Props>()
const { t } = useI18n()
const { localizeText, localizeList } = usePortfolioData()

const hasCertificateLink = computed(() => isSafeUrl(props.certificate.certificateUrl))
</script>

<template>
  <article
    class="surface-card flex flex-col justify-between rounded-2xl p-5 transition-colors duration-200 hover:border-(--border-strong)"
  >
    <div>
      <div class="flex items-start justify-between gap-3">
        <span
          class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue dark:bg-brand-cyan/10 dark:text-brand-cyan"
        >
          <Award class="h-4 w-4" aria-hidden="true" />
        </span>

        <span
          class="rounded-md border border-(--border-subtle) bg-(--bg-canvas) px-2.5 py-1 font-mono text-[11px] text-(--text-secondary)"
        >
          {{ categoryLabel }}
        </span>
      </div>

      <h3 class="mt-4 text-base font-bold text-(--text-primary)">
        {{ localizeText(certificate.title) }}
      </h3>

      <dl
        v-if="certificate.issuer || certificate.issuedAt || certificate.workloadHours"
        class="mt-3 space-y-1.5 text-xs text-(--text-secondary)"
      >
        <div v-if="certificate.issuer" class="flex items-center gap-1.5">
          <Building class="h-3.5 w-3.5 text-(--text-muted)" aria-hidden="true" />
          <dt class="sr-only">{{ localizeText('certifications.issuerLabel') }}</dt>
          <dd class="font-medium text-(--text-primary)">{{ localizeText(certificate.issuer) }}</dd>
        </div>

        <div v-if="certificate.issuedAt" class="flex items-center gap-1.5 font-mono">
          <Calendar class="h-3.5 w-3.5 text-(--text-muted)" aria-hidden="true" />
          <dt class="sr-only">{{ localizeText('certifications.issuedAtLabel') }}</dt>
          <dd>{{ localizeText(certificate.issuedAt) }}</dd>
        </div>

        <div v-if="certificate.workloadHours" class="flex items-center gap-1.5 font-mono">
          <Clock class="h-3.5 w-3.5 text-(--text-muted)" aria-hidden="true" />
          <dt class="sr-only">{{ t('certifications.workloadLabel') }}</dt>
          <dd>{{ certificate.workloadHours }}{{ t('certifications.hoursSuffix') }}</dd>
        </div>
      </dl>

      <ul class="mt-4 flex flex-wrap gap-1.5" :aria-label="t('certifications.skillsLabel')">
        <li
          v-for="skill in localizeList(certificate.skills)"
          :key="skill"
          class="rounded-md bg-(--bg-canvas) px-2 py-0.5 font-mono text-[11px] text-(--text-secondary)"
        >
          {{ skill }}
        </li>
      </ul>
    </div>

    <div
      v-if="hasCertificateLink && certificate.certificateUrl"
      class="mt-4 border-t border-(--border-subtle) pt-3"
    >
      <a
        :href="certificate.certificateUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue transition-colors hover:text-brand-cyan dark:text-brand-cyan"
      >
        <span>{{ t('certifications.viewCertificate') }}</span>
        <ExternalLink class="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  </article>
</template>
