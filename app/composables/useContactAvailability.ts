interface ContactStatusResponse {
  configured: boolean
}

/**
 * Tracks whether the server email service is configured and holds optional
 * subject prefill state when navigating from CTAs like "Request resume".
 */
export function useContactAvailability() {
  const prefillSubject = useState<string>('fl_contact_subject', () => '')

  const { data: statusData, pending } = useFetch<ContactStatusResponse>('/api/contact/status', {
    key: 'contact-service-status',
    default: () => ({ configured: false })
  })

  const isServiceConfigured = computed(() => Boolean(statusData.value?.configured))

  const requestWithSubject = (subject: string) => {
    prefillSubject.value = subject
  }

  return {
    isServiceConfigured,
    isCheckingStatus: pending,
    prefillSubject,
    requestWithSubject
  }
}
