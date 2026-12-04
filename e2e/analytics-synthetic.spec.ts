import { expect, test } from '@playwright/test'

test('LANDING-014: opt-in uses a synthetic GA4 ID, sends no external request and revokes consent', async ({ page }) => {
  test.skip(process.env.LANDING_E2E_GA_SYNTHETIC !== '1', 'Run separately with the synthetic test environment.')
  const interceptedRequests: string[] = []
  await page.route('https://www.googletagmanager.com/**', async route => {
    interceptedRequests.push(route.request().url())
    await route.fulfill({ status: 200, contentType: 'application/javascript', body: '/* synthetic request intercepted locally */' })
  })

  await page.goto('/?utm_source=student%40example.com&token=synthetic#private-fragment')
  const consent = page.getByRole('complementary', { name: 'Analítica opcional' })
  await expect(consent).toBeVisible()
  await consent.getByRole('button', { name: 'Aceptar analítica' }).click()
  await expect(page.locator('script#rutitas-ga-G-SYNTHETIC123')).toHaveAttribute('src', /G-SYNTHETIC123/)

  const analyticsState = await page.evaluate(() => {
    const runtime = window as Window & { dataLayer?: unknown[][] }
    return {
      entries: runtime.dataLayer ?? [],
      consentValue: localStorage.getItem('rutitas.analytics-consent'),
      scripts: [...document.scripts].map(script => script.src).filter(Boolean),
    }
  })
  const pageViews = analyticsState.entries.filter(entry => entry[0] === 'event' && entry[1] === 'page_view')
  const gaConfig = analyticsState.entries.find(entry => entry[0] === 'config')
  expect(analyticsState.consentValue).toBe('granted')
  expect(pageViews).toHaveLength(1)
  expect(JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? '')).toEqual({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Rutitas',
    url: 'https://landing-page-rutitas.vercel.app/',
    inLanguage: 'es-MX',
    description: 'Proyecto universitario de movilidad compartida en desarrollo, pensado inicialmente para la comunidad UTTT.',
  })
  expect(gaConfig).toEqual(['config', 'G-SYNTHETIC123', expect.objectContaining({
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: 'http://127.0.0.1:4173/',
    page_referrer: '',
    ignore_referrer: true,
  })])
  expect(JSON.stringify(analyticsState.entries)).not.toContain('student@example.com')
  expect(JSON.stringify(analyticsState.entries)).not.toContain('private-fragment')
  expect(JSON.stringify(analyticsState.entries)).not.toContain('synthetic')
  expect(analyticsState.scripts.some(source => source.includes('GTM-'))).toBe(false)
  expect(interceptedRequests).toEqual(['https://www.googletagmanager.com/gtag/js?id=G-SYNTHETIC123'])

  await page.getByRole('button', { name: /descubre rutitas/i }).click()
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: /conoce el proyecto/i }).click()
  await page.locator('.faq-item summary').filter({ hasText: '¿Qué es Rutitas?' }).click()
  await page.keyboard.press('Escape')
  await page.evaluate(() => {
    const link = document.querySelector<HTMLAnchorElement>('a[aria-label="YouTube"]')
    if (!link) throw new Error('YouTube social link is missing')
    link.addEventListener('click', event => event.preventDefault(), { once: true })
    link.click()
  })

  const catalog = await page.evaluate(() => ((window as Window & { dataLayer?: unknown[][] }).dataLayer ?? [])
    .filter(entry => entry[0] === 'event')
    .map(entry => [entry[1], entry[2] ?? {}]))
  expect(catalog).toEqual([
    ['page_view', expect.objectContaining({ page_location: 'http://127.0.0.1:4173/' })],
    ['primary_cta_click', { cta: 'discover' }],
    ['primary_cta_click', { cta: 'project' }],
    ['faq_open', { faq: 'about' }],
    ['social_click', { network: 'youtube' }],
  ])
  expect(JSON.stringify(catalog)).not.toContain('student@example.com')
  expect(JSON.stringify(catalog)).not.toContain('private-fragment')
  expect(JSON.stringify(catalog)).not.toContain('synthetic')
  expect(interceptedRequests).toEqual(['https://www.googletagmanager.com/gtag/js?id=G-SYNTHETIC123'])

  await page.getByRole('button', { name: 'Preferencias de analítica' }).click()
  await page.getByRole('complementary', { name: 'Analítica opcional' }).getByRole('button', { name: 'Rechazar' }).click()
  await expect(page.getByRole('button', { name: 'Preferencias de analítica' })).toBeVisible()
  const revoked = await page.evaluate(() => {
    const runtime = window as Window & { dataLayer?: unknown[][] }
    return {
      consent: localStorage.getItem('rutitas.analytics-consent'),
      tagDisabled: (window as unknown as Record<string, unknown>)['ga-disable-G-SYNTHETIC123'],
      lastEntry: runtime.dataLayer?.at(-1),
      pageViews: runtime.dataLayer?.filter(entry => entry[0] === 'event' && entry[1] === 'page_view').length,
    }
  })
  expect(revoked.consent).toBe('denied')
  expect(revoked.tagDisabled).toBe(true)
  expect(revoked.lastEntry).toEqual(['consent', 'update', expect.objectContaining({ analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })])
  expect(revoked.pageViews).toBe(1)
})
