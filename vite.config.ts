import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

const version = readFileSync(new URL('./VERSION', import.meta.url), 'utf8').trim()
const commit = shortCommit()

/** Seven-character commit: GIT_SHA from CI or the Docker build, else git, else "dev". */
function shortCommit(): string {
  const fromEnv = process.env.GIT_SHA?.trim()
  if (fromEnv) return fromEnv.slice(0, 7)
  try {
    return execSync('git rev-parse --short=7 HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim()
  } catch {
    return 'dev'
  }
}

/** Writes health.json, which nginx serves at /health. */
function healthFile(): Plugin {
  return {
    name: 'promptbuilder:health',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'health.json',
        source: `${JSON.stringify({ status: 'ok', version, commit })}\n`,
      })
    },
  }
}

/** Serves /config.json in `vite dev` and `vite preview`, as nginx does in the container. */
function runtimeConfig(): Plugin {
  const serve = (_req: IncomingMessage, res: ServerResponse) => {
    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Cache-Control', 'no-store')
    res.end(JSON.stringify({ env: process.env.APP_ENV ?? 'production' }))
  }
  return {
    name: 'promptbuilder:runtime-config',
    configureServer(server) {
      server.middlewares.use('/config.json', serve)
    },
    configurePreviewServer(server) {
      server.middlewares.use('/config.json', serve)
    },
  }
}

/** The add_header lines from the nginx snippet, so `vite preview` matches production. */
function securityHeaders(): Record<string, string> {
  const conf = readFileSync(
    new URL('./docker/nginx/security-headers.conf', import.meta.url),
    'utf8',
  )
  const headers: Record<string, string> = {}
  for (const match of conf.matchAll(/^add_header\s+(\S+)\s+"([^"]*)"/gm)) {
    const [, name, value] = match
    if (name && value !== undefined) headers[name] = value
  }
  return headers
}

export default defineConfig({
  plugins: [react(), tailwindcss(), healthFile(), runtimeConfig()],
  define: {
    __APP_VERSION__: JSON.stringify(version),
    __APP_COMMIT__: JSON.stringify(commit),
  },
  preview: { headers: securityHeaders() },
  test: {
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    environment: 'node',
  },
})
