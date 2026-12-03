
import { Resend } from 'resend'
import type { ContactFormPayload } from '~/types/portfolio'
import {
  validateContactPayload,
  isLikelySpam
} from '~/utils/contactValidation'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)

  // Verifica se o serviço de e-mail está configurado
  if (
    !config.resendApiKey ||
    !config.contactToEmail ||
    !config.contactFromEmail
  ) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Contact service unavailable',
      data: {
        code: 'CONTACT_SERVICE_UNCONFIGURED'
      }
    })
  }

  // Recebe os dados enviados pelo formulário
  const body = await readBody(event)

  // Valida os tipos dos dados recebidos
  if (
    !body ||
    typeof body.name !== 'string' ||
    typeof body.email !== 'string' ||
    typeof body.subject !== 'string' ||
    typeof body.message !== 'string' ||
    (
      body.website !== undefined &&
      typeof body.website !== 'string'
    ) ||
    (
      body.elapsedMs !== undefined &&
      (
        typeof body.elapsedMs !== 'number' ||
        !Number.isFinite(body.elapsedMs)
      )
    )
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid contact payload'
    })
  }

  // Limita o tamanho dos dados recebidos
  if (
    body.name.length > 100 ||
    body.email.length > 254 ||
    body.subject.length > 150 ||
    body.message.length > 10000 ||
    (body.website?.length ?? 0) > 500
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Contact payload too large'
    })
  }

  // Normaliza os dados
  const payload: ContactFormPayload = {
    name: body.name.trim(),
    email: body.email.trim(),
    subject: body.subject.trim(),
    message: body.message.trim(),
    website: body.website ?? '',
    elapsedMs: body.elapsedMs ?? 0
  }

  // Proteção básica contra spam
  if (isLikelySpam(payload)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid submission',
      data: {
        code: 'CONTACT_SPAM_DETECTED'
      }
    })
  }

  // Utiliza a validação compartilhada
  const validation = validateContactPayload(payload)

  if (!validation.valid) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Validation failed',
      data: {
        code: 'CONTACT_VALIDATION_ERROR',
        errors: validation.errors
      }
    })
  }

  // Inicializa o Resend
  const resend = new Resend(config.resendApiKey)

  // Envia o e-mail
  try {
    const { error } = await resend.emails.send({
      from: config.contactFromEmail,
      to: [config.contactToEmail],
      replyTo: payload.email,
      subject: `Portfolio - ${payload.subject.replace(/[\r\n]/g, ' ')}`,
      text: `
Nova mensagem recebida pelo portfólio.

Nome: ${payload.name}
E-mail: ${payload.email}
Assunto: ${payload.subject}

Mensagem:
${payload.message}
      `
    })

    if (error) {
      console.error('[Contact] Resend error:', error.name)

      throw new Error('Email delivery failed')
    }
  } catch {
    throw createError({
      statusCode: 502,
      statusMessage: 'Email delivery failed',
      data: {
        code: 'CONTACT_SEND_ERROR'
      }
    })
  }

  return {
    success: true
  }
})
