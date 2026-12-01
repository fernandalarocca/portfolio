import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.describe('Fernanda Larocca Portfolio — E2E & Accessibility', () => {
  test('loads home page in dark mode without console errors and passes Axe WCAG checks', async ({
    page
  }) => {
    const consoleErrors: string[] = []
    const pageErrors: string[] = []

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text())
      }
    })
    page.on('pageerror', (err) => {
      pageErrors.push(err.message)
    })

    await page.goto('/')

    await expect(page.locator('html')).toHaveClass(/dark/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Fernanda Larocca')

    // Verify no horizontal overflow and hero text fits within viewport
    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    )
    expect(hasHorizontalOverflow).toBe(false)

    const heroFitsViewport = await page.evaluate(() => {
      const h1 = document.getElementById('hero-heading')
      if (!h1) return false
      return h1.getBoundingClientRect().right <= window.innerWidth
    })
    expect(heroFitsViewport).toBe(true)

    // Axe accessibility scan on dark mode
    const darkScan = await new AxeBuilder({ page }).analyze()
    const criticalOrSerious = darkScan.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    )
    expect(criticalOrSerious).toEqual([])

    expect(consoleErrors).toEqual([])
    expect(pageErrors).toEqual([])
  })

  test('navigates between sections and handles mobile menu when on mobile viewport', async ({
    page,
    isMobile
  }) => {
    await page.goto('/')

    if (isMobile) {
      const toggle = page.getByTestId('mobile-menu-toggle')
      await expect(toggle).toBeVisible()
      await toggle.click()
      const drawer = page.getByTestId('mobile-nav-drawer')
      await expect(drawer).toBeVisible()
      await drawer.getByRole('link', { name: 'Projetos' }).click()
      await expect(drawer).toBeHidden()
    } else {
      await page.locator('header nav').getByRole('link', { name: 'Projetos' }).click()
    }

    await expect(page.locator('#projetos')).toBeInViewport()
  })

  test('toggles theme between dark and light mode and persists preference', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('html')).toHaveClass(/dark/)

    await page.getByTestId('theme-switcher').click()
    await expect(page.locator('html')).not.toHaveClass(/dark/)

    // Accessibility check on light mode as well
    const lightScan = await new AxeBuilder({ page }).analyze()
    const lightViolations = lightScan.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    )
    expect(lightViolations).toEqual([])

    await page.reload()
    await expect(page.locator('html')).not.toHaveClass(/dark/)

    await page.getByTestId('theme-switcher').click()
    await expect(page.locator('html')).toHaveClass(/dark/)
  })

  test('switches language between pt-BR and en-US and persists across reload', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByTestId('hero-cta-projects')).toContainText('Conheça meus projetos')

    await page.getByTestId('lang-en-US').click()
    await expect(page).toHaveURL(/\/en-US/)
    await expect(page.getByTestId('hero-cta-projects')).toContainText('Explore my projects')

    await page.reload()
    await expect(page).toHaveURL(/\/en-US/)
    await expect(page.getByTestId('hero-cta-projects')).toContainText('Explore my projects')

    await page.getByTestId('lang-pt-BR').click()
    await expect(page).toHaveURL(/\/$/)
  })

  test('associates technical skills with experiences and projects interactively', async ({
    page
  }) => {
    await page.goto('/')

    await page.getByTestId('skill-chip-laravel').click()
    const panel = page.getByTestId('skill-associations-panel')
    await expect(panel).toBeVisible()
    await expect(panel).toContainText('Ciclo do Programa Descomplica Paraná')
    await expect(panel).toContainText('Residente Técnica')
  })

  test('filters projects by category and technology and navigates to detail pages', async ({
    page
  }) => {
    await page.goto('/')

    await expect(page.getByTestId('project-card-vale-das-araucarias')).toBeVisible()
    await expect(page.getByTestId('project-card-ciclo-descomplica-parana')).toBeVisible()

    // Filter by Laravel
    await page.getByTestId('filter-tech-Laravel').click()
    await expect(page.getByTestId('project-card-vale-das-araucarias')).toBeHidden()
    await expect(page.getByTestId('project-card-ciclo-descomplica-parana')).toBeVisible()

    // Reset filters
    await page.getByTestId('reset-project-filters').click()
    await expect(page.getByTestId('project-card-vale-das-araucarias')).toBeVisible()

    // Navigate to Vale das Araucárias detail page
    await page.getByTestId('project-details-link-vale-das-araucarias').click()
    await expect(page).toHaveURL(/\/projetos\/vale-das-araucarias/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Vale das Araucárias')

    const demoLink = page.getByTestId('project-detail-demo-link')
    await expect(demoLink).toHaveAttribute('href', 'https://portalvaledasaraucarias.com.br/')
    await expect(demoLink).toHaveAttribute('rel', 'noopener noreferrer')

    const detailScan = await new AxeBuilder({ page }).analyze()
    const detailViolations = detailScan.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    )
    expect(detailViolations).toEqual([])
  })

  test('handles resume CTA gracefully when PDFs are not configured and validates contact form honestly', async ({
    page
  }) => {
    await page.goto('/')

    // Resume button should not point to a broken PDF; instead routes to contact with prefilled subject
    const resumeRequestCta = page.getByTestId('hero-cta-resume-request')
    await expect(resumeRequestCta).toBeVisible()
    await resumeRequestCta.click()
    await expect(page.getByTestId('contact-input-subject')).toHaveValue('Solicitar currículo')

    // Honest unconfigured email service notice should be visible
    await expect(page.getByTestId('contact-unconfigured-notice')).toBeVisible()

    // External LinkedIn link check
    const linkedin = page.getByTestId('contact-linkedin-link')
    await expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/fernanda-larocca')
    await expect(linkedin).toHaveAttribute('rel', 'noopener noreferrer')

    // Empty submit shows validation errors and never fakes success
    await page.getByTestId('contact-input-subject').fill('')
    await page.getByTestId('contact-submit-btn').click()
    await expect(page.locator('#contact-name-error')).toBeVisible()
    await expect(page.getByTestId('contact-success-alert')).toBeHidden()

    // Valid submit when unconfigured shows honest error alert, never success
    await page.waitForTimeout(1300)
    await page.getByTestId('contact-input-name').fill('Recrutadora Teste')
    await page.getByTestId('contact-input-email').fill('recrutadora@empresa.com')
    await page.getByTestId('contact-input-subject').fill('Oportunidade Back-end')
    await page
      .getByTestId('contact-input-message')
      .fill('Olá Fernanda, gostaríamos de agendar uma conversa técnica.')
    await page.getByTestId('contact-submit-btn').click()

    await expect(page.getByTestId('contact-error-alert')).toBeVisible()
    await expect(page.getByTestId('contact-success-alert')).toBeHidden()
  })

  test('serves valid sitemap.xml and robots.txt', async ({ request }) => {
    const robotsRes = await request.get('/robots.txt')
    expect(robotsRes.status()).toBe(200)
    expect(await robotsRes.text()).toContain('Sitemap:')

    const sitemapRes = await request.get('/sitemap.xml')
    expect(sitemapRes.status()).toBe(200)
    const xml = await sitemapRes.text()
    expect(xml).toContain('/projetos/vale-das-araucarias')
    expect(xml).toContain('/projetos/ciclo-descomplica-parana')
  })
})
