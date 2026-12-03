
export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)

  return {
    configured: Boolean(
      config.resendApiKey?.trim() &&
      config.contactToEmail?.trim() &&
      config.contactFromEmail?.trim()
    )
  }
})
