
import { getGitHubOverview } from '../../utils/github'

export default defineCachedEventHandler(
  async (event) => {
    const config = useRuntimeConfig(event)

    try {
      return await getGitHubOverview(config.githubToken)
    } catch {
      throw createError({
        statusCode: 503,
        statusMessage: 'GitHub data temporarily unavailable'
      })
    }
  },
  {
    name: 'github-overview',
    maxAge: 3600,
    swr: false,
    getKey: () => 'fernandalarocca'
  }
)
