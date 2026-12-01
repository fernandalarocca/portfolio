/**
 * Tracks the currently visible section on the single-page home view
 * using IntersectionObserver.
 */
export function useActiveSection(sectionIds: string[]) {
  const activeSection = useState<string>('fl_active_section', () => sectionIds[0] ?? 'inicio')

  let observer: IntersectionObserver | null = null

  const startObserving = () => {
    if (!import.meta.client || typeof IntersectionObserver === 'undefined') return

    observer?.disconnect()

    const visibleRatios = new Map<string, number>()

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio)
          } else {
            visibleRatios.delete(entry.target.id)
          }
        }

        if (visibleRatios.size > 0) {
          let bestId = activeSection.value
          let bestRatio = -1
          for (const [id, ratio] of visibleRatios.entries()) {
            if (ratio > bestRatio) {
              bestRatio = ratio
              bestId = id
            }
          }
          activeSection.value = bestId
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6]
      }
    )

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el) {
        observer.observe(el)
      }
    }
  }

  const stopObserving = () => {
    observer?.disconnect()
    observer = null
  }

  const setActiveSection = (id: string) => {
    activeSection.value = id
  }

  return {
    activeSection: readonly(activeSection),
    startObserving,
    stopObserving,
    setActiveSection
  }
}
