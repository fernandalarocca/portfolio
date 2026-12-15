
import { getGitHubDetails } from '../../utils/githubGraphql'

export default defineCachedEventHandler(
  async (event) => {
    const config = useRuntimeConfig(event)

    if (!config.githubGraphqlToken.trim()) {
      throw createError({
        statusCode: 503,
        statusMessage: 'GitHub GraphQL is not configured'
      })
    }

    const includeCalendar =
      String(config.githubShowCalendar) === 'true'

    try {
      return await getGitHubDetails(
        config.githubGraphqlToken,
        includeCalendar
      )
    } catch {
      throw createError({
        statusCode: 503,
        statusMessage: 'GitHub details temporarily unavailable'
      })
    }
  },
  {
    name: 'github-details',
    maxAge: 3600,
    swr: false,
    getKey: (event) => {
      const config = useRuntimeConfig(event)

      return `fernandalarocca-${config.githubShowCalendar}`
    }
  }
)
