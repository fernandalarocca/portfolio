import type { ContactFormPayload, ContactValidationErrors } from '~/types/portfolio'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const MIN_FORM_FILL_MS = 1200
export const MAX_MESSAGE_LENGTH = 2000

export interface ContactValidationResult {
  valid: boolean
  errors: ContactValidationErrors
}

/**
 * Validates contact form fields using pure rules shared across client and server.
 * Error values are i18n translation keys so each layer can localize appropriately.
 */
export function validateContactPayload(payload: ContactFormPayload): ContactValidationResult {
  const errors: ContactValidationErrors = {}

  const name = (payload.name ?? '').trim()
  const email = (payload.email ?? '').trim()
  const subject = (payload.subject ?? '').trim()
  const message = (payload.message ?? '').trim()

  if (name.length < 2) {
    errors.name = 'contact.validation.nameRequired'
  }

  if (!email) {
    errors.email = 'contact.validation.emailRequired'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'contact.validation.emailInvalid'
  }

  if (subject.length < 3) {
    errors.subject = 'contact.validation.subjectRequired'
  }

  if (message.length < 10) {
    errors.message = 'contact.validation.messageRequired'
  } else if (message.length > MAX_MESSAGE_LENGTH) {
    errors.message = 'contact.validation.messageTooLong'
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  }
}

/**
 * Checks lightweight spam signals (honeypot field and abnormally fast submission).
 */
export function isLikelySpam(payload: ContactFormPayload): boolean {
  if (payload.website && payload.website.trim().length > 0) {
    return true
  }

  if (typeof payload.elapsedMs === 'number' && payload.elapsedMs < MIN_FORM_FILL_MS) {
    return true
  }

  return false
}
