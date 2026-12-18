export interface BuildInfo {
  version: string
  commit: string
}

export const buildInfo: BuildInfo = { version: __APP_VERSION__, commit: __APP_COMMIT__ }

/** "v0.1.0 · abc1234", or just "v0.1.0" for a local build with no commit. */
export function formatBuildInfo({ version, commit }: BuildInfo): string {
  return commit === 'dev' ? `v${version}` : `v${version} · ${commit}`
}
