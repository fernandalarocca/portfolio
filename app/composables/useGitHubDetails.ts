import type { GitHubDetails } from '../../shared/types/github'

export function useGitHubDetails() {
  return useFetch<GitHubDetails>('/api/github/details', {
    key: 'github-details',
    server: false,
    lazy: true,
    retry: 0,
    timeout: 15000
  })
}
