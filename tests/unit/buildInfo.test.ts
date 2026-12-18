import { describe, expect, it } from 'vitest'
import { formatBuildInfo } from '../../src/lib/buildInfo'

describe('formatBuildInfo', () => {
  it('shows the version and short commit', () => {
    expect(formatBuildInfo({ version: '0.1.0', commit: 'abc1234' })).toBe('v0.1.0 · abc1234')
  })

  it('leaves out the commit for a local build without git', () => {
    expect(formatBuildInfo({ version: '0.1.0', commit: 'dev' })).toBe('v0.1.0')
  })
})
