
import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

import {
  mockOverview,
  mockDetails
} from './helpers/githubMocks'

test.describe('GitHub portfolio section', () => {
  /**
   * Test 01
   * Validates statistics, languages, contribution
   * calendar and pinned repositories.
   */
  test('renders dynamic GitHub statistics and calendar', async ({
    page
  }) => {
    await mockOverview(page)
    await mockDetails(page)

    await page.goto('/')

    const section = page.locator('#github')

    await expect(section).toBeVisible()

    // Public repositories
    await expect(
      section
        .getByTestId('github-stat-repositories')
        .getByTestId('github-stat-value')
    ).toHaveText('18')

    // Stars
    await expect(
      section
        .getByTestId('github-stat-stars')
        .getByTestId('github-stat-value')
    ).toHaveText('13')

    // Forks
    await expect(
      section
        .getByTestId('github-stat-forks')
        .getByTestId('github-stat-value')
    ).toHaveText('0')

    // Contributions
    await expect(
      section
        .getByTestId('github-stat-contributions')
        .getByTestId('github-stat-value')
    ).toHaveText('37')

    // Languages
    await expect(
      section.getByTestId('github-languages')
    ).toBeVisible()

    // Contribution calendar
    await expect(
      section.getByTestId('github-calendar')
    ).toBeVisible()

    // GitHub profile link
    await expect(
      section.getByTestId('github-profile-link')
    ).toHaveAttribute(
      'href',
      'https://github.com/fernandalarocca'
    )

    // Featured repositories
    const cards = section
      .getByTestId('github-repositories')
      .locator('article')

    await expect(cards).toHaveCount(3)

    // Preserve pinned repository order
    await expect(cards.nth(0)).toHaveAttribute(
      'data-testid',
      'github-repository-biblioteca-tcc'
    )

    await expect(cards.nth(1)).toHaveAttribute(
      'data-testid',
      'github-repository-portfolio'
    )

    await expect(cards.nth(2)).toHaveAttribute(
      'data-testid',
      'github-repository-api-hotel'
    )

    // Repository source code link
    await expect(
      section
        .getByTestId('github-repository-portfolio')
        .getByRole('link')
    ).toHaveAttribute(
      'href',
      'https://github.com/fernandalarocca/portfolio'
    )
  })

  /**
   * Test 02
   * Ensures REST statistics and fallback repositories
   * remain available when GraphQL fails.
   */
  test('preserves REST statistics when GraphQL is unavailable', async ({
    page
  }) => {
    await mockOverview(page)

    await page.route('**/api/github/details', async (route) => {
      await route.fulfill({
        status: 503,
        json: {
          statusCode: 503,
          statusMessage: 'Service unavailable'
        }
      })
    })

    await page.goto('/')

    const section = page.locator('#github')

    // REST statistics remain available
    await expect(
      section
        .getByTestId('github-stat-repositories')
        .getByTestId('github-stat-value')
    ).toHaveText('18')

    await expect(
      section
        .getByTestId('github-stat-stars')
        .getByTestId('github-stat-value')
    ).toHaveText('13')

    // GraphQL error state
    await expect(
      section.getByTestId('github-details-error')
    ).toBeVisible()

    // GitHub profile remains accessible
    await expect(
      section.getByTestId('github-profile-link')
    ).toBeVisible()

    // Calendar is not displayed
    await expect(
      section.getByTestId('github-calendar')
    ).toHaveCount(0)

    // Fallback repositories remain available
    await expect(
      section.getByTestId('github-repositories')
    ).toBeVisible()

    await expect(
      section
        .getByTestId('github-repositories')
        .locator('article')
    ).toHaveCount(4)

    // Fallback repositories description
    await expect(
      section.getByText(
        'Uma seleção dos meus repositórios públicos e projetos de desenvolvimento.'
      )
    ).toBeVisible()
  })

  /**
   * Test 03
   * Validates English translations.
   */
  test('renders English translations', async ({ page }) => {
    await mockOverview(page)
    await mockDetails(page)

    await page.goto('/en-US')

    const section = page.locator('#github')

    await expect(
      section.getByText('Public repositories', {
        exact: true
      })
    ).toBeVisible()

    await expect(
      section.getByText('Stars received', {
        exact: true
      })
    ).toBeVisible()

    await expect(
      section.getByText('Contribution activity', {
        exact: true
      })
    ).toBeVisible()

    await expect(
      section.getByText('Repository languages', {
        exact: true
      })
    ).toBeVisible()

    await expect(
      section.getByRole('heading', {
        name: 'Featured repositories',
        exact: true
      })
    ).toBeVisible()
  })

  /**
   * Test 04
   * Runs automated accessibility checks using Axe
   * in both dark and light themes.
   */
  test('passes GitHub accessibility checks in dark and light themes', async ({
    page
  }) => {
    await mockOverview(page)
    await mockDetails(page)

    await page.goto('/')

    const section = page.locator('#github')

    await expect(
      section.getByTestId('github-calendar')
    ).toBeVisible()

    await expect(
      section.getByTestId('github-repositories')
    ).toBeVisible()

    const html = page.locator('html')

    // Ensure dark theme is active
    const isDark = await html.evaluate(
      (element) => element.classList.contains('dark')
    )

    if (!isDark) {
      await page
        .getByTestId('theme-switcher')
        .click()
    }

    await expect(html).toHaveClass(/dark/)

    // Expand accessible contribution details
    await section
      .locator('details summary')
      .click()

    // Analyze dark theme
    const darkResults = await new AxeBuilder({ page })
      .include('#github')
      .withTags([
        'wcag2a',
        'wcag2aa',
        'wcag21a',
        'wcag21aa'
      ])
      .analyze()

    expect(darkResults.violations).toEqual([])

    // Switch to light theme
    await page
      .getByTestId('theme-switcher')
      .click()

    await expect(html).not.toHaveClass(/dark/)

    // Analyze light theme
    const lightResults = await new AxeBuilder({ page })
      .include('#github')
      .withTags([
        'wcag2a',
        'wcag2aa',
        'wcag21a',
        'wcag21aa'
      ])
      .analyze()

    expect(lightResults.violations).toEqual([])
  })

  /**
   * Test 05
   * Validates calendar month labels, mobile scrolling
   * and prevents horizontal page overflow.
   */
  test('renders calendar months without causing page overflow', async ({
    page,
    isMobile
  }) => {
    await mockOverview(page)
    await mockDetails(page)

    await page.goto('/')

    const section = page.locator('#github')

    const calendar = section.getByTestId(
      'github-calendar-scroll'
    )

    await expect(calendar).toBeVisible()

    // Validate calendar month labels
    const monthLabels = calendar.getByTestId(
      'github-calendar-month-label'
    )

    await expect(
      monthLabels.first()
    ).toBeVisible()

    expect(
      await monthLabels.count()
    ).toBeGreaterThan(0)

    // Ensure there is no horizontal page overflow
    const pageDimensions = await page.evaluate(() => ({
      viewportWidth:
        document.documentElement.clientWidth,

      documentWidth:
        document.documentElement.scrollWidth
    }))

    expect(
      pageDimensions.documentWidth,
      `Page width: ${pageDimensions.documentWidth}px; viewport: ${pageDimensions.viewportWidth}px`
    ).toBeLessThanOrEqual(
      pageDimensions.viewportWidth + 1
    )

    // Validate mobile calendar scrolling
    if (isMobile) {
      const hasCalendarOverflow =
        await calendar.evaluate(
          (element) =>
            element.scrollWidth > element.clientWidth
        )

      expect(hasCalendarOverflow).toBe(true)

      // Calendar starts at the most recent period
      await expect
        .poll(() =>
          calendar.evaluate(
            (element) => element.scrollLeft
          )
        )
        .toBeGreaterThan(0)
    }
  })
})
