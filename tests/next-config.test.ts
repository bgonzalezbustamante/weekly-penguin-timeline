import { describe, expect, it } from 'vitest'

import nextConfig from '@/next.config'

describe('security headers', () => {
  it('sends the same protections on every route', async () => {
    const [rule, ...others] = (await nextConfig.headers?.()) ?? []

    expect(others).toEqual([])
    expect(rule.source).toBe('/:path*')
    expect(
      Object.fromEntries(rule.headers.map(({ key, value }) => [key, value]))
    ).toEqual({
      'X-Frame-Options': 'DENY',
      'Content-Security-Policy': "frame-ancestors 'none'",
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy':
        'camera=(), microphone=(), geolocation=(), browsing-topics=()',
    })
  })

  it('does not advertise the framework', () => {
    expect(nextConfig.poweredByHeader).toBe(false)
  })
})
