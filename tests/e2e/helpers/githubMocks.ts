import type { Page } from '@playwright/test'

/**
 * Simulates the GitHub REST API response.
 */
export async function mockOverview(page: Page) {
  await page.route('**/api/github/overview', async (route) => {
    await route.fulfill({
      status: 200,
      json: {
        profile: {
          login: 'fernandalarocca',
          name: 'Fernanda Larocca',
          avatarUrl: '',
          url: 'https://github.com/fernandalarocca',
          publicRepos: 18
        },

        totalStars: 13,
        totalForks: 0,

        repositories: [
          'portfolio',
          'api-hotel',
          'biblioteca-tcc',
          'financas'
        ].map((name) => ({
          name,
          url: `https://github.com/fernandalarocca/${name}`,
          description: `GitHub repository: ${name}`,
          language: 'TypeScript',
          stars: 1,
          forks: 0,
          updatedAt: '2026-12-14T12:00:00Z',
          isFork: false,
          isArchived: false
        })),

        languages: [
          {
            name: 'PHP',
            count: 6
          },
          {
            name: 'TypeScript',
            count: 4
          }
        ],

        fetchedAt: '2026-12-14T19:56:56.620Z'
      }
    })
  })
}

/**
 * Simulates the GitHub GraphQL API response,
 * including pinned repositories and a full
 * contribution calendar.
 */
export async function mockDetails(page: Page) {
  await page.route('**/api/github/details', async (route) => {
    await route.fulfill({
      status: 200,
      json: {
        pinnedRepositoryNames: [
          'biblioteca-tcc',
          'portfolio',
          'api-hotel'
        ],

        calendar: {
          totalContributions: 37,

          weeks: Array.from(
            { length: 53 },
            (_, weekIndex) => ({
              days: Array.from(
                {
                  length: weekIndex === 52 ? 2 : 7
                },
                (_, weekday) => {
                  const date = new Date(
                    Date.UTC(
                      2025,
                      11,
                      14 + weekIndex * 7 + weekday
                    )
                  )

                  const hasContribution =
                    weekIndex === 52 && weekday === 1

                  return {
                    date: date.toISOString().slice(0, 10),
                    count: hasContribution ? 37 : 0,
                    level: hasContribution ? 4 : 0,
                    weekday
                  }
                }
              )
            })
          )
        },

        fetchedAt: '2026-12-14T20:00:00.000Z'
      }
    })
  })
}