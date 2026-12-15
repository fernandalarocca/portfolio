const githubLanguageColors: Record<string, string | undefined> = {
  PHP: '#777BB4',
  TypeScript: '#3178C6',
  JavaScript: '#F7DF1E',
  CSS: '#663399',
  HTML: '#E34F26',
  Vue: '#41B883',
  Python: '#3776AB',
  'Jupyter Notebook': '#F37626',
  Java: '#B07219',
  Blade: '#F7523F',
  C: '#555555',
  'C++': '#F34B7D',
  'C#': '#178600',
  Go: '#00ADD8',
  Rust: '#DEA584',
  Ruby: '#701516',
  Shell: '#89E051',
  Dockerfile: '#384D54',
  SCSS: '#C6538C'
}

export function getGitHubLanguageColor(
  language: string | null | undefined
): string {
  if (
    !language ||
    !Object.hasOwn(githubLanguageColors, language)
  ) {
    return '#64748B'
  }

  return githubLanguageColors[language] ?? '#64748B'
}
