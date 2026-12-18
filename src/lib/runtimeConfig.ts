/**
 * Settings that come from the container at runtime rather than from the build.
 * nginx serves them at /config.json from the APP_ENV variable in the Unraid template.
 */
export type AppEnv = 'production' | 'staging'

export interface RuntimeConfig {
  env: AppEnv
}

const fallback: RuntimeConfig = { env: 'production' }

export function parseRuntimeConfig(data: unknown): RuntimeConfig {
  if (typeof data === 'object' && data !== null && 'env' in data) {
    const { env } = data as { env: unknown }
    if (env === 'production' || env === 'staging') return { env }
  }
  return fallback
}

/** Never throws: anything unexpected means "production", so no banner is shown. */
export async function loadRuntimeConfig(fetchFn: typeof fetch = fetch): Promise<RuntimeConfig> {
  try {
    const response = await fetchFn('/config.json', { cache: 'no-store' })
    if (!response.ok) return fallback
    return parseRuntimeConfig(await response.json())
  } catch {
    return fallback
  }
}
