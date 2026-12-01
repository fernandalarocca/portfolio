/**
 * Validates that a URL is safe for href attributes (allows http, https, mailto, or relative paths).
 */
export function isSafeUrl(url: string | null | undefined): url is string {
  if (!url) {
    return false
  }

  const trimmed = url.trim()
  if (!trimmed) {
    return false
  }

  if (trimmed.startsWith('/') || trimmed.startsWith('#')) {
    return true
  }

  try {
    const parsed = new URL(trimmed)
    return (
      parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:'
    )
  } catch {
    return false
  }
}

/**
 * Escapes HTML special characters for safe server-side email template rendering.
 */
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
