import { useEffect, useState } from 'react'
import { loadRuntimeConfig, type AppEnv } from '../lib/runtimeConfig'

/** A strip across the top of the staging site, so it is never mistaken for the live one. */
export default function EnvironmentBanner() {
  const [env, setEnv] = useState<AppEnv>('production')

  useEffect(() => {
    let active = true
    loadRuntimeConfig().then((config) => {
      if (active) setEnv(config.env)
    })
    return () => {
      active = false
    }
  }, [])

  if (env !== 'staging') return null
  return (
    <div className="bg-amber-200 px-4 py-1.5 text-center text-sm font-medium text-amber-950">
      Staging: a test version, not the live site
    </div>
  )
}
