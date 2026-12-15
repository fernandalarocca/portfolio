import type { GitHubOverview } from '../../shared/types/github'

export function useGitHub() {
  return useFetch<GitHubOverview>('/api/github/overview', {
    key: 'github-overview',
    server: false,
    lazy: true,
    retry: 0,
    timeout: 15000
  })
}