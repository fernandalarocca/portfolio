import { isLikelySpam, validateContactPayload } from '~/utils/contactValidation'
import { escapeHtml } from '~/utils/sanitize'
import type { ContactFormPayload } from '~/types/portfolio'

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5
const rateLimitMap = new Map<string, number[]>()

function isRateLimited(clientKey: string): boolean {
  const now = Date.now()
  const recent = (rateLimitMap.get(clientKey) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  )

  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitMap.set(clientKey, recent)
    return true
  }

  recent.push(now)
  rateLimitMap.set(clientKey, recent)
  return false
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const body = await readBody<ContactFormPayload>(event)

  const validation = validateContactPayload(body ?? ({} as ContactFormPayload))
  if (!validation.valid) {
    setResponseStatus(event, 422)
    return {
      ok: false,
      code: 'VALIDATION_ERROR',
      errors: validation.errors
    }
  }

  if (isLikelySpam(body)) {
    setResponseStatus(event, 400)
    return {
      ok: false,
      code: 'SPAM_DETECTED'
    }
  }

  const clientIp = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  if (isRateLimited(clientIp)) {
    setResponseStatus(event, 429)
    return {
      ok: false,
      code: 'RATE_LIMITED'
    }
  }

  const hasMailConfig = Boolean(
    config.resendApiKey &&
    config.resendApiKey.trim().length > 0 &&
    config.contactToEmail &&
    config.contactToEmail.trim().length > 0
  )

  // Never simulate a successful send when the email service is not configured
  if (!hasMailConfig) {
    setResponseStatus(event, 503)
    return {
      ok: false,
      configured: false,
      code: 'CONTACT_SERVICE_UNCONFIGURED'
    }
  }

  const cleanName = escapeHtml(body.name.trim())
  const cleanEmail = escapeHtml(body.email.trim())
  const cleanSubject = escapeHtml(body.subject.trim())
  const cleanMessage = escapeHtml(body.message.trim()).replace(/\n/g, '<br />')

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: config.contactFromEmail,
        to: [config.contactToEmail],
        reply_to: body.email.trim(),
        subject: `[Portfólio] ${body.subject.trim()}`,
        html: `
          <div style="font-family: Inter, Arial, sans-serif; line-height: 1.6; color: #0F172A;">
            <h2 style="margin-bottom: 12px;">Nova mensagem via Portfólio</h2>
            <p><strong>Nome:</strong> ${cleanName}</p>
            <p><strong>E-mail:</strong> ${cleanEmail}</p>
            <p><strong>Assunto:</strong> ${cleanSubject}</p>
            <hr style="border: none; border-top: 1px solid #E2E8F0; margin: 16px 0;" />
            <p>${cleanMessage}</p>
          </div>
        `
      })
    })

    if (!response.ok) {
      setResponseStatus(event, 502)
      return {
        ok: false,
        code: 'DELIVERY_FAILED'
      }
    }

    return {
      ok: true,
      configured: true
    }
  } catch {
    setResponseStatus(event, 502)
    return {
      ok: false,
      code: 'DELIVERY_FAILED'
    }
  }
})
