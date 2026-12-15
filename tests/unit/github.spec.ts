
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  getGitHubOverview,
  summarizeLanguages
} from '../../server/utils/github'

const repo = {
  name: 'example',
  html_url: 'https://github.com/fernandalarocca/example',
  description: null,
  language: 'PHP',
  stargazers_count: 2,
  forks_count: 1,
  updated_at: '2026-01-01T00:00:00Z',
  private: false,
  fork: false,
  archived: false,
  owner: {
    login: 'fernandalarocca'
  }
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('GitHub API integration', () => {
  it('maps public repository data without exposing private fields', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => ({
        ok: true,

        json: async () =>
          url.includes('/repos?')
            ? [
                repo,
                {
                  ...repo,
                  name: 'private',
                  private: true
                }
              ]
            : {
                login: 'fernandalarocca',
                name: 'Fernanda',
                avatar_url: 'https://avatars.githubusercontent.com/u/1',
                html_url: 'https://github.com/fernandalarocca',
                public_repos: 1,
                email: 'not-public'
              }
      }))
    )

    const result = await getGitHubOverview()

    expect(
      result.repositories.map((r) => r.name)
    ).toEqual(['example'])

    expect(result.totalStars).toBe(2)
    expect(result.totalForks).toBe(1)

    expect(result.profile).not.toHaveProperty('email')

    expect(result.languages).toEqual([
      { name: 'PHP', count: 1 }
    ])
  })

  it('excludes forks and archived repositories from language statistics', () => {
    const base = {
      name: 'example',
      url: repo.html_url,
      description: null,
      language: 'PHP',
      stars: 0,
      forks: 0,
      updatedAt: repo.updated_at,
      isFork: false,
      isArchived: false
    }

    expect(
      summarizeLanguages([
        base,
        {
          ...base,
          isFork: true
        },
        {
          ...base,
          isArchived: true
        }
      ])
    ).toEqual([
      { name: 'PHP', count: 1 }
    ])
  })
})
