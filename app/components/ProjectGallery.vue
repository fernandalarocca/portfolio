<script setup lang="ts">
import { ChevronLeft, ChevronRight, Expand, X, ShieldAlert } from '@lucide/vue'
import type { ProjectImage, LocalizedText } from '~/types/portfolio'

interface Props {
  images: ProjectImage[]
  disclaimer?: LocalizedText | null
}

const props = defineProps<Props>()
const { t } = useI18n()
const { localizeText } = usePortfolioData()

const activeIndex = ref<number | null>(null)

const activeImage = computed(() =>
  activeIndex.value !== null ? (props.images[activeIndex.value] ?? null) : null
)

const openLightbox = (index: number) => {
  activeIndex.value = index
}

const closeLightbox = () => {
  activeIndex.value = null
}

const showPrev = () => {
  if (activeIndex.value === null || props.images.length === 0) return
  activeIndex.value = (activeIndex.value - 1 + props.images.length) % props.images.length
}

const showNext = () => {
  if (activeIndex.value === null || props.images.length === 0) return
  activeIndex.value = (activeIndex.value + 1) % props.images.length
}

const onKeydown = (event: KeyboardEvent) => {
  if (activeIndex.value === null) return
  if (event.key === 'Escape') closeLightbox()
  if (event.key === 'ArrowLeft') showPrev()
  if (event.key === 'ArrowRight') showNext()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div>
    <!-- Aviso de confidencialidade -->
    <div
      v-if="disclaimer"
      class="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/5 p-5"
      role="note"
    >
      <div class="flex items-start gap-3">
        <ShieldAlert
          class="h-5 w-5 shrink-0 text-amber-500"
          aria-hidden="true"
        />

        <div>
          <h3 class="mb-2 font-semibold text-amber-500">
            {{
              localizeText({
                'pt-BR': 'Aviso de confidencialidade',
                'en-US': 'Confidentiality notice'
              })
            }}
          </h3>

          <p class="text-sm leading-relaxed text-(--text-secondary)">
            {{ localizeText(disclaimer) }}
          </p>
        </div>
      </div>
    </div>

    <!-- Galeria de imagens -->
    <div class="grid gap-5 sm:grid-cols-2">
      <figure
        v-for="(image, index) in images"
        :key="image.src + index"
        class="surface-card group overflow-hidden rounded-2xl"
      >
        <button
          type="button"
          class="relative block w-full overflow-hidden bg-brand-navy text-left"
          @click="openLightbox(index)"
        >
          <img
            :src="image.src"
            :alt="localizeText(image.alt)"
            loading="lazy"
            width="960"
            height="560"
            class="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <span
            class="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-navy/85 text-white opacity-90 transition-opacity group-hover:opacity-100"
            aria-hidden="true"
          >
            <Expand class="h-4 w-4" />
          </span>
        </button>
        <figcaption
          v-if="image.caption"
          class="border-t border-(--border-subtle) px-4 py-3 text-xs text-(--text-secondary)"
        >
          {{ localizeText(image.caption) }}
        </figcaption>
      </figure>
    </div>

    <!-- Accessible Lightbox Modal -->
    <Teleport to="body">
      <div
        v-if="activeImage"
        role="dialog"
        aria-modal="true"
        :aria-label="localizeText(activeImage.alt)"
        class="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/90 p-4 backdrop-blur-sm"
        @click.self="closeLightbox"
      >
        <div
          class="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-700 bg-brand-navy shadow-2xl"
        >
          <div class="flex items-center justify-between border-b border-slate-800 px-4 py-3">
            <p class="text-xs font-medium text-slate-300 sm:text-sm">
              {{
                activeImage.caption
                  ? localizeText(activeImage.caption)
                  : localizeText(activeImage.alt)
              }}
            </p>
            <button
              type="button"
              :aria-label="t('projects.detail.lightboxClose')"
              class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
              @click="closeLightbox"
            >
              <X class="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div class="relative flex items-center justify-center bg-slate-950 p-2 sm:p-4">
            <img
              :src="activeImage.src"
              :alt="localizeText(activeImage.alt)"
              class="max-h-[75vh] w-auto rounded-lg object-contain"
            />

            <button
              v-if="images.length > 1"
              type="button"
              :aria-label="t('projects.detail.lightboxPrev')"
              class="absolute left-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-navy/85 text-white transition-colors hover:bg-brand-blue"
              @click="showPrev"
            >
              <ChevronLeft class="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              v-if="images.length > 1"
              type="button"
              :aria-label="t('projects.detail.lightboxNext')"
              class="absolute right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-navy/85 text-white transition-colors hover:bg-brand-blue"
              @click="showNext"
            >
              <ChevronRight class="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
