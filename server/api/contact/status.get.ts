export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const configured = Boolean(
    config.resendApiKey &&
    config.resendApiKey.trim().length > 0 &&
    config.contactToEmail &&
    config.contactToEmail.trim().length > 0
  )

  return {
    configured
  }
})
