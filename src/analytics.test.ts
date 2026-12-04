import { beforeEach, describe, expect, it, vi } from 'vitest'
import { readAnalyticsConsent, revokeAnalyticsConsent, saveAnalyticsConsent, trackAnalyticsEvent } from './analytics'

type TestAnalyticsWindow = Window & {
  dataLayer?: unknown[][]
  gtag?: (...args: unknown[]) => void
  __rutitasConfiguredAnalytics?: Set<string>
  __rutitasPageViews?: Set<string>
  __rutitasConsentGranted?: boolean
}

describe('consented Rutitas interaction events', () => {
  beforeEach(() => {
    window.localStorage.clear()
    const runtime = window as TestAnalyticsWindow
    delete runtime.dataLayer
    delete runtime.gtag
    delete runtime.__rutitasConfiguredAnalytics
    delete runtime.__rutitasPageViews
    delete runtime.__rutitasConsentGranted
    document.querySelectorAll('script[id^="rutitas-ga-"]').forEach(script => script.remove())
    vi.stubEnv('VITE_GA_MEASUREMENT_ID', '')
  })

  it('sends only the fixed event and parameters after opt-in', () => {
    const runtime = window as TestAnalyticsWindow
    const event = { name: 'social_click', params: { network: 'youtube' } } as const

    expect(trackAnalyticsEvent('G-SYNTHETIC123', event)).toBe(false)
    expect(runtime.dataLayer).toBeUndefined()

    saveAnalyticsConsent('granted')
    expect(trackAnalyticsEvent('G-SYNTHETIC123', event)).toBe(true)
    expect(runtime.dataLayer?.filter(entry => entry[0] === 'event' && entry[1] === 'social_click')).toEqual([
      ['event', 'social_click', { network: 'youtube' }],
    ])
    expect(runtime.dataLayer?.some(entry => JSON.stringify(entry).includes('email'))).toBe(false)
  })

  it('re-applies granted consent after revocation without duplicating page_view', () => {
    const runtime = window as TestAnalyticsWindow
    const event = { name: 'social_click', params: { network: 'youtube' } } as const

    saveAnalyticsConsent('granted')
    expect(trackAnalyticsEvent('G-SYNTHETIC123', event)).toBe(true)
    expect((window as unknown as Record<string, unknown>)['ga-disable-G-SYNTHETIC123']).toBe(false)
    revokeAnalyticsConsent()
    expect(readAnalyticsConsent()).toBe('denied')
    expect((window as unknown as Record<string, unknown>)['ga-disable-G-SYNTHETIC123']).toBe(true)
    expect(trackAnalyticsEvent('G-SYNTHETIC123', event)).toBe(false)

    saveAnalyticsConsent('granted')
    expect(trackAnalyticsEvent('G-SYNTHETIC123', event)).toBe(true)
    expect((window as unknown as Record<string, unknown>)['ga-disable-G-SYNTHETIC123']).toBe(false)

    const entries = runtime.dataLayer ?? []
    const updates = entries.filter(entry => entry[0] === 'consent' && entry[1] === 'update')
    const pageViews = entries.filter(entry => entry[0] === 'event' && entry[1] === 'page_view')
    const interactionEvents = entries.filter(entry => entry[0] === 'event' && entry[1] === 'social_click')

    expect(updates.map(entry => (entry[2] as { analytics_storage: string }).analytics_storage)).toEqual(['granted', 'denied', 'granted'])
    expect(pageViews).toHaveLength(1)
    expect(interactionEvents).toHaveLength(2)
    expect(readAnalyticsConsent()).toBe('granted')
  })

  it('sends only a known public path and suppresses arbitrary query, fragment, and referrer data', () => {
    window.history.replaceState({}, '', '/?utm_source=student%40example.com&token=synthetic#private-fragment')
    Object.defineProperty(document, 'referrer', {
      configurable: true,
      value: 'https://referrer.example/private?email=student%40example.com',
    })
    saveAnalyticsConsent('granted')

    expect(trackAnalyticsEvent('G-SYNTHETIC123', { name: 'social_click', params: { network: 'youtube' } })).toBe(true)

    const runtime = window as TestAnalyticsWindow
    const config = runtime.dataLayer?.find(entry => entry[0] === 'config')?.[2] as Record<string, unknown>
    expect(config).toMatchObject({
      page_location: `${window.location.origin}/`,
      page_referrer: '',
      ignore_referrer: true,
      cookie_expires: 60 * 24 * 60 * 60,
      cookie_update: false,
    })
    expect(JSON.stringify(runtime.dataLayer)).not.toContain('student@example.com')
    expect(JSON.stringify(runtime.dataLayer)).not.toContain('private-fragment')
    expect(JSON.stringify(runtime.dataLayer)).not.toContain('synthetic')
  })

  it('sets the GA cookie lifetime to 60 days without sliding renewal only after opt-in', () => {
    const runtime = window as TestAnalyticsWindow
    expect(trackAnalyticsEvent('G-SYNTHETIC123', { name: 'social_click', params: { network: 'youtube' } })).toBe(false)
    expect(runtime.dataLayer).toBeUndefined()

    saveAnalyticsConsent('granted')
    expect(trackAnalyticsEvent('G-SYNTHETIC123', { name: 'social_click', params: { network: 'youtube' } })).toBe(true)

    const config = runtime.dataLayer?.find(entry => entry[0] === 'config')?.[2] as Record<string, unknown>
    expect(config.cookie_expires).toBe(5_184_000)
    expect(config.cookie_update).toBe(false)
  })
})
