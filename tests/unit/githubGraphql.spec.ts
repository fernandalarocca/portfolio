import {
  afterEach,
  describe,
  expect,
  it,
  vi
} from 'vitest'

import { getGitHubDetails } from '../../server/utils/githubGraphql'

describe('GitHub GraphQL integration', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('normalizes contribution data and filters pinned repositories', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            data: {
              user: {
                pinnedItems: {
                  nodes: [
                    {
                      name: 'portfolio',
                      isPrivate: false,
                      owner: {
                        login: 'fernandalarocca'
                      }
                    },
                    {
                      name: 'private-project',
                      isPrivate: true,
                      owner: {
                        login: 'fernandalarocca'
                      }
                    },
                    {
                      name: 'external-project',
                      isPrivate: false,
                      owner: {
                        login: 'another-user'
                      }
                    }
                  ]
                },
                contributionsCollection: {
                  contributionCalendar: {
                    totalContributions: 5,
                    weeks: [
                      {
                        contributionDays: [
                          {
                            date: '2026-12-14',
                            contributionCount: 5,
                            contributionLevel: 'FOURTH_QUARTILE',
                            weekday: 1
                          }
                        ]
                      }
                    ]
                  }
                }
              }
            }
          }),
          { status: 200 }
        )
      )
    )

    const result = await getGitHubDetails(
      'test-token',
      true
    )

    expect(result.pinnedRepositoryNames).toEqual([
      'portfolio'
    ])

    expect(
      result.calendar?.totalContributions
    ).toBe(5)

    expect(
      result.calendar?.weeks[0]?.days[0]
    ).toEqual({
      date: '2026-12-14',
      count: 5,
      level: 4,
      weekday: 1
    })

    expect(result.fetchedAt).toBeTruthy()
  })

  it('rejects requests without a configured token', async () => {
    await expect(
      getGitHubDetails('')
    ).rejects.toThrow(
      'GitHub GraphQL token is not configured'
    )
  })

  it('handles GraphQL errors', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            errors: [
              {
                message: 'Unauthorized'
              }
            ]
          }),
          { status: 200 }
        )
      )
    )

    await expect(
      getGitHubDetails('test-token')
    ).rejects.toThrow(
      'GitHub GraphQL returned an invalid response'
    )
  })

  it('omits the calendar when it is disabled', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            data: {
              user: {
                pinnedItems: {
                  nodes: []
                }
              }
            }
          }),
          { status: 200 }
        )
      )
    )

    const result = await getGitHubDetails(
      'test-token',
      false
    )

    expect(result.calendar).toBeNull()
    expect(result.pinnedRepositoryNames).toEqual([])
  })
})
