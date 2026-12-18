import { describe, expect, it } from 'vitest'
import { loadRuntimeConfig, parseRuntimeConfig } from '../../src/lib/runtimeConfig'

const respond =
  (body: string, status = 200): typeof fetch =>
  async () =>
    new Response(body, { status, headers: { 'Content-Type': 'application/json' } })

describe('parseRuntimeConfig', () => {
  it('accepts staging and production', () => {
    expect(parseRuntimeConfig({ env: 'staging' })).toEqual({ env: 'staging' })
    expect(parseRuntimeConfig({ env: 'production' })).toEqual({ env: 'production' })
  })

  it('treats anything else as production', () => {
    for (const value of [{ env: 'STAGING' }, { env: '' }, {}, null, 'staging', 42]) {
      expect(parseRuntimeConfig(value)).toEqual({ env: 'production' })
    }
  })
})

describe('loadRuntimeConfig', () => {
  it('reads the environment from /config.json', async () => {
    await expect(loadRuntimeConfig(respond('{"env":"staging"}'))).resolves.toEqual({
      env: 'staging',
    })
  })

  it('falls back to production when the file is missing', async () => {
    await expect(loadRuntimeConfig(respond('Not found', 404))).resolves.toEqual({
      env: 'production',
    })
  })

  it('falls back to production when the response is not JSON', async () => {
    await expect(loadRuntimeConfig(respond('<!doctype html>'))).resolves.toEqual({
      env: 'production',
    })
  })

  it('falls back to production when the request fails', async () => {
    const failing: typeof fetch = async () => {
      throw new TypeError('network down')
    }
    await expect(loadRuntimeConfig(failing)).resolves.toEqual({ env: 'production' })
  })
})
