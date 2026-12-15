
import type {
  GitHubContributionLevel,
  GitHubContributionCalendar,
  GitHubDetails
} from '../../shared/types/github'

const username = 'fernandalarocca'
const graphqlEndpoint = 'https://api.github.com/graphql'

type GraphQLContributionLevel =
  | 'NONE'
  | 'FIRST_QUARTILE'
  | 'SECOND_QUARTILE'
  | 'THIRD_QUARTILE'
  | 'FOURTH_QUARTILE'

interface GraphQLContributionDay {
  date: string
  contributionCount: number
  contributionLevel: GraphQLContributionLevel
  weekday: number
}

interface GraphQLContributionCalendar {
  totalContributions: number
  weeks: {
    contributionDays: GraphQLContributionDay[]
  }[]
}

interface GraphQLPinnedRepository {
  name: string
  isPrivate: boolean
  owner: {
    login: string
  }
}

interface GraphQLResponse {
  data?: {
    user: {
      pinnedItems: {
        nodes: (GraphQLPinnedRepository | null)[]
      }
      contributionsCollection?: {
        contributionCalendar: GraphQLContributionCalendar
      }
    } | null
  }
  errors?: {
    message: string
  }[]
}

const contributionLevels: Record<
  GraphQLContributionLevel,
  GitHubContributionLevel
> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4
}

const githubDetailsQuery = `
  query GitHubDetails(
    $login: String!
    $includeCalendar: Boolean!
  ) {
    user(login: $login) {
      pinnedItems(
        first: 6
        types: [REPOSITORY]
      ) {
        nodes {
          ... on Repository {
            name
            isPrivate
            owner {
              login
            }
          }
        }
      }

      contributionsCollection
        @include(if: $includeCalendar) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
              weekday
            }
          }
        }
      }
    }
  }
`

function normalizeCalendar(
  calendar: GraphQLContributionCalendar
): GitHubContributionCalendar {
  return {
    totalContributions: calendar.totalContributions,
    weeks: calendar.weeks.map((week) => ({
      days: week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: contributionLevels[day.contributionLevel],
        weekday: day.weekday
      }))
    }))
  }
}

export async function getGitHubDetails(
  token: string,
  includeCalendar = false
): Promise<GitHubDetails> {
  if (!token.trim()) {
    throw new Error('GitHub GraphQL token is not configured')
  }

  const response = await fetch(graphqlEndpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Accept: 'application/vnd.github+json',
      'User-Agent': 'fernandalarocca-portfolio'
    },
    body: JSON.stringify({
      query: githubDetailsQuery,
      variables: {
        login: username,
        includeCalendar
      }
    }),
    signal: AbortSignal.timeout(10000)
  })

  if (!response.ok) {
    throw new Error(
      `GitHub GraphQL request failed: ${response.status}`
    )
  }

  const result: GraphQLResponse = await response.json()

  if (result.errors?.length || !result.data?.user) {
    throw new Error('GitHub GraphQL returned an invalid response')
  }

  const user = result.data.user

  const pinnedRepositoryNames = user.pinnedItems.nodes
    .flatMap((repository) => {
      if (
        !repository ||
        repository.isPrivate !== false ||
        repository.owner?.login.toLowerCase() !== username
      ) {
        return []
      }

      return [repository.name]
    })

  const rawCalendar =
    user.contributionsCollection?.contributionCalendar

  if (includeCalendar && !rawCalendar) {
    throw new Error('GitHub contribution calendar is unavailable')
  }

  return {
    pinnedRepositoryNames,
    calendar:
      includeCalendar && rawCalendar
        ? normalizeCalendar(rawCalendar)
        : null,
    fetchedAt: new Date().toISOString()
  }
}
