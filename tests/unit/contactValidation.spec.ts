import { describe, expect, it } from 'vitest'
import { isLikelySpam, validateContactPayload } from '~/utils/contactValidation'
import { escapeHtml, isSafeUrl } from '~/utils/sanitize'

describe('contactValidation & sanitize utilities', () => {
  it('accepts a valid contact payload', () => {
    const result = validateContactPayload({
      name: 'Maria Silva',
      email: 'maria@example.com',
      subject: 'Oportunidade Full Stack',
      message: 'Olá Fernanda, gostaria de conversar sobre uma vaga em desenvolvimento web.'
    })
    expect(result.valid).toBe(true)
    expect(result.errors).toEqual({})
  })

  it('returns i18n error keys for invalid fields', () => {
    const result = validateContactPayload({
      name: 'A',
      email: 'invalid-email',
      subject: 'Hi',
      message: 'Curta'
    })
    expect(result.valid).toBe(false)
    expect(result.errors.name).toBe('contact.validation.nameRequired')
    expect(result.errors.email).toBe('contact.validation.emailInvalid')
    expect(result.errors.subject).toBe('contact.validation.subjectRequired')
    expect(result.errors.message).toBe('contact.validation.messageRequired')
  })

  it('flags honeypot or overly rapid submissions as spam', () => {
    expect(
      isLikelySpam({
        name: 'Bot',
        email: 'bot@example.com',
        subject: 'Offer',
        message: 'Spam message content here',
        website: 'https://spam.example.com',
        elapsedMs: 5000
      })
    ).toBe(true)

    expect(
      isLikelySpam({
        name: 'Fast Bot',
        email: 'bot@example.com',
        subject: 'Offer',
        message: 'Spam message content here',
        website: '',
        elapsedMs: 300
      })
    ).toBe(true)

    expect(
      isLikelySpam({
        name: 'Human',
        email: 'human@example.com',
        subject: 'Hello',
        message: 'Legitimate message content here',
        website: '',
        elapsedMs: 3500
      })
    ).toBe(false)
  })

  it('validates safe URLs and escapes HTML safely', () => {
    expect(isSafeUrl('https://www.linkedin.com/in/fernanda-larocca')).toBe(true)
    expect(isSafeUrl('/docs/resume.pdf')).toBe(true)
    expect(isSafeUrl('javascript:alert(1)')).toBe(false)
    expect(isSafeUrl(null)).toBe(false)
    expect(escapeHtml('<script>"alert"</script>')).toBe(
      '&lt;script&gt;&quot;alert&quot;&lt;/script&gt;'
    )
  })
})
